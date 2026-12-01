import mongoose from 'mongoose';
import Civilization, { CIVILIZATION_PRESETS } from '../models/Civilization.js';
import Building, { INITIAL_BUILDINGS } from '../models/Building.js';
import Research, { INITIAL_RESEARCH_TOPICS } from '../models/Research.js';
import Objective, { INITIAL_OBJECTIVES } from '../models/Objective.js';
import User from '../models/User.js';

// Building shop catalog with base costs and benefits
export const BUILDING_CATALOG = {
  Farm: {
    buildingType: 'Farm',
    name: 'Agricultural Terraces',
    baseCost: { gold: 100, wood: 50, stone: 20 },
    productionBenefit: { resource: 'food', amount: 15 },
    statsBenefit: { stat: 'infrastructure', amount: 3 },
    benefits: '+15 Food/min and expands rural agrarian stability',
  },
  Granary: {
    buildingType: 'Granary',
    name: 'Imperial Grain Silo',
    baseCost: { gold: 150, wood: 80, stone: 40 },
    productionBenefit: { resource: 'food', amount: 10 },
    statsBenefit: { stat: 'economicStability', amount: 5 },
    benefits: '+10 Food/min and +5% Economic Stability against droughts',
  },
  House: {
    buildingType: 'House',
    name: 'Citizen Residential Haveli',
    baseCost: { gold: 80, wood: 40, stone: 30 },
    productionBenefit: { resource: 'people', amount: 20 },
    statsBenefit: { stat: 'happiness', amount: 4 },
    benefits: '+20 Population growth/min and +4% Citizen Happiness',
  },
  Temple: {
    buildingType: 'Temple',
    name: 'Dharmic Sanctum Shrine',
    baseCost: { gold: 200, wood: 100, stone: 120 },
    productionBenefit: { resource: 'culture', amount: 15 },
    statsBenefit: { stat: 'culturalGrowth', amount: 8 },
    benefits: '+15 Culture/min, +8% Cultural Growth, and +5% Happiness',
  },
  Barracks: {
    buildingType: 'Barracks',
    name: 'Royal Warrior Cantonment',
    baseCost: { gold: 180, wood: 90, stone: 80 },
    productionBenefit: { resource: 'wood', amount: 5 },
    statsBenefit: { stat: 'militaryStrength', amount: 12 },
    benefits: '+12% Military Strength and frontier defense garrison',
  },
  Market: {
    buildingType: 'Market',
    name: 'Merchants Bazaar Arcade',
    baseCost: { gold: 150, wood: 80, stone: 50 },
    productionBenefit: { resource: 'gold', amount: 15 },
    statsBenefit: { stat: 'economicStability', amount: 6 },
    benefits: '+15 Gold/min and +6% Economic Stability',
  },
};

export const AVAILABLE_POLICIES = [
  {
    name: 'Dharmic Welfare',
    description: 'Promote ethical welfare, animal hospitals, and civic justice: +10% Happiness, +5 Culture/min.',
    effects: { happiness: 10, culture: 5 },
  },
  {
    name: 'Imperial Roadways',
    description: 'Pave royal arterial roads across provinces: +10% Infrastructure, +10 Gold/min.',
    effects: { infrastructure: 10, gold: 10 },
  },
  {
    name: 'Scholastic Patronage',
    description: 'Subsidize residential universities and debates: +15% Cultural Growth, +10 Culture/min.',
    effects: { culturalGrowth: 15, culture: 10 },
  },
  {
    name: 'Maritime Expansion',
    description: 'Commission blue-water armadas and merchant guilds: +10% Military, +12 Gold/min.',
    effects: { militaryStrength: 10, gold: 12 },
  },
  {
    name: 'Agricultural Subsidy',
    description: 'Grant grain seed and irrigation tax exemptions: +25 Food/min, +5% Happiness.',
    effects: { food: 25, happiness: 5 },
  },
  {
    name: 'Standing Army',
    description: 'Maintain standing professional cavalry and archers: +20% Military, -5 Gold/min.',
    effects: { militaryStrength: 20, gold: -5 },
  },
];

