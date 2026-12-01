import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required for notification'],
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Notification title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Notification description is required'],
      trim: true,
    },
    type: {
      type: String,
      enum: ['system', 'achievement', 'quest', 'quiz', 'event', 'general'],
      default: 'general',
    },
    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },
    link: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
    collection: 'notifications',
  }
);

const Notification = mongoose.model('Notification', notificationSchema);

export default Notification;
