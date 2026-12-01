import mongoose from 'mongoose';

export const INITIAL_OBJECTIVES = [
  {
    objectiveKey: 'food-production-800',
    title: 'Imperial Granary Reserve',
    description: 'Increase food production reserves to 800 to safeguard against drought and famine.',
    target: 800,
    currentProgress: 540,
    completed: false,
    claimed: false,
    reward: { gold: 120, culture: 40, xp: 50 },
  },
  {
    objectiveKey: 'build-temple',
    title: 'Divine Sanctum of Wisdom',
    description: 'Upgrade the sacred Temple to level 4 or construct a new shrine to elevate civic happiness.',
    target: 4,
    currentProgress: 3,
    completed: false,
    claimed: false,
    reward: { gold: 150, culture: 80, xp: 75 },
  },
  {
    objectiveKey: 'population-1200',
    title: 'Thriving Metropolitan Citizens',
    description: 'Grow and maintain a prosperous civilization population above 1,200 souls.',
    target: 1200,
    currentProgress: 1250,
    completed: true,
    claimed: false,
    reward: { gold: 100, culture: 50, xp: 50 },
  },
  {
    objectiveKey: 'expand-trade-routes-3',
    title: 'Caravan Guild Expansion',
    description: 'Commission and establish 3 operational trade routes with neighboring empires.',
    target: 3,
    currentProgress: 1,
    completed: false,
    claimed: false,
    reward: { gold: 200, culture: 60, xp: 100 },
  },
];

const objectiveSchema = new mongoose.Schema(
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
    objectiveKey: {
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
    target: {
      type: Number,
      required: true,
    },
    currentProgress: {
      type: Number,
      default: 0,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    claimed: {
      type: Boolean,
      default: false,
    },
    reward: {
      gold: { type: Number, default: 100 },
      culture: { type: Number, default: 50 },
      xp: { type: Number, default: 50 },
    },
  },
  {
    timestamps: true,
    collection: 'civilization_objectives',
  }
);

objectiveSchema.index({ userId: 1, civilizationId: 1, objectiveKey: 1 }, { unique: true });

const Objective = mongoose.model('Objective', objectiveSchema);

export default Objective;
