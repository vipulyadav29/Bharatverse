import {
  getApiBase,
  getStoredToken,
  getStoredRefreshToken,
  getStoredSessionId,
  getStoredUser,
  setStoredAuth,
  clearStoredAuth,
  syncUrlAuthToStorage,
  authFetch,
  checkBackendHealth,
  executeRefreshToken,
} from './apiClient';

export {
  getApiBase,
  getStoredToken,
  getStoredRefreshToken,
  getStoredSessionId,
  getStoredUser,
  setStoredAuth,
  clearStoredAuth,
  syncUrlAuthToStorage,
  checkBackendHealth,
  executeRefreshToken,
};

export const dashboardApi = {
  // Verify active session with backend (validates token & retrieves fresh profile)
  verifySession: async () => {
    try {
      return await authFetch('/auth/verify');
    } catch (err) {
      // If /auth/verify is not supported, fallback to /dashboard/overview
      if (err.status === 404) {
        return await authFetch('/dashboard/overview');
      }
      throw err;
    }
  },

  // Record user activity / stay logged in heartbeat
  recordActivity: async () => {
    try {
      return await authFetch('/auth/activity', { method: 'POST' });
    } catch (err) {
      // Don't throw if activity ping fails due to transient connection
      return null;
    }
  },

  // Refresh active session token
  refreshToken: async () => {
    return executeRefreshToken();
  },

  // Login
  login: async (email, password, userType = 'student') => {
    const response = await fetch(`${getApiBase()}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password, userType }),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.message || 'Login failed.');
    }

    if (data.token || data.user) {
      setStoredAuth(data.token, data.user, data.refreshToken, data.sessionId);
    }

    return data;
  },

  // Forgot Password: Send OTP
  forgotPassword: async (email) => {
    const response = await fetch(`${getApiBase()}/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Failed to request password reset code.');
    }
    return data;
  },

  // Verify Reset OTP
  verifyResetOtp: async (email, otp) => {
    const response = await fetch(`${getApiBase()}/auth/verify-reset-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp }),
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Invalid or expired verification code.');
    }
    return data;
  },

  // Reset Password
  resetPassword: async (email, resetToken, newPassword, confirmPassword) => {
    const response = await fetch(`${getApiBase()}/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, resetToken, newPassword, confirmPassword }),
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Failed to reset password.');
    }
    return data;
  },

  // Logout (Intentional user action)
  logout: async () => {
    try {
      const sessionId = getStoredSessionId();
      const refreshToken = getStoredRefreshToken();
      await fetch(`${getApiBase()}/auth/logout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(getStoredToken() ? { Authorization: `Bearer ${getStoredToken()}` } : {}),
        },
        credentials: 'include',
        body: JSON.stringify({ sessionId, refreshToken }),
      });
    } catch (err) {
      console.warn('[Logout API Warning]:', err);
    } finally {
      clearStoredAuth('manual_logout');
    }
  },

  // Profile & Overview data
  getMe: async () => {
    return authFetch('/dashboard/me');
  },

  getOverview: async () => {
    return authFetch('/dashboard/overview');
  },

  // Real statistics
  getStats: async () => {
    return authFetch('/dashboard/stats');
  },

  // Continue Learning courses
  getContinueLearning: async () => {
    return authFetch('/dashboard/continue-learning');
  },

  // Course Recommendations
  getRecommendations: async () => {
    return authFetch('/dashboard/recommendations');
  },

  // Recent Activity Feed
  getActivity: async () => {
    return authFetch('/dashboard/activity');
  },

  // Journey progress by category
  getProgress: async () => {
    return authFetch('/dashboard/progress');
  },

  // Historical Quizzes
  getQuizzes: async () => {
    return authFetch('/dashboard/quizzes');
  },

  // Achievements & Badges
  getAchievements: async () => {
    return authFetch('/dashboard/achievements');
  },

  // BharatQuest Missions
  getMissions: async () => {
    return authFetch('/dashboard/missions');
  },

  // Upcoming Events & Webinars
  getEvents: async () => {
    return authFetch('/dashboard/events');
  },

  // Leaderboard
  getLeaderboard: async () => {
    return authFetch('/dashboard/leaderboard');
  },

  // Profile Photo Upload (multipart/form-data)
  uploadProfilePhoto: async (file) => {
    const formData = new FormData();
    formData.append('photo', file);

    const data = await authFetch('/dashboard/profile/photo', {
      method: 'POST',
      body: formData,
    });

    if (data.user) {
      const existing = getStoredUser() || {};
      const merged = { ...existing, ...data.user };
      setStoredAuth(null, merged);
    }

    return data;
  },

  // Interactive Actions
  completeLesson: async (courseSlug) => {
    return authFetch('/dashboard/lessons/complete', {
      method: 'POST',
      body: JSON.stringify({ courseSlug }),
    });
  },

  submitQuiz: async (quizSlug, score = 8, totalQuestions = 10) => {
    return authFetch('/dashboard/quizzes/submit', {
      method: 'POST',
      body: JSON.stringify({ quizSlug, score, totalQuestions }),
    });
  },

  registerEvent: async (eventId) => {
    return authFetch(`/dashboard/events/${eventId}/register`, {
      method: 'POST',
      body: JSON.stringify({}),
    });
  },

  // Notifications API
  getNotifications: async () => {
    return authFetch('/dashboard/notifications');
  },

  markAllNotificationsAsRead: async () => {
    return authFetch('/dashboard/notifications/read-all', {
      method: 'PUT',
    });
  },

  markNotificationAsRead: async (id) => {
    return authFetch(`/dashboard/notifications/${id}/read`, {
      method: 'PUT',
    });
  },
};

export default dashboardApi;
