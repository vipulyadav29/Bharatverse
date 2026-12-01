import express from 'express';
import {
  getMyExploration,
  getFavourites,
  addFavourite,
  removeFavourite,
  markVisited,
  getExplorationProgress,
} from '../controllers/explorationController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(verifyToken);

router.get('/me', getMyExploration);
router.get('/favourites', getFavourites);
router.post('/favourites/:monumentId', addFavourite);
router.delete('/favourites/:monumentId', removeFavourite);
router.post('/visited/:monumentId', markVisited);
router.get('/progress', getExplorationProgress);

export default router;
