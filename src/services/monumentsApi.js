import { authFetch } from './apiClient';

export const monumentsApi = {
  // Public Monuments endpoints
  getMonuments: async (params = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '' && v !== 'All' && v !== 'All Monuments' && v !== 'All States' && v !== 'All Periods') {
        query.append(k, v);
      }
    });
    const qs = query.toString();
    return authFetch(`/monuments${qs ? `?${qs}` : ''}`);
  },

  getPopular: async () => {
    return authFetch('/monuments/popular');
  },

  getFeatured: async () => {
    return authFetch('/monuments/featured');
  },

  getRegions: async () => {
    return authFetch('/monuments/regions');
  },

  search: async (q) => {
    return authFetch(`/monuments/search?q=${encodeURIComponent(q)}`);
  },

  getById: async (id) => {
    return authFetch(`/monuments/${id}`);
  },

  // Authenticated Exploration endpoints
  getMyExploration: async () => {
    return authFetch('/exploration/me');
  },

  getFavourites: async () => {
    return authFetch('/exploration/favourites');
  },

  addFavourite: async (monumentId) => {
    return authFetch(`/exploration/favourites/${monumentId}`, {
      method: 'POST',
    });
  },

  removeFavourite: async (monumentId) => {
    return authFetch(`/exploration/favourites/${monumentId}`, {
      method: 'DELETE',
    });
  },

  markVisited: async (monumentId, notes = '') => {
    return authFetch(`/exploration/visited/${monumentId}`, {
      method: 'POST',
      body: JSON.stringify({ notes }),
    });
  },

  getProgress: async () => {
    return authFetch('/exploration/progress');
  },
};

export default monumentsApi;
