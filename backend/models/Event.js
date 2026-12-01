import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    day: {
      type: String,
      required: true,
    },
    month: {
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
      required: true,
    },
    actionType: {
      type: String,
      enum: ['join', 'register', 'remind'],
      default: 'join',
    },
    actionLabel: {
      type: String,
      default: 'Join Live →',
    },
    link: {
      type: String,
      default: '/events',
    },
    eventDate: {
      type: Date,
      default: Date.now,
    },
    registeredUsers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    collection: 'events',
  }
);

eventSchema.index({ eventDate: 1, order: 1 });

const Event = mongoose.model('Event', eventSchema);

export default Event;
