import { authFetch } from './apiClient';

const ccFetch = async (endpoint, options = {}) => {
  return authFetch(endpoint, options);
};

export const culturecraftApi = {
  // Civilization
  getCivilization: async (name) => {
    return ccFetch(`/culturecraft/civilization${name ? `?name=${encodeURIComponent(name)}` : ''}`);
  },

  selectCivilization: async (civilizationName) => {
    return ccFetch('/culturecraft/civilization/select', {
      method: 'POST',
      body: JSON.stringify({ civilizationName }),
    });
  },

  getResources: async (name) => {
    return ccFetch(`/culturecraft/resources${name ? `?name=${encodeURIComponent(name)}` : ''}`);
  },

  getStatistics: async (name) => {
    return ccFetch(`/culturecraft/statistics${name ? `?name=${encodeURIComponent(name)}` : ''}`);
  },

  // Buildings
  getBuildings: async (name) => {
    return ccFetch(`/culturecraft/buildings${name ? `?name=${encodeURIComponent(name)}` : ''}`);
  },

  buildBuilding: async (data) => {
    return ccFetch('/culturecraft/buildings/build', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  upgradeBuilding: async (data) => {
    return ccFetch('/culturecraft/buildings/upgrade', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Objectives
  getObjectives: async (name) => {
    return ccFetch(`/culturecraft/objectives${name ? `?name=${encodeURIComponent(name)}` : ''}`);
  },

  claimObjective: async (data) => {
    return ccFetch('/culturecraft/objectives/claim', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Research
  getResearch: async (name) => {
    return ccFetch(`/culturecraft/research${name ? `?name=${encodeURIComponent(name)}` : ''}`);
  },

  startResearch: async (data) => {
    return ccFetch('/culturecraft/research/start', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Trade
  getTradeOptions: async () => {
    return ccFetch('/culturecraft/trade');
  },

  executeTrade: async (data) => {
    return ccFetch('/culturecraft/trade/exchange', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // Policies
  getPolicies: async (name) => {
    return ccFetch(`/culturecraft/policies${name ? `?name=${encodeURIComponent(name)}` : ''}`);
  },

  selectPolicy: async (data) => {
    return ccFetch('/culturecraft/policies/select', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

export default culturecraftApi;