// Server-authoritative calculation of elapsed resource generation
export const updateElapsedResources = async (civ) => {
  if (!civ) return civ;
  const now = new Date();
  const lastUpdate = new Date(civ.lastResourceUpdate || civ.createdAt || now);
  const diffMs = now.getTime() - lastUpdate.getTime();
  const minutesElapsed = diffMs / 60000;

  if (minutesElapsed >= 0.05) {
    // At least 3 seconds
    const foodAdd = Math.floor(minutesElapsed * (civ.resourceProduction.food || 20));
    const woodAdd = Math.floor(minutesElapsed * (civ.resourceProduction.wood || 15));
    const stoneAdd = Math.floor(minutesElapsed * (civ.resourceProduction.stone || 12));
    const goldAdd = Math.floor(minutesElapsed * (civ.resourceProduction.gold || 5));
    const peopleAdd = Math.floor(minutesElapsed * (civ.resourceProduction.people || 30));
    const cultureAdd = Math.floor(minutesElapsed * (civ.resourceProduction.culture || 8));

    civ.resources.food += Math.max(0, foodAdd);
    civ.resources.wood += Math.max(0, woodAdd);
    civ.resources.stone += Math.max(0, stoneAdd);
    civ.resources.gold += Math.max(0, goldAdd);
    civ.resources.people += Math.max(0, peopleAdd);
    civ.resources.culture += Math.max(0, cultureAdd);

    civ.lastResourceUpdate = now;
    await civ.save();

    // Sync objectives related to food and population
    await syncObjectives(civ);
  }

  return civ;
};

// Sync objective progress dynamically
export const syncObjectives = async (civ) => {
  try {
    const objectives = await Objective.find({ userId: civ.userId, civilizationId: civ._id });
    for (const obj of objectives) {
      if (obj.completed) continue;

      if (obj.objectiveKey === 'food-production-800') {
        obj.currentProgress = civ.resources.food;
        if (civ.resources.food >= obj.target) obj.completed = true;
      } else if (obj.objectiveKey === 'population-1200') {
        obj.currentProgress = civ.resources.people;
        if (civ.resources.people >= obj.target) obj.completed = true;
      } else if (obj.objectiveKey === 'expand-trade-routes-3') {
        obj.currentProgress = civ.tradeRoutesCount || 1;
        if ((civ.tradeRoutesCount || 1) >= obj.target) obj.completed = true;
      } else if (obj.objectiveKey === 'build-temple') {
        const temple = await Building.findOne({
          userId: civ.userId,
          civilizationId: civ._id,
          buildingType: 'Temple',
        });
        if (temple) {
          obj.currentProgress = temple.level;
          if (temple.level >= obj.target) obj.completed = true;
        }
      }
      await obj.save();
    }
  } catch (err) {
    console.warn('[Sync Objectives Warning]:', err);
  }
};

// Helper: Ensure a civilization and its initial assets exist for a user
export const ensureUserCivilization = async (userId, chosenCivName = 'Maurya Empire') => {
  const validCivName = CIVILIZATION_PRESETS[chosenCivName] ? chosenCivName : 'Maurya Empire';
  let civ = await Civilization.findOne({ userId, civilizationName: validCivName });

  if (!civ) {
    const preset = CIVILIZATION_PRESETS[validCivName];
    civ = await Civilization.create({
      userId,
      civilizationName: preset.name,
      currentYear: preset.currentYear,
      yearNumeric: preset.yearNumeric,
      epoch: preset.epoch,
      resources: { ...preset.initialResources },
      resourceProduction: { ...preset.initialProduction },
      statistics: { ...preset.initialStats },
      selectedPolicies: [...preset.defaultPolicies],
      tradeRoutesCount: 1,
      lastResourceUpdate: new Date(),
    });
  }

  // Ensure initial 7 buildings exist for this civilization
  const buildingCount = await Building.countDocuments({ userId, civilizationId: civ._id });
  if (buildingCount === 0) {
    const buildingsToCreate = INITIAL_BUILDINGS.map((b) => ({
      userId,
      civilizationId: civ._id,
      ...b,
    }));
    await Building.insertMany(buildingsToCreate);
  }

  // Ensure initial research topics exist
  const researchCount = await Research.countDocuments({ userId, civilizationId: civ._id });
  if (researchCount === 0) {
    const researchToCreate = INITIAL_RESEARCH_TOPICS.map((r) => ({
      userId,
      civilizationId: civ._id,
      ...r,
    }));
    await Research.insertMany(researchToCreate);
  }

  // Ensure initial objectives exist
  const objectiveCount = await Objective.countDocuments({ userId, civilizationId: civ._id });
  if (objectiveCount === 0) {
    const objectivesToCreate = INITIAL_OBJECTIVES.map((o) => ({
      userId,
      civilizationId: civ._id,
      ...o,
    }));
    await Objective.insertMany(objectivesToCreate);
  }

  // Calculate elapsed resource production
  await updateElapsedResources(civ);

  return civ;
};

