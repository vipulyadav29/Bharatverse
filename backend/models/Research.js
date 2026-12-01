import mongoose from 'mongoose';

export const INITIAL_RESEARCH_TOPICS = [
  {
    researchType: 'improved-irrigation',
    title: 'Improved Canals & Stepwell Hydraulics',
    description: 'Construct gravity-fed stone canals to boost food yields by +25% across all provinces.',
    cost: { gold: 150, wood: 100, stone: 80, culture: 40 },
    status: 'available',
    rewards: {
      description: '+25% Food production rate across empire',
      productionBoost: { resource: 'food', multiplier: 1.25, flat: 15 },
      statsBoost: { stat: 'infrastructure', amount: 5 },
    },
  },
  {
    researchType: 'advanced-trade-routes',
    title: 'Grand Uttarapatha & Maritime Guilds',
    description: 'Pave royal caravan highways and charter maritime merchant dhows to expand commerce.',
    cost: { gold: 200, wood: 120, stone: 100, culture: 50 },
    status: 'available',
    rewards: {
      description: '+20 Gold/min and unlocks secondary trade routes',
      productionBoost: { resource: 'gold', multiplier: 1.2, flat: 20 },
      statsBoost: { stat: 'economicStability', amount: 8 },
    },
  },
  {
    researchType: 'education-system',
    title: 'Gurukula & Nalanda Vihara Curriculum',
    description: 'Institutionalize state-supported academies in astronomy, mathematics, logic, and medicine.',
    cost: { gold: 250, wood: 140, stone: 150, culture: 100 },
    status: 'available',
    rewards: {
      description: '+25 Culture/min and +10% Cultural Growth',
      productionBoost: { resource: 'culture', multiplier: 1.3, flat: 25 },
      statsBoost: { stat: 'culturalGrowth', amount: 10 },
    },
  },
  {
    researchType: 'military-training',
    title: 'Dhanurveda & War Elephant Tactics',
    description: 'Codify tactical formations (vyuhas), archery drills, and armor metallurgy.',
    cost: { gold: 220, wood: 150, stone: 120, culture: 60 },
    status: 'available',
    rewards: {
      description: '+20% Military Strength and defense garrison bonuses',
      productionBoost: { resource: 'wood', multiplier: 1.1, flat: 10 },
      statsBoost: { stat: 'militaryStrength', amount: 15 },
    },
  },
];

const researchSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    civilizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Civilization',
      required: true,
      index: true,
    },
    researchType: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    cost: {
      gold: { type: Number, default: 150 },
      wood: { type: Number, default: 100 },
      stone: { type: Number, default: 80 },
      culture: { type: Number, default: 50 },
    },
    status: {
      type: String,
      enum: ['available', 'in-progress', 'completed'],
      default: 'available',
    },
    completionTime: {
      type: Date,
      default: null,
    },
    rewards: {
      description: { type: String, default: '' },
      productionBoost: { type: Object, default: {} },
      statsBoost: { type: Object, default: {} },
    },
  },
  {
    timestamps: true,
    collection: 'research_projects',
  }
);

researchSchema.index({ userId: 1, civilizationId: 1, researchType: 1 }, { unique: true });

const Research = mongoose.model('Research', researchSchema);

export default Research;
