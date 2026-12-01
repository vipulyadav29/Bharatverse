import { authFetch } from './apiClient';

const gameFetch = async (endpoint, options = {}) => {
  return authFetch(endpoint, options);
};

export const gamesApi = {
  // Health & diagnostics
  checkHealth: async () => {
    return gameFetch('/games/health');
  },

  // Game catalog & info
  getGames: async () => {
    return gameFetch('/games');
  },

  getGameById: async (gameId) => {
    return gameFetch(`/games/${encodeURIComponent(gameId)}`);
  },

  getGameHistory: async (gameId) => {
    return gameFetch(`/games/${encodeURIComponent(gameId)}/history`);
  },

  getGameRules: async (gameId) => {
    return gameFetch(`/games/${encodeURIComponent(gameId)}/rules`);
  },

  // Game Sessions
  createSession: async ({ gameSlug, gameMode, difficulty, roomCode }) => {
    return gameFetch('/games/sessions', {
      method: 'POST',
      body: JSON.stringify({ gameSlug, gameMode, difficulty, roomCode }),
    });
  },

  getSession: async (sessionId) => {
    return gameFetch(`/games/sessions/${sessionId}`);
  },

  makeMove: async (sessionId, { move, diceRoll }) => {
    return gameFetch(`/games/sessions/${sessionId}/move`, {
      method: 'POST',
      body: JSON.stringify({ move, diceRoll }),
    });
  },

  undoMove: async (sessionId) => {
    return gameFetch(`/games/sessions/${sessionId}/undo`, {
      method: 'POST',
    });
  },

  resignSession: async (sessionId) => {
    return gameFetch(`/games/sessions/${sessionId}/resign`, {
      method: 'POST',
    });
  },

  completeSession: async (sessionId) => {
    return gameFetch(`/games/sessions/${sessionId}/complete`, {
      method: 'POST',
    });
  },

  // Player Stats & Leaderboard
  getMyStats: async () => {
    return gameFetch('/games/stats/me');
  },

  getLeaderboard: async (gameId) => {
    const ep = gameId ? `/games/leaderboard/${encodeURIComponent(gameId)}` : '/games/leaderboard';
    return gameFetch(ep);
  },
};

export default gamesApi;
