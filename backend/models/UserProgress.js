import mongoose from 'mongoose';

const userProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    completedTopics: {
      type: [String],
      default: [],
    },
    completedStories: {
      type: [String],
      default: [],
    },
    exploredPeriods: {
      type: [String],
      default: [],
    },
    quizAttemptsCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    bestQuizScore: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalScore: {
      type: Number,
      default: 0,
      min: 0,
    },
    learningStreak: {
      type: Number,
      default: 1,
      min: 1,
    },
    lastActiveDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    collection: 'user_progress_records',
  }
);

const UserProgress = mongoose.model('UserProgress', userProgressSchema);

export default UserProgress;
