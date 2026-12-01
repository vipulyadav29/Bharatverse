import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import dashboardApi, {
  getStoredToken,
  getStoredUser,
  setStoredAuth,
  clearStoredAuth,
  syncUrlAuthToStorage,
  checkBackendHealth,
} from '../services/dashboardApi';

const DEFAULT_INACTIVITY_TIMEOUT_MS = 15 * 60 * 1000; // 15 minutes
const DEFAULT_WARNING_WINDOW_MS = 60 * 1000; // 1 minute warning before logout

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Synchronously parse and cache OAuth tokens before initial render pass
  syncUrlAuthToStorage();

  const [token, setToken] = useState(() => getStoredToken());
  const [user, setUser] = useState(() => getStoredUser());
  const [loading, setLoading] = useState(false);
  const [isBackendConnected, setIsBackendConnected] = useState(true);
  const [isReconnecting, setIsReconnecting] = useState(false);

  // Inactivity & Session Expiry States
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [countdownSeconds, setCountdownSeconds] = useState(60);
  const [sessionExpiredNotice, setSessionExpiredNotice] = useState('');

  // Refs for timers & timestamps
  const lastActivityRef = useRef(Date.now());
  const lastServerPingRef = useRef(0);
  const pollerRef = useRef(null);
  const tickerRef = useRef(null);
  const broadcastChannelRef = useRef(null);

  // Helper to read active timeouts (supporting runtime testing override if provided)
  const getTimeoutConfig = useCallback(() => {
    const customTimeout = typeof window !== 'undefined' ? window.__BHARATVERSE_INACTIVITY_TIMEOUT_MS__ : null;
    const customWarning = typeof window !== 'undefined' ? window.__BHARATVERSE_WARNING_WINDOW_MS__ : null;

    const timeoutMs = (typeof customTimeout === 'number' && customTimeout > 0)
      ? customTimeout
      : DEFAULT_INACTIVITY_TIMEOUT_MS;

    const warningWindowMs = (typeof customWarning === 'number' && customWarning > 0)
      ? customWarning
      : DEFAULT_WARNING_WINDOW_MS;

    return {
      timeoutMs,
      warningWindowMs,
      warningTriggerMs: Math.max(0, timeoutMs - warningWindowMs),
    };
  }, []);

  // Multi-tab BroadcastChannel setup
  useEffect(() => {
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      const channel = new BroadcastChannel('bharatverse_session_channel');
      broadcastChannelRef.current = channel;

      channel.onmessage = (event) => {
        const msg = event?.data;
        if (!msg || !msg.type) return;

        switch (msg.type) {
          case 'ACTIVITY':
          case 'STAY_LOGGED_IN': {
            if (msg.timestamp) {
              lastActivityRef.current = Math.max(lastActivityRef.current, msg.timestamp);
            }
            setShowWarningModal(false);
            break;
          }
          case 'MANUAL_LOGOUT': {
            setToken('');
            setUser(null);
            setShowWarningModal(false);
            break;
          }
          case 'SESSION_EXPIRED': {
            setToken('');
            setUser(null);
            setShowWarningModal(false);
            setSessionExpiredNotice(msg.message || 'Your session has expired. Please log in again.');
            break;
          }
          default:
            break;
        }
      };

      return () => {
        channel.close();
        broadcastChannelRef.current = null;
      };
    }
  }, []);

  // Handle and clean OAuth callback tokens from URL query parameters
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const oauthToken = urlParams.get('token');
      const oauthUserRaw = urlParams.get('user');
      const hasOAuthParam = Boolean(oauthToken || urlParams.get('oauth'));

      if (oauthToken) {
        let parsed = null;
        if (oauthUserRaw) {
          try {
            parsed = JSON.parse(decodeURIComponent(oauthUserRaw));
          } catch (e) {
            console.warn('[AuthContext] Failed to parse OAuth user parameter:', e);
          }
        }
        setStoredAuth(oauthToken, parsed);
        setToken(oauthToken);
        if (parsed) setUser(parsed);
        lastActivityRef.current = Date.now();
      }

      if (hasOAuthParam) {
        const cleanUrl = window.location.pathname;
        window.history.replaceState({}, document.title, cleanUrl);
        window.dispatchEvent(new Event('bharatverse_auth_change'));
      }
    }
  }, []);

  // Listen to cross-tab storage changes, custom connection events, and session expiration events
  useEffect(() => {
    const handleAuthChange = () => {
      const storedToken = getStoredToken();
      const storedUser = getStoredUser();
      setToken(storedToken);
      setUser(storedUser);
      if (!storedToken) {
        setShowWarningModal(false);
      }
    };

    const handleConnectionChange = (e) => {
      if (e?.detail) {
        setIsBackendConnected(e.detail.connected);
      }
    };

    const handleStorageChange = (e) => {
      if (e.key === 'bharatverse_last_activity' && e.newValue) {
        const ts = parseInt(e.newValue, 10);
        if (!isNaN(ts)) {
          lastActivityRef.current = Math.max(lastActivityRef.current, ts);
          // If modal is showing and activity was recent, dismiss modal
          const { warningTriggerMs } = getTimeoutConfig();
          if (Date.now() - ts < warningTriggerMs) {
            setShowWarningModal(false);
          }
        }
      }
    };

    const handleSessionExpiredEvent = (e) => {
      const reason = e?.detail?.reason || 'Your session has expired due to inactivity. Please log in again.';
      setToken('');
      setUser(null);
      setShowWarningModal(false);
      setSessionExpiredNotice(reason);
    };

    window.addEventListener('storage', handleAuthChange);
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('bharatverse_auth_change', handleAuthChange);
    window.addEventListener('bharatverse_connection_change', handleConnectionChange);
    window.addEventListener('bharatverse_session_expired', handleSessionExpiredEvent);

    return () => {
      window.removeEventListener('storage', handleAuthChange);
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('bharatverse_auth_change', handleAuthChange);
      window.removeEventListener('bharatverse_connection_change', handleConnectionChange);
      window.removeEventListener('bharatverse_session_expired', handleSessionExpiredEvent);
    };
  }, [getTimeoutConfig]);

  const updateUser = useCallback((updatedUserData) => {
    setUser((prev) => {
      const merged = { ...(prev || {}), ...updatedUserData };
      setStoredAuth(null, merged);
      return merged;
    });
  }, []);

  /**
   * Verify and refresh user profile with backend.
   * If backend is unavailable, keeps existing session intact.
   * Only clears session if server explicitly confirms invalid/expired credentials.
   */
  const refreshUser = useCallback(async () => {
    const currentToken = getStoredToken();
    if (!currentToken) {
      setUser(null);
      setToken('');
      return null;
    }

    try {
      const res = await dashboardApi.verifySession();
      const freshUser = res?.user || res?.data?.user;
      const freshToken = res?.token;

      setIsBackendConnected(true);
      setIsReconnecting(false);

      if (freshUser) {
        setUser(freshUser);
        setStoredAuth(freshToken || currentToken, freshUser, res?.refreshToken, res?.sessionId);
        lastActivityRef.current = Date.now();
        return freshUser;
      }
    } catch (err) {
      // 1. Connection/Network errors (Backend stopped, network lost, proxy timeout):
      // NEVER clear authentication! Keep user state intact and flag offline mode.
      if (err.isNetworkError || err.isConnectionError || err.status === 0 || err.status === 503) {
        console.warn('[AuthContext] Backend server unavailable. Preserving local authentication session.');
        setIsBackendConnected(false);
        return null;
      }

      // 2. Explicit 401 Unauthorized confirmed by backend (e.g. session expired after 30 mins):
      if (err.status === 401) {
        const isExpired = err.data?.expired || err.data?.sessionExpired || (err.message && err.message.toLowerCase().includes('expired'));
        console.warn('[AuthContext] Session expired or invalid on server. Ending session.');
        setToken('');
        setUser(null);
        clearStoredAuth('expired');
        setSessionExpiredNotice(
          isExpired
            ? 'Your session expired after 30 minutes of inactivity. Please log in again.'
            : 'Your session is no longer valid. Please sign in again.'
        );
      }
    }
    return null;
  }, []);

  /**
   * Manual or automated retry to reconnect to backend
   */
  const retryConnection = useCallback(async () => {
    setIsReconnecting(true);
    try {
      const isUp = await checkBackendHealth();
      if (isUp) {
        setIsBackendConnected(true);
        await refreshUser();
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new Event('bharatverse_backend_restored'));
        }
      }
    } catch {
      // still offline
    } finally {
      setIsReconnecting(false);
    }
  }, [refreshUser]);

  // Initial verification on mount
  useEffect(() => {
    const t = getStoredToken();
    const u = getStoredUser();

    if (t) {
      if (!u) {
        setLoading(true);
      }
      refreshUser().finally(() => setLoading(false));
    } else {
      setUser(null);
      setToken('');
      setLoading(false);
    }
  }, [refreshUser]);

  // Automated background polling when backend is offline
  useEffect(() => {
    if (!isBackendConnected) {
      if (pollerRef.current) clearInterval(pollerRef.current);

      pollerRef.current = setInterval(async () => {
        try {
          const isUp = await checkBackendHealth();
          if (isUp) {
            setIsBackendConnected(true);
            if (pollerRef.current) clearInterval(pollerRef.current);
            await refreshUser();
            if (typeof window !== 'undefined') {
              window.dispatchEvent(new Event('bharatverse_backend_restored'));
            }
          }
        } catch {
          // continue polling
        }
      }, 4000);

      const handleOnline = () => {
        retryConnection();
      };
      window.addEventListener('online', handleOnline);
      window.addEventListener('focus', handleOnline);

      return () => {
        if (pollerRef.current) clearInterval(pollerRef.current);
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('focus', handleOnline);
      };
    } else {
      if (pollerRef.current) {
        clearInterval(pollerRef.current);
        pollerRef.current = null;
      }
    }
  }, [isBackendConnected, retryConnection, refreshUser]);

  const login = async (email, password, userType = 'student') => {
    setLoading(true);
    try {
      const data = await dashboardApi.login(email, password, userType);
      if (data.token) {
        setToken(data.token);
      }
      if (data.user) {
        setUser(data.user);
      }
      setIsBackendConnected(true);
      lastActivityRef.current = Date.now();
      setSessionExpiredNotice('');
      setShowWarningModal(false);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const logout = useCallback(async (reason = 'manual') => {
    setLoading(true);
    setShowWarningModal(false);

    try {
      await dashboardApi.logout();
    } catch (err) {
      console.warn('[AuthContext Logout Error]:', err);
    } finally {
      setToken('');
      setUser(null);
      clearStoredAuth(reason === 'inactivity' ? 'expired' : 'manual_logout');
      setLoading(false);

      if (broadcastChannelRef.current) {
        broadcastChannelRef.current.postMessage({
          type: reason === 'inactivity' ? 'SESSION_EXPIRED' : 'MANUAL_LOGOUT',
          message: reason === 'inactivity'
            ? 'Your session has expired due to 15 minutes of inactivity. Please log in again.'
            : 'Logged out.',
        });
      }

      if (reason === 'inactivity') {
        setSessionExpiredNotice('Your session has expired due to 15 minutes of inactivity. Please log in again.');
      }
    }
  }, []);

  /**
   * "Stay Logged In" Action
   * Resets local activity, sends heartbeat to backend, broadcasts to other tabs, and closes warning modal
   */
  const stayLoggedIn = useCallback(async () => {
    const now = Date.now();
    lastActivityRef.current = now;
    lastServerPingRef.current = now;
    setShowWarningModal(false);

    if (typeof window !== 'undefined') {
      localStorage.setItem('bharatverse_last_activity', now.toString());
    }

    if (broadcastChannelRef.current) {
      broadcastChannelRef.current.postMessage({
        type: 'STAY_LOGGED_IN',
        timestamp: now,
      });
    }

    // Ping backend to touch the MongoDB session record
    try {
      await dashboardApi.recordActivity();
    } catch (e) {
      console.warn('[Stay Logged In Heartbeat]:', e);
    }
  }, []);

  /**
   * Inactivity Detection & Tracking
   * Listens to mouse movement, mouse clicks, keyboard input, scrolling, and touch interactions.
   * Resets the inactivity timer and sends throttled heartbeats to the backend.
   */
  useEffect(() => {
    // Only track activity if user is logged in
    if (!token || !user) {
      setShowWarningModal(false);
      return;
    }

    let lastThrottleTime = 0;

    const recordUserActivity = () => {
      const now = Date.now();

      // Throttle local updates to at most once per 1 second
      if (now - lastThrottleTime >= 1000) {
        lastThrottleTime = now;
        lastActivityRef.current = now;

        if (typeof window !== 'undefined') {
          localStorage.setItem('bharatverse_last_activity', now.toString());
        }

        // If warning modal is showing and user does a conscious interaction, broadcast it
        if (broadcastChannelRef.current) {
          broadcastChannelRef.current.postMessage({
            type: 'ACTIVITY',
            timestamp: now,
          });
        }

        // Throttled heartbeat to backend: ping at most once every 45 seconds while user is active
        if (now - lastServerPingRef.current >= 45000) {
          lastServerPingRef.current = now;
          dashboardApi.recordActivity().catch(() => {});
        }
      }
    };

    // User activity events: mouse movement, mouse clicks, keyboard input, scrolling, touch
    const activityEvents = [
      'mousemove',
      'mousedown',
      'click',
      'keydown',
      'keypress',
      'scroll',
      'touchstart',
      'touchmove',
    ];

    activityEvents.forEach((eventName) => {
      window.addEventListener(eventName, recordUserActivity, { passive: true });
    });

    return () => {
      activityEvents.forEach((eventName) => {
        window.removeEventListener(eventName, recordUserActivity);
      });
    };
  }, [token, user]);

  /**
   * Session Inactivity Timer & Warning Countdown Ticker
   * Checks every 1 second:
   * - At 14 minutes (1 min before 15m): shows warning modal with live 60s countdown
   * - At 15 minutes: triggers automatic logout
   */
  useEffect(() => {
    if (!token || !user) {
      if (tickerRef.current) clearInterval(tickerRef.current);
      setShowWarningModal(false);
      return;
    }

    tickerRef.current = setInterval(() => {
      const { timeoutMs, warningTriggerMs } = getTimeoutConfig();
      const now = Date.now();
      const elapsed = now - lastActivityRef.current;

      if (elapsed >= timeoutMs) {
        // Inactivity limit reached -> Auto logout!
        console.warn(`[AuthContext] Inactivity timeout (${timeoutMs}ms) exceeded. Performing automatic logout.`);
        setShowWarningModal(false);
        logout('inactivity');
      } else if (elapsed >= warningTriggerMs) {
        // Inside warning window (1 minute before logout)
        const remainingMs = Math.max(0, timeoutMs - elapsed);
        const remainingSec = Math.ceil(remainingMs / 1000);

        setShowWarningModal(true);
        setCountdownSeconds(remainingSec);
      } else {
        // User was active
        setShowWarningModal(false);
      }
    }, 1000);

    return () => {
      if (tickerRef.current) clearInterval(tickerRef.current);
    };
  }, [token, user, getTimeoutConfig, logout]);

  const value = {
    user,
    token,
    isAuthenticated: Boolean(token && user),
    loading,
    isBackendConnected,
    isReconnecting,
    retryConnection,
    login,
    logout,
    updateUser,
    refreshUser,
    // Session expiry & inactivity modal states
    showWarningModal,
    countdownSeconds,
    stayLoggedIn,
    sessionExpiredNotice,
    setSessionExpiredNotice,
    recordActivity: stayLoggedIn,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
