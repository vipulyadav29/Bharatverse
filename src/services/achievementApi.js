import { authFetch } from './apiClient';

const achievementFetch = async (endpoint, options = {}) => {
  return authFetch(endpoint, options);
};

export const achievementApi = {
  // Get all achievements (optionally filtered by category)
  getAchievements: async (category = 'All') => {
    const query = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
    return achievementFetch(`/achievements${query}`);
  },

  // Get achievement summary metrics (overview, unlocked count, total count, completion percentage, total XP)
  getSummary: async () => {
    return achievementFetch('/achievements/summary');
  },

  // Get category breakdown
  getCategories: async () => {
    return achievementFetch('/achievements/categories');
  },

  // Get recently unlocked badges (both method names supported)
  getRecentUnlocks: async (limit = 5) => {
    return achievementFetch(`/achievements/recent?limit=${limit}`);
  },

  getRecentAchievements: async (limit = 5) => {
    return achievementFetch(`/achievements/recent?limit=${limit}`);
  },

  // Get next closest milestone
  getNextMilestone: async () => {
    return achievementFetch('/achievements/milestone');
  },

  // Authoritatively trigger recalculation & synchronization of achievements
  syncAchievements: async () => {
    return achievementFetch('/achievements/sync', {
      method: 'POST',
    });
  },

  // Trigger achievement check
  triggerCheck: async (actionType = 'general') => {
    return achievementFetch('/achievements/check', {
      method: 'POST',
      body: JSON.stringify({ actionType }),
    });
  },

  // Claim milestone bonus XP
  claimMilestone: async (milestoneId) => {
    return achievementFetch('/achievements/milestone', {
      method: 'POST',
      body: JSON.stringify({ milestoneId }),
    });
  },
};

export default achievementApi;
