import { authFetch, getStoredToken } from './apiClient';

const profileFetch = async (endpoint, options = {}) => {
  return authFetch(endpoint, options);
};

export const profileApi = {
  // Core Profile
  getMyProfile: async () => {
    return profileFetch('/profile/me');
  },

  updateProfile: async (profileData) => {
    return profileFetch('/profile/me', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  },

  uploadPhoto: async (file) => {
    const formData = new FormData();
    formData.append('photo', file);
    const res = await profileFetch('/profile/upload-photo', {
      method: 'POST',
      body: formData,
    });
    if (res?.user && typeof window !== 'undefined') {
      const existing = JSON.parse(localStorage.getItem('bharatverse_user') || '{}');
      localStorage.setItem('bharatverse_user', JSON.stringify({ ...existing, ...res.user }));
      window.dispatchEvent(new Event('bharatverse_auth_change'));
    }
    return res;
  },

  removePhoto: async () => {
    const res = await profileFetch('/profile/photo', {
      method: 'DELETE',
    });
    if (res?.user && typeof window !== 'undefined') {
      const existing = JSON.parse(localStorage.getItem('bharatverse_user') || '{}');
      localStorage.setItem('bharatverse_user', JSON.stringify({ ...existing, ...res.user }));
      window.dispatchEvent(new Event('bharatverse_auth_change'));
    }
    return res;
  },

  changePassword: async (passwordData) => {
    return profileFetch('/profile/change-password', {
      method: 'PUT',
      body: JSON.stringify(passwordData),
    });
  },

  // Stats & Progress
  getStatistics: async () => {
    return profileFetch('/profile/statistics');
  },

  getAchievements: async () => {
    return profileFetch('/profile/achievements');
  },

  getActivity: async () => {
    return profileFetch('/profile/activity');
  },

  getLearningProgress: async () => {
    return profileFetch('/profile/learning-progress');
  },

  // Saved items
  getSavedItems: async (category, type) => {
    const params = new URLSearchParams();
    if (category && category !== 'all') params.append('category', category);
    if (type && type !== 'all') params.append('type', type);
    const qs = params.toString();
    return profileFetch(`/profile/saved-items${qs ? `?${qs}` : ''}`);
  },

  addSavedItem: async (itemData) => {
    return profileFetch('/profile/saved-items', {
      method: 'POST',
      body: JSON.stringify(itemData),
    });
  },

  removeSavedItem: async (id) => {
    return profileFetch(`/profile/saved-items/${id}`, {
      method: 'DELETE',
    });
  },

  // Settings
  getSettings: async () => {
    return profileFetch('/profile/settings');
  },

  updateSettings: async (settingsData) => {
    return profileFetch('/profile/settings', {
      method: 'PUT',
      body: JSON.stringify(settingsData),
    });
  },
};

export default profileApi;