// ============================================================
// 1. GET /api/culturecraft/civilization
// ============================================================
export const getCivilization = async (req, res) => {
  try {
    const userId = req.user._id;
    const { name } = req.query;

    const civ = await ensureUserCivilization(userId, name || 'Maurya Empire');

    return res.status(200).json({
      success: true,
      civilization: civ,
      availableCivs: Object.keys(CIVILIZATION_PRESETS),
    });
  } catch (err) {
    console.error('[CultureCraft Error - getCivilization]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve civilization' });
  }
};

// ============================================================
// 2. POST /api/culturecraft/civilization/select
// ============================================================
export const selectCivilization = async (req, res) => {
  try {
    const userId = req.user._id;
    const { civilizationName } = req.body;

    if (!civilizationName || !CIVILIZATION_PRESETS[civilizationName]) {
      return res.status(400).json({
        success: false,
        message: 'Invalid civilization name. Choose from: ' + Object.keys(CIVILIZATION_PRESETS).join(', '),
      });
    }

    const civ = await ensureUserCivilization(userId, civilizationName);

    return res.status(200).json({
      success: true,
      message: `Selected ${civilizationName}`,
      civilization: civ,
    });
  } catch (err) {
    console.error('[CultureCraft Error - selectCivilization]:', err);
    return res.status(500).json({ success: false, message: 'Failed to select civilization' });
  }
};

// ============================================================
// 3. GET /api/culturecraft/resources
// ============================================================
export const getResources = async (req, res) => {
  try {
    const userId = req.user._id;
    const { name } = req.query;

    const civ = await ensureUserCivilization(userId, name || 'Maurya Empire');

    return res.status(200).json({
      success: true,
      resources: civ.resources,
      resourceProduction: civ.resourceProduction,
      lastUpdated: civ.lastResourceUpdate,
    });
  } catch (err) {
    console.error('[CultureCraft Error - getResources]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve resources' });
  }
};

// ============================================================
// 4. GET /api/culturecraft/statistics
// ============================================================
export const getStatistics = async (req, res) => {
  try {
    const userId = req.user._id;
    const { name } = req.query;

    const civ = await ensureUserCivilization(userId, name || 'Maurya Empire');

    return res.status(200).json({
      success: true,
      statistics: civ.statistics,
      details: {
        infrastructureFactors: 'Calculated from granaries, aqueducts, and roads',
        militaryFactors: 'Calculated from garrisons, barracks, and arms',
        culturalFactors: 'Calculated from temples, stupas, and research',
        economicFactors: 'Calculated from bazaars, trade routes, and reserves',
        happinessFactors: 'Calculated from food reserves, temples, and peace policies',
      },
    });
  } catch (err) {
    console.error('[CultureCraft Error - getStatistics]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve statistics' });
  }
};

// ============================================================
// 5. GET /api/culturecraft/buildings
// ============================================================
export const getBuildings = async (req, res) => {
  try {
    const userId = req.user._id;
    const { name } = req.query;

    const civ = await ensureUserCivilization(userId, name || 'Maurya Empire');
    const buildings = await Building.find({ userId, civilizationId: civ._id }).sort({ createdAt: 1 });

    return res.status(200).json({
      success: true,
      count: buildings.length,
      buildings,
      catalog: BUILDING_CATALOG,
    });
  } catch (err) {
    console.error('[CultureCraft Error - getBuildings]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve buildings' });
  }
};

