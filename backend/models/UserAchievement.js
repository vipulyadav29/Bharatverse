import mongoose from 'mongoose';

const userAchievementSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    achievementId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AchievementDefinition',
      required: true,
    },
    badgeId: {
      type: String,
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: '',
    },
    category: {
      type: String,
      required: true,
      enum: [
        'Learning',
        'Quizzes',
        'Quests',
        'Games',
        'Exploration',
        'XP Milestones',
        'Civilization',
        'Special',
      ],
      index: true,
    },
    requirement: {
      type: String,
      default: '',
    },
    icon: {
      type: String,
      default: 'Trophy',
    },
    color: {
      type: String,
      default: '#F5B942',
    },
    points: {
      type: Number,
      default: 50,
    },
    pointsEarned: {
      type: Number,
      default: 0,
    },
    isUnlocked: {
      type: Boolean,
      default: false,
      index: true,
    },
    xpAwarded: {
      type: Boolean,
      default: false,
    },
    progress: {
      type: Number,
      default: 0,
      min: 0,
    },
    target: {
      type: Number,
      default: 1,
      min: 1,
    },
    unlockedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    collection: 'user_achievements',
  }
);

userAchievementSchema.index({ userId: 1, badgeId: 1 }, { unique: true });
userAchievementSchema.index({ userId: 1, isUnlocked: 1, unlockedAt: -1 });

const UserAchievement = mongoose.model('UserAchievement', userAchievementSchema);

export default UserAchievement;
