import express from 'express';
import {
  getCivilization,
  selectCivilization,
  getResources,
  getStatistics,
  getBuildings,
  buildBuilding,
  upgradeBuilding,
  getObjectives,
  claimObjective,
  getResearch,
  startResearch,
  getTradeOptions,
  executeTrade,
  getPolicies,
  selectPolicy,
} from '../controllers/culturecraftController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// All CultureCraft gameplay routes are strictly protected by JWT
router.use(verifyToken);

// Civilization endpoints
router.get('/civilization', getCivilization);
router.post('/civilization/select', selectCivilization);
router.get('/resources', getResources);
router.get('/statistics', getStatistics);

// Building management
router.get('/buildings', getBuildings);
router.post('/buildings/build', buildBuilding);
router.post('/buildings/upgrade', upgradeBuilding);

// Objectives
router.get('/objectives', getObjectives);
router.post('/objectives/claim', claimObjective);

// Research
router.get('/research', getResearch);
router.post('/research/start', startResearch);
router.post('/research/complete', startResearch); // Alias

// Trade
router.get('/trade', getTradeOptions);
router.post('/trade/exchange', executeTrade);
router.post('/trade', executeTrade); // Alias

// Policies
router.get('/policies', getPolicies);
router.post('/policies/select', selectPolicy);

export default router;
