import express from 'express';
import {
  getMyProgress,
  completeTopic,
  completeStory,
  explorePeriod,
  getMyAchievements,
} from '../controllers/progressController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(verifyToken);

router.get('/me', getMyProgress);
router.post('/complete-topic', completeTopic);
router.post('/complete-story', completeStory);
router.post('/explore-period', explorePeriod);
router.get('/achievements', getMyAchievements);

export default router;
