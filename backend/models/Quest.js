import mongoose from 'mongoose';

const challengeSchema = new mongoose.Schema(
  {
    stage: {
      type: Number,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['mcq', 'puzzle', 'clue', 'mission'],
      default: 'mcq',
    },
    prompt: {
      type: String,
      required: true,
    },
    clues: {
      type: [String],
      default: [],
    },
    options: {
      type: [String],
      default: [],
    },
    correctAnswer: {
      type: String,
      required: true,
      select: false, // Hidden by default from queries!
    },
    explanation: {
      type: String,
      default: '',
    },
    hint: {
      type: String,
      default: '',
    },
    xpReward: {
      type: Number,
      default: 25,
    },
  },
  { _id: false }
);

const questSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Quest title is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Quest slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Quest description is required'],
    },
    category: {
      type: String,
      required: [true, 'Quest category is required'],
      enum: ['Historical', 'Puzzle', 'Adventure', 'AI Generated', 'Multiplayer'],
      index: true,
    },
    historicalEra: {
      type: String,
      required: [true, 'Historical era is required'],
      enum: [
        'Ancient India',
        'Medieval India',
        'Modern India',
        'Cultural Heritage',
        'Mythology',
        'AI Generated',
      ],
      index: true,
    },
    questType: {
      type: String,
      enum: ['solo', 'puzzle', 'mission', 'multiplayer', 'ai'],
      default: 'solo',
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Intermediate', 'Advanced'],
      default: 'Intermediate',
      index: true,
    },
    duration: {
      type: String,
      default: '20-30 mins',
    },
    estimatedDuration: {
      type: String,
      required: true,
      default: '20-30 mins',
    },
    image: {
      type: String,
      required: true,
    },
    historicalPeriod: {
      type: String,
      default: 'Ancient India',
    },
    historicalBackground: {
      type: String,
      default: '',
    },
    objectives: {
      type: [String],
      default: [],
    },
    challenges: {
      type: [challengeSchema],
      default: [],
    },
    hints: {
      type: [String],
      default: [],
    },
    xpReward: {
      type: Number,
      default: 100,
      min: 0,
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    isRecommended: {
      type: Boolean,
      default: false,
      index: true,
    },
    isPublished: {
      type: Boolean,
      default: true,
      index: true,
    },
    popularity: {
      type: Number,
      default: 0,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    collection: 'quests',
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

questSchema.virtual('stages').get(function () {
  return this.challenges;
});

questSchema.index({ category: 1, difficulty: 1 });
questSchema.index({ title: 'text', description: 'text', historicalPeriod: 'text' });

const Quest = mongoose.model('Quest', questSchema);

export default Quest;