// ============================================================
// 6. POST /api/culturecraft/buildings/build
// ============================================================
export const buildBuilding = async (req, res) => {
  try {
    const userId = req.user._id;
    const { buildingType, position } = req.body;
    const civName = req.body.civilizationName || (CIVILIZATION_PRESETS[req.body.name] ? req.body.name : 'Maurya Empire');

    const template = BUILDING_CATALOG[buildingType];
    if (!template) {
      return res.status(400).json({
        success: false,
        message: 'Invalid building type. Options: ' + Object.keys(BUILDING_CATALOG).join(', '),
      });
    }

    const civ = await ensureUserCivilization(userId, civName || 'Maurya Empire');

    // Server-side resource verification
    const { gold: costGold, wood: costWood, stone: costStone = 0 } = template.baseCost;

    if (
      civ.resources.gold < costGold ||
      civ.resources.wood < costWood ||
      civ.resources.stone < costStone
    ) {
      return res.status(400).json({
        success: false,
        message: `Insufficient resources to construct ${template.name}. Required: ${costGold} Gold, ${costWood} Wood, ${costStone} Stone.`,
        currentResources: civ.resources,
      });
    }

    // Deduct resources
    civ.resources.gold -= costGold;
    civ.resources.wood -= costWood;
    civ.resources.stone -= costStone;

    // Apply production bonus
    if (template.productionBenefit) {
      const resKey = template.productionBenefit.resource;
      civ.resourceProduction[resKey] = (civ.resourceProduction[resKey] || 0) + template.productionBenefit.amount;
    }

    // Apply stats bonus
    if (template.statsBenefit) {
      const statKey = template.statsBenefit.stat;
      civ.statistics[statKey] = Math.min(100, (civ.statistics[statKey] || 50) + template.statsBenefit.amount);
    }

    await civ.save();

    // Create building record in MongoDB
    const newBuilding = await Building.create({
      userId,
      civilizationId: civ._id,
      buildingType: template.buildingType,
      name: template.name,
      level: 1,
      position: position || { x: Math.floor(Math.random() * 60) + 20, y: Math.floor(Math.random() * 50) + 25 },
      upgradeCost: {
        gold: Math.round(costGold * 1.5),
        wood: Math.round(costWood * 1.5),
        stone: Math.round(costStone * 1.5 + 20),
      },
      benefits: template.benefits,
      productionBonus: template.productionBenefit,
      statsBonus: template.statsBenefit,
    });

    // Sync objectives
    await syncObjectives(civ);

    return res.status(201).json({
      success: true,
      message: `Successfully constructed ${template.name}!`,
      building: newBuilding,
      resources: civ.resources,
      resourceProduction: civ.resourceProduction,
      statistics: civ.statistics,
    });
  } catch (err) {
    console.error('[CultureCraft Error - buildBuilding]:', err);
    return res.status(500).json({ success: false, message: 'Failed to construct building', error: err.message });
  }
};

