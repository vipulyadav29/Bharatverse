/**
 * Unified API Client for BharatVerse
 * Provides resilient network handling, session preservation across backend restarts,
 * automatic token refresh on access token expiry, multi-tab activity syncing,
 * and reliable distinction between network/server outages and real authentication errors.
 */

export const getApiBase = () => {
  if (typeof window !== 'undefined' && window.__BHARATVERSE_API_URL__) {
    return window.__BHARATVERSE_API_URL__;
  }
  return 'http://localhost:5000/api';
};

/**
 * Synchronously parse OAuth token & user payload from URL query parameters.
 * Persists immediately into localStorage to avoid any render race condition.
 */
export const syncUrlAuthToStorage = () => {
  if (typeof window === 'undefined') return { token: '', user: null };
  try {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');
    const userRaw = params.get('user');
    if (token) {
      localStorage.setItem('bharatverse_token', token);
      localStorage.setItem('bharatverse_last_activity', Date.now().toString());
      let user = null;
      if (userRaw) {
        try {
          user = JSON.parse(decodeURIComponent(userRaw));
          localStorage.setItem('bharatverse_user', JSON.stringify(user));
        } catch (e) {
          console.warn('[apiClient] Failed to parse OAuth user parameter:', e);
        }
      }
      return { token, user };
    }
  } catch (err) {
    console.warn('[apiClient] Error reading URL auth params:', err);
  }
  return { token: '', user: null };
};

// Helper to get stored auth token
export const getStoredToken = () => {
  if (typeof window === 'undefined') return '';
  const stored = localStorage.getItem('bharatverse_token');
  if (stored) return stored;
  const synced = syncUrlAuthToStorage();
  return synced.token || '';
};

// Helper to get stored refresh token
export const getStoredRefreshToken = () => {
  if (typeof window === 'undefined') return '';
  return localStorage.getItem('bharatverse_refresh_token') || '';
};

// Helper to get stored session ID
export const getStoredSessionId = () => {
  if (typeof window === 'undefined') return '';
  return localStorage.getItem('bharatverse_session_id') || '';
};

// Helper to get stored user
export const getStoredUser = () => {
  if (typeof window === 'undefined') return null;
  try {
    const data = localStorage.getItem('bharatverse_user');
    if (data) return JSON.parse(data);
  } catch {
    // ignore
  }
  const synced = syncUrlAuthToStorage();
  if (synced.user) return synced.user;

  // Fallback: decode JWT payload if token exists to restore session even before backend responds
  const token = localStorage.getItem('bharatverse_token');
  if (token && token.includes('.')) {
    try {
      const parts = token.split('.');
      if (parts.length === 3) {
        const base64Url = parts[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
          atob(base64)
            .split('')
            .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        );
        const payload = JSON.parse(jsonPayload);
        if (payload && (payload.id || payload._id)) {
          const fallbackUser = {
            id: payload.id || payload._id,
            _id: payload.id || payload._id,
            email: payload.email || '',
            role: payload.role || 'student',
            fullName: payload.fullName || (payload.email ? payload.email.split('@')[0] : 'Bharat Explorer'),
            interest: 'Indian History',
          };
          return fallbackUser;
        }
      }
    } catch {
      // ignore
    }
  }

  return null;
};

export const setStoredAuth = (token, user, refreshToken, sessionId) => {
  if (typeof window === 'undefined') return;
  if (token) {
    localStorage.setItem('bharatverse_token', token);
  }
  if (user) {
    localStorage.setItem('bharatverse_user', JSON.stringify(user));
  }
  if (refreshToken) {
    localStorage.setItem('bharatverse_refresh_token', refreshToken);
  }
  if (sessionId) {
    localStorage.setItem('bharatverse_session_id', sessionId);
  }
  localStorage.setItem('bharatverse_last_activity', Date.now().toString());
  window.dispatchEvent(new Event('bharatverse_auth_change'));
};

export const clearStoredAuth = (reason = 'logout') => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('bharatverse_token');
  localStorage.removeItem('bharatverse_user');
  localStorage.removeItem('bharatverse_refresh_token');
  localStorage.removeItem('bharatverse_session_id');
  localStorage.removeItem('bharatverse_last_activity');
  window.dispatchEvent(new Event('bharatverse_auth_change'));

  if (reason === 'expired') {
    window.dispatchEvent(new CustomEvent('bharatverse_session_expired', {
      detail: { reason: 'Session expired due to inactivity', timestamp: Date.now() },
    }));
  }
};

let lastConnectionState = true;

export const emitConnectionChange = (connected) => {
  if (typeof window === 'undefined') return;
  if (lastConnectionState !== connected) {
    lastConnectionState = connected;
    window.dispatchEvent(new CustomEvent('bharatverse_connection_change', {
      detail: { connected, timestamp: Date.now() },
    }));
  }
};

/**
 * Check if the backend is currently reachable via /api/health
 */
export const checkBackendHealth = async () => {
  const base = getApiBase();
  const candidates = [
    `${base}/health`,
    base.replace(/\/api$/, '/health'),
    '/api/health',
    '/health',
  ];

  for (const url of candidates) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);
      const res = await fetch(url, {
        method: 'GET',
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      if (res.ok) {
        emitConnectionChange(true);
        return true;
      }
    } catch {
      // try next candidate
    }
  }
  emitConnectionChange(false);
  return false;
};

