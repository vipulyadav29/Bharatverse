import mongoose from 'mongoose';

export const CIVILIZATION_PRESETS = {
  'Maurya Empire': {
    name: 'Maurya Empire',
    currentYear: '268 BCE (Ashoka the Great)',
    yearNumeric: -268,
    epoch: 'Iron Age Antiquity',
    defaultPolicies: ['Dharmic Welfare', 'Imperial Roadways'],
    initialResources: {
      food: 540,
      wood: 320,
      stone: 280,
      gold: 150,
      people: 1250,
      culture: 120,
    },
    initialProduction: {
      food: 20,
      wood: 15,
      stone: 12,
      gold: 5,
      people: 30,
      culture: 8,
    },
    initialStats: {
      infrastructure: 70,
      militaryStrength: 55,
      culturalGrowth: 60,
      economicStability: 75,
      happiness: 80,
    },
  },
  'Gupta Empire': {
    name: 'Gupta Empire',
    currentYear: '320 CE (Classical Golden Age)',
    yearNumeric: 320,
    epoch: 'Classical Golden Age',
    defaultPolicies: ['Scholastic Patronage', 'Guild Commerce'],
    initialResources: {
      food: 500,
      wood: 300,
      stone: 310,
      gold: 220,
      people: 1300,
      culture: 180,
    },
    initialProduction: {
      food: 18,
      wood: 14,
      stone: 15,
      gold: 8,
      people: 28,
      culture: 12,
    },
    initialStats: {
      infrastructure: 75,
      militaryStrength: 50,
      culturalGrowth: 80,
      economicStability: 80,
      happiness: 85,
    },
  },
  'Indus Valley': {
    name: 'Indus Valley',
    currentYear: '2500 BCE (Bronze Age Urbanism)',
    yearNumeric: -2500,
    epoch: 'Bronze Age Civilization',
    defaultPolicies: ['Hydraulic Planning', 'Maritime Barter'],
    initialResources: {
      food: 600,
      wood: 280,
      stone: 260,
      gold: 110,
      people: 1400,
      culture: 110,
    },
    initialProduction: {
      food: 24,
      wood: 12,
      stone: 10,
      gold: 4,
      people: 35,
      culture: 6,
    },
    initialStats: {
      infrastructure: 85,
      militaryStrength: 35,
      culturalGrowth: 55,
      economicStability: 85,
      happiness: 82,
    },
  },
  'Chola Empire': {
    name: 'Chola Empire',
    currentYear: '1010 CE (Naval Supremacy)',
    yearNumeric: 1010,
    epoch: 'Medieval Maritime Age',
    defaultPolicies: ['Maritime Expansion', 'Temple Architecture'],
    initialResources: {
      food: 520,
      wood: 360,
      stone: 350,
      gold: 200,
      people: 1200,
      culture: 160,
    },
    initialProduction: {
      food: 19,
      wood: 18,
      stone: 16,
      gold: 7,
      people: 26,
      culture: 10,
    },
    initialStats: {
      infrastructure: 78,
      militaryStrength: 75,
      culturalGrowth: 72,
      economicStability: 70,
      happiness: 78,
    },
  },
  'Vedic Civilization': {
    name: 'Vedic Civilization',
    currentYear: '1500 BCE (Vedic Period)',
    yearNumeric: -1500,
    epoch: 'Sarasvati-Vedic Dawn',
    defaultPolicies: ['Sacred Ecology', 'Assembly Governance'],
    initialResources: {
      food: 580,
      wood: 340,
      stone: 220,
      gold: 90,
      people: 1100,
      culture: 200,
    },
    initialProduction: {
      food: 22,
      wood: 16,
      stone: 8,
      gold: 3,
      people: 25,
      culture: 14,
    },
    initialStats: {
      infrastructure: 60,
      militaryStrength: 45,
      culturalGrowth: 85,
      economicStability: 65,
      happiness: 88,
    },
  },
};

const civilizationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    civilizationName: {
      type: String,
      required: true,
      enum: ['Maurya Empire', 'Gupta Empire', 'Indus Valley', 'Chola Empire', 'Vedic Civilization'],
      default: 'Maurya Empire',
    },
    currentYear: {
      type: String,
      default: '268 BCE (Ashoka the Great)',
    },
    yearNumeric: {
      type: Number,
      default: -268,
    },
    epoch: {
      type: String,
      default: 'Iron Age Antiquity',
    },
    resources: {
      food: { type: Number, default: 540, min: 0 },
      wood: { type: Number, default: 320, min: 0 },
      stone: { type: Number, default: 280, min: 0 },
      gold: { type: Number, default: 150, min: 0 },
      people: { type: Number, default: 1250, min: 0 },
      culture: { type: Number, default: 120, min: 0 },
    },
    resourceProduction: {
      food: { type: Number, default: 20 },
      wood: { type: Number, default: 15 },
      stone: { type: Number, default: 12 },
      gold: { type: Number, default: 5 },
      people: { type: Number, default: 30 },
      culture: { type: Number, default: 8 },
    },
    statistics: {
      infrastructure: { type: Number, default: 70, min: 0, max: 100 },
      militaryStrength: { type: Number, default: 55, min: 0, max: 100 },
      culturalGrowth: { type: Number, default: 60, min: 0, max: 100 },
      economicStability: { type: Number, default: 75, min: 0, max: 100 },
      happiness: { type: Number, default: 80, min: 0, max: 100 },
    },
    selectedPolicies: {
      type: [String],
      default: ['Dharmic Welfare'],
    },
    tradeRoutesCount: {
      type: Number,
      default: 1,
      min: 0,
    },
    lastResourceUpdate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    collection: 'civilizations',
  }
);

// Compound index so each user has one record per civilization name
civilizationSchema.index({ userId: 1, civilizationName: 1 }, { unique: true });

const Civilization = mongoose.model('Civilization', civilizationSchema);

export default Civilization;