// ============================================================
// 7. POST /api/culturecraft/buildings/upgrade
// ============================================================
export const upgradeBuilding = async (req, res) => {
  try {
    const userId = req.user._id;
    const { buildingId } = req.body;
    const civName = req.body.civilizationName || (CIVILIZATION_PRESETS[req.body.name] ? req.body.name : 'Maurya Empire');

    if (!buildingId || !mongoose.Types.ObjectId.isValid(buildingId)) {
      return res.status(400).json({ success: false, message: 'Valid building ID is required' });
    }

    const civ = await ensureUserCivilization(userId, civName || 'Maurya Empire');
    const building = await Building.findOne({ _id: buildingId, userId, civilizationId: civ._id });

    if (!building) {
      return res.status(404).json({ success: false, message: 'Building not found or does not belong to you' });
    }

    const cost = building.upgradeCost || { gold: 100, wood: 50, stone: 50 };

    // Check resources
    if (
      civ.resources.gold < (cost.gold || 0) ||
      civ.resources.wood < (cost.wood || 0) ||
      civ.resources.stone < (cost.stone || 0)
    ) {
      return res.status(400).json({
        success: false,
        message: `Insufficient resources to upgrade ${building.name}. Required: ${cost.gold} Gold, ${cost.wood} Wood, ${cost.stone} Stone.`,
        currentResources: civ.resources,
      });
    }

    // Deduct resources
    civ.resources.gold -= cost.gold || 0;
    civ.resources.wood -= cost.wood || 0;
    civ.resources.stone -= cost.stone || 0;

    // Increment level
    building.level += 1;

    // Apply incremental production bonuses
    if (building.productionBonus && building.productionBonus.resource) {
      const resKey = building.productionBonus.resource;
      civ.resourceProduction[resKey] = (civ.resourceProduction[resKey] || 0) + 5;
    }

    // Apply stats bonus
    if (building.statsBonus && building.statsBonus.stat) {
      const statKey = building.statsBonus.stat;
      civ.statistics[statKey] = Math.min(100, (civ.statistics[statKey] || 50) + 3);
    }

    // Calculate next upgrade cost
    building.upgradeCost = {
      gold: Math.round((cost.gold || 100) * 1.5),
      wood: Math.round((cost.wood || 50) * 1.5),
      stone: Math.round((cost.stone || 50) * 1.5),
    };

    await building.save();
    await civ.save();

    await syncObjectives(civ);

    return res.status(200).json({
      success: true,
      message: `Successfully upgraded ${building.name} to Level ${building.level}!`,
      building,
      resources: civ.resources,
      resourceProduction: civ.resourceProduction,
      statistics: civ.statistics,
    });
  } catch (err) {
    console.error('[CultureCraft Error - upgradeBuilding]:', err);
    return res.status(500).json({ success: false, message: 'Failed to upgrade building' });
  }
};

// ============================================================
// 8. GET /api/culturecraft/objectives
// ============================================================
export const getObjectives = async (req, res) => {
  try {
    const userId = req.user._id;
    const { name } = req.query;

    const civ = await ensureUserCivilization(userId, name || 'Maurya Empire');
    await syncObjectives(civ);

    const objectives = await Objective.find({ userId, civilizationId: civ._id }).sort({ createdAt: 1 });

    return res.status(200).json({
      success: true,
      count: objectives.length,
      objectives,
    });
  } catch (err) {
    console.error('[CultureCraft Error - getObjectives]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve objectives' });
  }
};

// ============================================================
// 9. POST /api/culturecraft/objectives/claim
// ============================================================
export const claimObjective = async (req, res) => {
  try {
    const userId = req.user._id;
    const { objectiveId, name: civName } = req.body;

    if (!objectiveId || !mongoose.Types.ObjectId.isValid(objectiveId)) {
      return res.status(400).json({ success: false, message: 'Valid objective ID is required' });
    }

    const civ = await ensureUserCivilization(userId, civName || 'Maurya Empire');
    const objective = await Objective.findOne({ _id: objectiveId, userId, civilizationId: civ._id });

    if (!objective) {
      return res.status(404).json({ success: false, message: 'Objective not found' });
    }

    if (!objective.completed) {
      return res.status(400).json({ success: false, message: 'Objective is not completed yet' });
    }

    if (objective.claimed) {
      return res.status(400).json({ success: false, message: 'Objective reward has already been claimed' });
    }

    // Claim rewards
    objective.claimed = true;
    await objective.save();

    const reward = objective.reward || { gold: 100, culture: 50, xp: 50 };
    civ.resources.gold += reward.gold || 0;
    civ.resources.culture += reward.culture || 0;
    await civ.save();

    // Award XP to user
    let userXp = 0;
    if (reward.xp) {
      const u = await User.findByIdAndUpdate(userId, { $inc: { xp: reward.xp } }, { new: true });
      userXp = u?.xp || 0;
    }

    return res.status(200).json({
      success: true,
      message: `Reward claimed! +${reward.gold} Gold, +${reward.culture} Culture, +${reward.xp} XP.`,
      reward,
      resources: civ.resources,
      userXp,
      objective,
    });
  } catch (err) {
    console.error('[CultureCraft Error - claimObjective]:', err);
    return res.status(500).json({ success: false, message: 'Failed to claim objective reward' });
  }
};