// Internal refresh token mutex to avoid multiple simultaneous refresh requests
let refreshPromise = null;

export const executeRefreshToken = async () => {
  if (refreshPromise) return refreshPromise;

  refreshPromise = (async () => {
    try {
      const base = getApiBase();
      const storedRefreshToken = getStoredRefreshToken();
      const storedSessionId = getStoredSessionId();

      const response = await fetch(`${base}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(storedRefreshToken ? { 'X-Refresh-Token': storedRefreshToken } : {}),
          ...(storedSessionId ? { 'X-Session-Id': storedSessionId } : {}),
        },
        credentials: 'include',
        body: JSON.stringify({
          refreshToken: storedRefreshToken,
          sessionId: storedSessionId,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (response.status === 401) {
          clearStoredAuth('expired');
        }
        throw new Error(data.message || 'Session refresh failed');
      }

      if (data.token) {
        setStoredAuth(data.token, data.user, data.refreshToken || storedRefreshToken, data.sessionId || storedSessionId);
        return data.token;
      }
      return null;
    } finally {
      refreshPromise = null;
    }
  })();

  return refreshPromise;
};

/**
 * Resilient authenticated fetch with retry capability, automatic session token refresh,
 * network outage protection, and strict separation between connectivity errors and authentication invalidation.
 */
export const authFetch = async (endpoint, options = {}, retries = 1) => {
  const token = getStoredToken();
  const isFormData = options.body instanceof FormData;

  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const primaryBase = getApiBase();
  const secondaryBase = primaryBase.startsWith('http') ? '/api' : 'http://localhost:5000/api';

  let response;
  let isNetworkFailure = false;

  const attemptFetch = async (url) => {
    return fetch(url, {
      ...options,
      headers,
      credentials: 'include', // Sends HTTP-only cookies
    });
  };

  try {
    response = await attemptFetch(`${primaryBase}${endpoint}`);
  } catch {
    // Try secondary base if available
    try {
      response = await attemptFetch(`${secondaryBase}${endpoint}`);
    } catch {
      isNetworkFailure = true;
    }
  }

  // Handle transient network failure (server stopped/restarting)
  if (isNetworkFailure || !response) {
    emitConnectionChange(false);

    // If retry is allowed and it's a GET request, retry once after short backoff
    const isGet = !options.method || options.method.toUpperCase() === 'GET';
    if (retries > 0 && isGet) {
      await new Promise((r) => setTimeout(r, 800));
      return authFetch(endpoint, options, retries - 1);
    }

    const netError = new Error('BharatVerse backend server is temporarily unavailable.');
    netError.name = 'BackendConnectionError';
    netError.isNetworkError = true;
    netError.isConnectionError = true;
    netError.status = 0;
    // NEVER clear tokens on network error!
    throw netError;
  }

  // Server responded! Emit connection state true
  emitConnectionChange(true);

  // Parse response data safely
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    // Database or service initialization/reconnecting state (503)
    if (response.status === 503) {
      const dbErr = new Error(data.message || 'BharatVerse database is initializing. Retrying shortly...');
      dbErr.status = 503;
      dbErr.isServiceUnavailable = true;
      dbErr.data = data;
      throw dbErr;
    }

    // 401 Unauthorized handling:
    if (response.status === 401) {
      // 1. If access token expired, attempt automatic token refresh (if not already refreshing)
      if (data.tokenExpired && endpoint !== '/auth/refresh' && retries > 0) {
        try {
          const freshToken = await executeRefreshToken();
          if (freshToken) {
            // Retry the original request with the freshly acquired token
            return authFetch(endpoint, {
              ...options,
              headers: {
                ...options.headers,
                Authorization: `Bearer ${freshToken}`,
              },
            }, retries - 1);
          }
        } catch {
          // Token refresh failed - will fall through to session expired handling below
        }
      }

      const isSessionExpired = Boolean(
        data.expired ||
        data.sessionExpired ||
        (data.message && data.message.toLowerCase().includes('expired'))
      );

      const isInvalidToken = Boolean(
        data.invalidToken ||
        data.authRequired ||
        data.userNotFound ||
        (data.message && (
          data.message.toLowerCase().includes('token') ||
          data.message.toLowerCase().includes('session') ||
          data.message.toLowerCase().includes('authenticated') ||
          data.message.toLowerCase().includes('no longer exists')
        ))
      );

      if (isSessionExpired) {
        console.warn('[apiClient] Server confirmed session expired. Clearing stored credentials.');
        clearStoredAuth('expired');
      } else if (isInvalidToken) {
        console.warn('[apiClient] Server confirmed token invalid. Clearing stored credentials.');
        clearStoredAuth('invalid');
      }
    }

    const error = new Error(data.message || `Request failed with status ${response.status}`);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  // Record successful activity timestamp
  if (typeof window !== 'undefined') {
    localStorage.setItem('bharatverse_last_activity', Date.now().toString());
  }

  return data;
};

export default {
  getApiBase,
  getStoredToken,
  getStoredRefreshToken,
  getStoredSessionId,
  getStoredUser,
  setStoredAuth,
  clearStoredAuth,
  checkBackendHealth,
  authFetch,
  syncUrlAuthToStorage,
  emitConnectionChange,
  executeRefreshToken,
};
