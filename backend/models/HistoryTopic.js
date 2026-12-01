import mongoose from 'mongoose';

const historyTopicSchema = new mongoose.Schema(
  {
    topicId: {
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
    category: {
      type: String,
      default: 'General',
    },
    readTime: {
      type: String,
      default: '5 min read',
    },
    keyPoints: {
      type: [String],
      default: [],
    },
    order: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
    collection: 'history_topics',
  }
);

historyTopicSchema.index({ order: 1 });

const HistoryTopic = mongoose.model('HistoryTopic', historyTopicSchema);

export default HistoryTopic;
