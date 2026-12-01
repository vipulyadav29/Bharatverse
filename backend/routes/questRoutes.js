import express from 'express';
import {
  getQuests,
  getQuestCategories,
  getFeaturedQuest,
  getRecommendedQuests,
  getLeaderboard,
  getMyProgress,
  getMyQuests,
  getQuestById,
  startQuest,
  submitAnswer,
  completeQuest,
  getQuestProgress,
} from '../controllers/questController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// Optional auth middleware so public endpoints can identify current user if logged in
const optionalAuth = async (req, res, next) => {
  if ((req.cookies && req.cookies.token) || (req.headers.authorization && req.headers.authorization.startsWith('Bearer '))) {
    try {
      await verifyToken(req, res, () => next());
      return;
    } catch {
      // ignore error for optional auth
    }
  }
  next();
};

// ==========================================
// PUBLIC ROUTES
// ==========================================
router.get('/', getQuests);
router.get('/categories', getQuestCategories);
router.get('/featured', getFeaturedQuest);
router.get('/recommended', getRecommendedQuests);
router.get('/leaderboard', optionalAuth, getLeaderboard);

// ==========================================
// AUTHENTICATED USER ROUTES
// ==========================================
// Placed before /:id to prevent matching 'progress' as an ID
router.get(['/progress/me', '/progress'], verifyToken, getMyProgress);
router.get('/my-quests', verifyToken, getMyQuests);

// Specific quest by ID or slug
router.get('/:id', optionalAuth, getQuestById);

// Interactive gameplay actions
router.post('/:id/start', verifyToken, startQuest);
router.post(['/:id/answer', '/:id/submit'], verifyToken, submitAnswer);
router.post('/:id/complete', verifyToken, completeQuest);
router.get('/:id/progress', verifyToken, getQuestProgress);

export default router;
