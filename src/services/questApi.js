import { authFetch } from './apiClient';

const questFetch = async (endpoint, options = {}) => {
  return authFetch(endpoint, options);
};

export const questApi = {
  // Public & List Endpoints
  getQuests: async (params = {}) => {
    const query = new URLSearchParams();
    if (params.category && params.category !== 'all' && params.category !== 'All Quests') {
      query.append('category', params.category);
    }
    if (params.era && params.era !== 'all') {
      query.append('era', params.era);
    }
    if (params.difficulty && params.difficulty !== 'all') {
      query.append('difficulty', params.difficulty);
    }
    if (params.search) {
      query.append('search', params.search);
    }
    if (params.featured) {
      query.append('featured', 'true');
    }
    if (params.recommended) {
      query.append('recommended', 'true');
    }
    if (params.limit) {
      query.append('limit', params.limit);
    }
    const qs = query.toString();
    return questFetch(`/quests${qs ? `?${qs}` : ''}`);
  },

  getCategories: async () => {
    return questFetch('/quests/categories');
  },

  getFeaturedQuest: async () => {
    return questFetch('/quests/featured');
  },

  getRecommendedQuests: async () => {
    return questFetch('/quests/recommended');
  },

  getLeaderboard: async (limit = 5) => {
    return questFetch(`/quests/leaderboard?limit=${limit}`);
  },

  getQuestById: async (id) => {
    return questFetch(`/quests/${id}`);
  },

  // Authenticated User Endpoints
  getMyProgress: async () => {
    return questFetch('/quests/progress/me');
  },

  getMyQuests: async () => {
    return questFetch('/quests/my-quests');
  },

  startQuest: async (id) => {
    return questFetch(`/quests/${id}/start`, {
      method: 'POST',
    });
  },

  submitAnswer: async (id, stage, answer) => {
    return questFetch(`/quests/${id}/answer`, {
      method: 'POST',
      body: JSON.stringify({ stage, answer }),
    });
  },

  completeQuest: async (id) => {
    return questFetch(`/quests/${id}/complete`, {
      method: 'POST',
    });
  },

  getQuestProgress: async (id) => {
    return questFetch(`/quests/${id}/progress`);
  },

  // AI Assistant Endpoints
  askQuestGuide: async (message, conversationHistory = [], language = 'en', interactionId = null) => {
    return questFetch('/ai/quest-guide', {
      method: 'POST',
      body: JSON.stringify({ message, conversationHistory, language, interactionId }),
    });
  },

  getQuestGuideHistory: async () => {
    return questFetch('/ai/quest-guide/history');
  },

  clearQuestGuideHistory: async () => {
    return questFetch('/ai/quest-guide/history', {
      method: 'DELETE',
    });
  },

  checkHealth: async () => {
    return questFetch('/health');
  },
};

export default questApi;
