import { authFetch, getApiBase, getStoredToken } from './apiClient';

const settingsFetch = async (endpoint, options = {}) => {
  return authFetch(endpoint, options);
};

export const settingsApi = {
  // 1. Get full authenticated user settings
  getSettings: async () => {
    return settingsFetch('/settings');
  },

  // 2. Update profile fields
  updateProfile: async (profileData) => {
    const res = await settingsFetch('/settings/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
    if (res?.user && typeof window !== 'undefined') {
      const existing = JSON.parse(localStorage.getItem('bharatverse_user') || '{}');
      localStorage.setItem('bharatverse_user', JSON.stringify({ ...existing, ...res.user }));
      window.dispatchEvent(new Event('bharatverse_auth_change'));
    }
    return res;
  },

  // 3. Update appearance and language preferences
  updatePreferences: async (preferencesData) => {
    return settingsFetch('/settings/preferences', {
      method: 'PUT',
      body: JSON.stringify(preferencesData),
    });
  },

  // 4. Update notification toggles
  updateNotifications: async (notificationData) => {
    return settingsFetch('/settings/notifications', {
      method: 'PUT',
      body: JSON.stringify(notificationData),
    });
  },

  // 5. Update privacy toggles
  updatePrivacy: async (privacyData) => {
    return settingsFetch('/settings/privacy', {
      method: 'PUT',
      body: JSON.stringify(privacyData),
    });
  },

  // 6. Change password with current password verification
  changePassword: async (passwordData) => {
    return settingsFetch('/settings/password', {
      method: 'PUT',
      body: JSON.stringify(passwordData),
    });
  },

  // 7. Export user data (download file directly in browser)
  exportData: async (type = 'full', format = 'json') => {
    const token = getStoredToken();
    const base = getApiBase();
    const url = `${base}/settings/export?type=${type}&format=${format}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      credentials: 'include',
    });

    if (!response.ok) {
      const errJson = await response.json().catch(() => ({}));
      throw new Error(errJson.message || `Export failed with status ${response.status}`);
    }

    const blob = await response.blob();
    const contentDisposition = response.headers.get('content-disposition');
    let filename = `bharatverse_${type}_export.${format}`;
    if (contentDisposition) {
      const match = contentDisposition.match(/filename="?([^"]+)"?/);
      if (match && match[1]) filename = match[1];
    }

    const blobUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(blobUrl);

    return { success: true, filename };
  },

  // 8. Terminate all active sessions
  logoutAllSessions: async () => {
    return settingsFetch('/settings/logout-all', {
      method: 'POST',
    });
  },

  // 9. Permanently delete account
  deleteAccount: async (payload) => {
    return settingsFetch('/settings/account', {
      method: 'DELETE',
      body: JSON.stringify(payload),
    });
  },
};

export default settingsApi;
