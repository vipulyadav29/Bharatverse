import mongoose from 'mongoose';

const savedItemSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    itemType: {
      type: String,
      enum: ['story', 'monument', 'quest', 'topic', 'game', 'period', 'historical-period', 'other'],
      required: true,
    },
    itemId: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    image: {
      type: String,
      default: '/assets/card-learn-history-clean.png',
    },
    link: {
      type: String,
      default: '/dashboard',
    },
    category: {
      type: String,
      default: 'General Heritage',
    },
  },
  {
    timestamps: true,
    collection: 'saved_items',
  }
);

savedItemSchema.index({ userId: 1, itemType: 1, itemId: 1 }, { unique: true });

const SavedItem = mongoose.model('SavedItem', savedItemSchema);

export default SavedItem;
