import mongoose from 'mongoose';

const monumentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    state: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    region: {
      type: String,
      enum: ['North', 'South', 'East', 'West', 'Central', 'North-East'],
      default: 'North',
    },
    description: {
      type: String,
      required: true,
    },
    historicalPeriod: {
      type: String,
      enum: ['Ancient India', 'Medieval India', 'Mughal Era', 'Colonial Era', 'Modern India'],
      default: 'Medieval India',
    },
    category: {
      type: String,
      enum: ['Forts', 'Temples', 'Palaces', 'Tombs', 'Caves', 'UNESCO Sites'],
      default: 'UNESCO Sites',
    },
    images: {
      type: [String],
      default: [],
    },
    coordinates: {
      lat: {
        type: Number,
        required: true,
      },
      lng: {
        type: Number,
        required: true,
      },
    },
    architecture: {
      type: String,
      default: '',
    },
    constructionDetails: {
      type: String,
      default: '',
    },
    culturalSignificance: {
      type: String,
      default: '',
    },
    interestingFacts: {
      type: [String],
      default: [],
    },
    unescoStatus: {
      type: Boolean,
      default: false,
    },
    rating: {
      type: Number,
      default: 4.8,
      min: 0,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
    popularityCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    collection: 'monuments',
  }
);

monumentSchema.index({ name: 'text', description: 'text', city: 'text', state: 'text' });
monumentSchema.index({ category: 1, state: 1, historicalPeriod: 1 });
monumentSchema.index({ popularityCount: -1 });

const Monument = mongoose.model('Monument', monumentSchema);

export default Monument;
