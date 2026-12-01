import mongoose from 'mongoose';

export const INITIAL_BUILDINGS = [
  {
    buildingType: 'Farm',
    name: 'Royal Paddy Terraces',
    level: 2,
    position: { x: 18, y: 32 },
    upgradeCost: { gold: 120, wood: 60, stone: 30 },
    benefits: '+20 Food/min and boosts agricultural population growth',
    productionBonus: { resource: 'food', amount: 20 },
    statsBonus: { stat: 'infrastructure', amount: 3 },
  },
  {
    buildingType: 'Granary',
    name: 'Imperial Reserve Granary',
    level: 2,
    position: { x: 22, y: 55 },
    upgradeCost: { gold: 180, wood: 90, stone: 60 },
    benefits: 'Prevents famine loss, +10 Food/min, +5% Economic Stability',
    productionBonus: { resource: 'food', amount: 10 },
    statsBonus: { stat: 'economicStability', amount: 5 },
  },
  {
    buildingType: 'Market',
    name: 'Silk & Spice Bazaar',
    level: 3,
    position: { x: 38, y: 68 },
    upgradeCost: { gold: 200, wood: 100, stone: 80 },
    benefits: '+15 Gold/min and unlocks trade route opportunities',
    productionBonus: { resource: 'gold', amount: 15 },
    statsBonus: { stat: 'economicStability', amount: 8 },
  },
  {
    buildingType: 'Temple',
    name: 'Mahastupa of Dhamma',
    level: 3,
    position: { x: 50, y: 28 },
    upgradeCost: { gold: 250, wood: 120, stone: 150 },
    benefits: '+15 Culture/min and +8% Happiness for citizens',
    productionBonus: { resource: 'culture', amount: 15 },
    statsBonus: { stat: 'happiness', amount: 8 },
  },
  {
    buildingType: 'Palace',
    name: 'Pataliputra Imperial Court',
    level: 4,
    position: { x: 52, y: 48 },
    upgradeCost: { gold: 400, wood: 250, stone: 300 },
    benefits: 'Capital administrative seat: +10% to all stats and unlocks policies',
    productionBonus: { resource: 'gold', amount: 10 },
    statsBonus: { stat: 'infrastructure', amount: 12 },
  },
  {
    buildingType: 'University',
    name: 'Nalanda Vihara Scholastic Hall',
    level: 1,
    position: { x: 70, y: 35 },
    upgradeCost: { gold: 300, wood: 150, stone: 180 },
    benefits: 'Unlocks advanced research, +20 Culture/min',
    productionBonus: { resource: 'culture', amount: 20 },
    statsBonus: { stat: 'culturalGrowth', amount: 10 },
  },
  {
    buildingType: 'Barracks',
    name: 'Mauryan Chariot & Elephant Garrison',
    level: 2,
    position: { x: 75, y: 62 },
    upgradeCost: { gold: 220, wood: 120, stone: 100 },
    benefits: '+15% Military Strength and defense against barbarians',
    productionBonus: { resource: 'wood', amount: 5 },
    statsBonus: { stat: 'militaryStrength', amount: 15 },
  },
];

const buildingSchema = new mongoose.Schema(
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
    buildingType: {
      type: String,
      required: true,
      enum: ['Granary', 'Temple', 'Palace', 'Barracks', 'Market', 'Farm', 'University', 'House'],
    },
    name: {
      type: String,
      required: true,
    },
    level: {
      type: Number,
      default: 1,
      min: 1,
    },
    position: {
      x: { type: Number, default: 50 },
      y: { type: Number, default: 50 },
    },
    upgradeCost: {
      gold: { type: Number, default: 100 },
      wood: { type: Number, default: 50 },
      stone: { type: Number, default: 40 },
    },
    benefits: {
      type: String,
      default: '',
    },
    productionBonus: {
      resource: { type: String, default: 'gold' },
      amount: { type: Number, default: 5 },
    },
    statsBonus: {
      stat: { type: String, default: 'infrastructure' },
      amount: { type: Number, default: 5 },
    },
  },
  {
    timestamps: true,
    collection: 'buildings',
  }
);

buildingSchema.index({ userId: 1, civilizationId: 1 });

const Building = mongoose.model('Building', buildingSchema);

export default Building;