// ============================================================
// 10. GET /api/culturecraft/research
// ============================================================
export const getResearch = async (req, res) => {
  try {
    const userId = req.user._id;
    const { name } = req.query;

    const civ = await ensureUserCivilization(userId, name || 'Maurya Empire');
    const research = await Research.find({ userId, civilizationId: civ._id }).sort({ createdAt: 1 });

    return res.status(200).json({
      success: true,
      count: research.length,
      research,
    });
  } catch (err) {
    console.error('[CultureCraft Error - getResearch]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve research' });
  }
};

// ============================================================
// 11. POST /api/culturecraft/research/start & complete
// ============================================================
export const startResearch = async (req, res) => {
  try {
    const userId = req.user._id;
    const { researchId, name: civName } = req.body;

    if (!researchId || !mongoose.Types.ObjectId.isValid(researchId)) {
      return res.status(400).json({ success: false, message: 'Valid research ID is required' });
    }

    const civ = await ensureUserCivilization(userId, civName || 'Maurya Empire');
    const project = await Research.findOne({ _id: researchId, userId, civilizationId: civ._id });

    if (!project) {
      return res.status(404).json({ success: false, message: 'Research topic not found' });
    }

    if (project.status === 'completed') {
      return res.status(400).json({ success: false, message: 'This research has already been mastered' });
    }

    const cost = project.cost || { gold: 150, wood: 100, stone: 80, culture: 50 };

    if (
      civ.resources.gold < (cost.gold || 0) ||
      civ.resources.wood < (cost.wood || 0) ||
      civ.resources.stone < (cost.stone || 0) ||
      civ.resources.culture < (cost.culture || 0)
    ) {
      return res.status(400).json({
        success: false,
        message: `Insufficient resources for research. Required: ${cost.gold} Gold, ${cost.wood} Wood, ${cost.stone} Stone, ${cost.culture} Culture.`,
      });
    }

    // Deduct cost
    civ.resources.gold -= cost.gold || 0;
    civ.resources.wood -= cost.wood || 0;
    civ.resources.stone -= cost.stone || 0;
    civ.resources.culture -= cost.culture || 0;

    // Complete research and apply rewards immediately
    project.status = 'completed';
    project.completionTime = new Date();
    await project.save();

    // Apply production and stat boosts
    if (project.rewards) {
      if (project.rewards.productionBoost) {
        const { resource, flat = 15 } = project.rewards.productionBoost;
        if (resource) {
          civ.resourceProduction[resource] = (civ.resourceProduction[resource] || 0) + flat;
        }
      }
      if (project.rewards.statsBoost) {
        const { stat, amount = 10 } = project.rewards.statsBoost;
        if (stat) {
          civ.statistics[stat] = Math.min(100, (civ.statistics[stat] || 50) + amount);
        }
      }
    }

    await civ.save();

    return res.status(200).json({
      success: true,
      message: `Research completed: ${project.title}!`,
      project,
      resources: civ.resources,
      resourceProduction: civ.resourceProduction,
      statistics: civ.statistics,
    });
  } catch (err) {
    console.error('[CultureCraft Error - startResearch]:', err);
    return res.status(500).json({ success: false, message: 'Failed to conduct research' });
  }
};

// ============================================================
// 12. GET & POST /api/culturecraft/trade
// ============================================================
export const getTradeOptions = async (req, res) => {
  return res.status(200).json({
    success: true,
    exchangeRates: [
      { id: 'food-gold', offer: 'food', offerAmount: 100, receive: 'gold', receiveAmount: 40, name: 'Export Granary Grain for Gold' },
      { id: 'wood-stone', offer: 'wood', offerAmount: 100, receive: 'stone', receiveAmount: 70, name: 'Timber Barter for Quarry Stone' },
      { id: 'stone-gold', offer: 'stone', offerAmount: 100, receive: 'gold', receiveAmount: 50, name: 'Fine Sandstone for Imperial Coin' },
      { id: 'gold-culture', offer: 'gold', offerAmount: 100, receive: 'culture', receiveAmount: 60, name: 'Fund Scholars & Classical Arts' },
    ],
  });
};

