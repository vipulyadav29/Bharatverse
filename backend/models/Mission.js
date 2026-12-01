import mongoose from 'mongoose';

const missionSchema = new mongoose.Schema(
  {
    slug: {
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
    thumbnail: {
      type: String,
      default: '/assets/art-warrior.png',
    },
    rewardXP: {
      type: Number,
      default: 250,
    },
    badgeReward: {
      type: String,
      default: 'Quest Champion',
    },
    category: {
      type: String,
      default: 'BharatQuest',
    },
    active: {
      type: Boolean,
      default: true,
    },
    completedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
  },
  {
    timestamps: true,
    collection: 'missions',
  }
);

const Mission = mongoose.model('Mission', missionSchema);

export default Mission;
