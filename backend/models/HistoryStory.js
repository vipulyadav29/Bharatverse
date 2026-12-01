import mongoose from 'mongoose';

const timelineEventSchema = new mongoose.Schema(
  {
    year: { type: String, required: true },
    event: { type: String, required: true },
  },
  { _id: false }
);

const personalitySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    role: { type: String, required: true },
    bio: { type: String, default: '' },
  },
  { _id: false }
);

const historyStorySchema = new mongoose.Schema(
  {
    storyId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      default: 'Empire Building',
    },
    readDuration: {
      type: String,
      default: '5 min read',
    },
    coverImage: {
      type: String,
      required: true,
    },
    fullText: {
      type: [String],
      default: [],
    },
    timelineEvents: {
      type: [timelineEventSchema],
      default: [],
    },
    importantPersonalities: {
      type: [personalitySchema],
      default: [],
    },
    order: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
    collection: 'history_stories',
  }
);

historyStorySchema.index({ order: 1 });

const HistoryStory = mongoose.model('HistoryStory', historyStorySchema);

export default HistoryStory;
