import Civilization, { CIVILIZATION_PRESETS } from '../models/Civilization.js';
import Building, { INITIAL_BUILDINGS } from '../models/Building.js';
import Research, { INITIAL_RESEARCH_TOPICS } from '../models/Research.js';
import Objective, { INITIAL_OBJECTIVES } from '../models/Objective.js';
import User from '../models/User.js';

export const seedCultureCraftMasterData = async () => {
  try {
    const users = await User.find({});
    for (const user of users) {
      // Ensure user has a default civilization (Maurya Empire)
      let civ = await Civilization.findOne({ userId: user._id, civilizationName: 'Maurya Empire' });
      if (!civ) {
        civ = await Civilization.findOne({ userId: user._id });
        if (!civ) {
          const preset = CIVILIZATION_PRESETS['Maurya Empire'];
          civ = await Civilization.create({
            userId: user._id,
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
      }

      if (civ) {
        // Ensure initial buildings exist
        const bCount = await Building.countDocuments({ userId: user._id, civilizationId: civ._id });
        if (bCount === 0) {
          const toCreate = INITIAL_BUILDINGS.map((b) => ({
            userId: user._id,
            civilizationId: civ._id,
            ...b,
          }));
          await Building.insertMany(toCreate);
        }

        // Ensure initial research topics exist
        const rCount = await Research.countDocuments({ userId: user._id, civilizationId: civ._id });
        if (rCount === 0) {
          const toCreate = INITIAL_RESEARCH_TOPICS.map((r) => ({
            userId: user._id,
            civilizationId: civ._id,
            ...r,
          }));
          await Research.insertMany(toCreate);
        }

        // Ensure initial objectives exist
        const oCount = await Objective.countDocuments({ userId: user._id, civilizationId: civ._id });
        if (oCount === 0) {
          const toCreate = INITIAL_OBJECTIVES.map((o) => ({
            userId: user._id,
            civilizationId: civ._id,
            ...o,
          }));
          await Objective.insertMany(toCreate);
        }
      }
    }
    console.log('[CultureCraft Seed] Initial master presets verified successfully.');
  } catch (error) {
    console.warn('[CultureCraft Seed Warning]:', error.message);
  }
};
