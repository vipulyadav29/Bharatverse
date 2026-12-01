import mongoose from 'mongoose';

const historicalPeriodSchema = new mongoose.Schema(
  {
    periodId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    order: {
      type: Number,
      required: true,
      default: 1,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    dateRange: {
      type: String,
      required: true,
      trim: true,
    },
    shortDescription: {
      type: String,
      required: true,
    },
    fullDescription: {
      type: String,
      default: '',
    },
    image: {
      type: String,
      required: true,
    },
    capital: {
      type: String,
      default: '',
    },
    majorRulers: {
      type: [String],
      default: [],
    },
    keyHighlights: {
      type: [String],
      default: [],
    },
    significance: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      default: 'Ancient',
    },
    slug: {
      type: String,
      trim: true,
      lowercase: true,
      index: true,
    },
    heroImage: {
      type: String,
      default: '',
    },
    overview: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    geography: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    politicalSystem: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    societyCulture: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    artArchitecture: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    scienceTechnology: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    timelineEvents: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    personalitiesAndArtifacts: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    interestingFacts: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    gallery: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    quiz: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    references: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
  },
  {
    timestamps: true,
    collection: 'historical_periods',
  }
);

historicalPeriodSchema.index({ order: 1 });

const HistoricalPeriod = mongoose.model('HistoricalPeriod', historicalPeriodSchema);

export default HistoricalPeriod;
