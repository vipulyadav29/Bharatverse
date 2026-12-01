import express from 'express';
import {
  getMonuments,
  getPopularMonuments,
  getFeaturedMonuments,
  getRegions,
  searchMonuments,
  getMonumentById,
} from '../controllers/monumentController.js';

const router = express.Router();

router.get('/popular', getPopularMonuments);
router.get('/featured', getFeaturedMonuments);
router.get('/regions', getRegions);
router.get('/search', searchMonuments);
router.get('/:id', getMonumentById);
router.get('/', getMonuments);

export default router;
