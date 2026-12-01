import { authFetch } from './apiClient';

export const historyApi = {
  // History Timeline & Master Data
  getTimeline: async () => {
    return authFetch('/history/timeline');
  },

  getPeriodBySlug: async (slug) => {
    return authFetch(`/history/periods/${slug}`);
  },

  submitPeriodQuiz: async (slug, answers) => {
    return authFetch(`/history/periods/${slug}/quiz`, {
      method: 'POST',
      body: JSON.stringify({ answers }),
    });
  },

  togglePeriodBookmark: async (slug) => {
    return authFetch(`/history/periods/${slug}/bookmark`, {
      method: 'POST',
    });
  },

  getPeriodBookmarkStatus: async (slug) => {
    return authFetch(`/history/periods/${slug}/bookmark-status`);
  },

  getTopics: async () => {
    return authFetch('/history/topics');
  },

  getTopicById: async (id) => {
    return authFetch(`/history/topics/${id}`);
  },

  getStories: async () => {
    return authFetch('/history/stories');
  },

  getStoryById: async (id) => {
    return authFetch(`/history/stories/${id}`);
  },

  // Interactive Quiz
  getQuizQuestions: async (params = {}) => {
    const query = new URLSearchParams();
    if (params.category && params.category !== 'All') query.append('category', params.category);
    if (params.difficulty && params.difficulty !== 'All') query.append('difficulty', params.difficulty);
    if (params.mode) query.append('mode', params.mode);
    if (params.limit) query.append('limit', params.limit);
    const queryString = query.toString() ? `?${query.toString()}` : '';
    return authFetch(`/quiz/questions${queryString}`);
  },

  submitQuiz: async (payload) => {
    const body = Array.isArray(payload) ? { answers: payload } : payload;
    return authFetch('/quiz/submit', {
      method: 'POST',
      body: JSON.stringify(body),
    });
  },

  getQuizPerformance: async () => {
    return authFetch('/quiz/performance');
  },

  resetQuizPerformance: async () => {
    return authFetch('/quiz/reset', {
      method: 'POST',
    });
  },

  // Dynamic Learning Progress & Achievements
  getProgress: async () => {
    return authFetch('/progress/me');
  },

  completeTopic: async (topicId) => {
    return authFetch('/progress/complete-topic', {
      method: 'POST',
      body: JSON.stringify({ topicId }),
    });
  },

  completeStory: async (storyId) => {
    return authFetch('/progress/complete-story', {
      method: 'POST',
      body: JSON.stringify({ storyId }),
    });
  },

  explorePeriod: async (periodId) => {
    return authFetch('/progress/explore-period', {
      method: 'POST',
      body: JSON.stringify({ periodId }),
    });
  },

  getAchievements: async () => {
    return authFetch('/progress/achievements');
  },
};

export default historyApi;