export const executeTrade = async (req, res) => {
  try {
    const userId = req.user._id;
    const offerResource = req.body.offerResource || req.body.giveResource;
    const receiveResource = req.body.receiveResource || req.body.getResource;
    const offerAmount = req.body.offerAmount || req.body.giveAmount;
    const receiveAmount = req.body.receiveAmount || req.body.getAmount || req.body.giveAmount || 50;
    const civName = req.body.civilizationName || (CIVILIZATION_PRESETS[req.body.name] ? req.body.name : 'Maurya Empire');

    const validResources = ['food', 'wood', 'stone', 'gold', 'people', 'culture'];
    if (!validResources.includes(offerResource) || !validResources.includes(receiveResource)) {
      return res.status(400).json({ success: false, message: 'Invalid resources specified for barter' });
    }

    const oAmt = parseInt(offerAmount, 10);
    const rAmt = parseInt(receiveAmount, 10);
    if (isNaN(oAmt) || oAmt <= 0 || isNaN(rAmt) || rAmt <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid trade quantities' });
    }

    const civ = await ensureUserCivilization(userId, civName || 'Maurya Empire');

    if (civ.resources[offerResource] < oAmt) {
      return res.status(400).json({
        success: false,
        message: `Insufficient ${offerResource}. You have ${civ.resources[offerResource]}, required ${oAmt}.`,
      });
    }

    // Atomic exchange
    civ.resources[offerResource] -= oAmt;
    civ.resources[receiveResource] += rAmt;
    civ.tradeRoutesCount = (civ.tradeRoutesCount || 1) + 1;

    await civ.save();
    await syncObjectives(civ);

    return res.status(200).json({
      success: true,
      message: `Trade executed: Exchanged ${oAmt} ${offerResource} for ${rAmt} ${receiveResource}!`,
      resources: civ.resources,
      tradeRoutesCount: civ.tradeRoutesCount,
    });
  } catch (err) {
    console.error('[CultureCraft Error - executeTrade]:', err);
    return res.status(500).json({ success: false, message: 'Failed to execute trade' });
  }
};

// ============================================================
// 13. GET & POST /api/culturecraft/policies
// ============================================================
export const getPolicies = async (req, res) => {
  try {
    const userId = req.user._id;
    const { name } = req.query;

    const civ = await ensureUserCivilization(userId, name || 'Maurya Empire');

    return res.status(200).json({
      success: true,
      availablePolicies: AVAILABLE_POLICIES,
      selectedPolicies: civ.selectedPolicies || [],
    });
  } catch (err) {
    console.error('[CultureCraft Error - getPolicies]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve policies' });
  }
};

export const selectPolicy = async (req, res) => {
  try {
    const userId = req.user._id;
    const { policyName, action = 'toggle', name: civName } = req.body;

    const policyDef = AVAILABLE_POLICIES.find((p) => p.name === policyName);
    if (!policyDef) {
      return res.status(400).json({ success: false, message: 'Unknown policy' });
    }

    const civ = await ensureUserCivilization(userId, civName || 'Maurya Empire');
    let policies = civ.selectedPolicies || [];

    const isSelected = policies.includes(policyName);

    if (action === 'remove' || (action === 'toggle' && isSelected)) {
      policies = policies.filter((p) => p !== policyName);
    } else if (action === 'add' || (action === 'toggle' && !isSelected)) {
      if (policies.length >= 3) {
        return res.status(400).json({
          success: false,
          message: 'Maximum 3 policies can be enacted simultaneously.',
        });
      }
      policies.push(policyName);
    }

    civ.selectedPolicies = policies;
    await civ.save();

    return res.status(200).json({
      success: true,
      message: `Policies updated for ${civ.civilizationName}`,
      selectedPolicies: civ.selectedPolicies,
    });
  } catch (err) {
    console.error('[CultureCraft Error - selectPolicy]:', err);
    return res.status(500).json({ success: false, message: 'Failed to update policy' });
  }
};
