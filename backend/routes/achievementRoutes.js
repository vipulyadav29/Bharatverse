import express from 'express';
import {
  getAchievements,
  getAchievementSummary,
  getAchievementCategories,
  getRecentUnlocks,
  getNextMilestone,
  syncAchievements,
} from '../controllers/achievementController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// All achievement routes are protected by JWT authentication
router.use(verifyToken);

// 1. GET /api/achievements?category=...
router.get('/', getAchievements);

// 2. GET /api/achievements/summary
router.get('/summary', getAchievementSummary);

// 3. GET /api/achievements/categories
router.get('/categories', getAchievementCategories);

// 4. GET /api/achievements/recent
router.get('/recent', getRecentUnlocks);

// 5. GET /api/achievements/milestone
router.get('/milestone', getNextMilestone);

// 6. POST /api/achievements/sync
router.post('/sync', syncAchievements);

export default router;
