import mongoose from 'mongoose';

const questProgressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    quest: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Quest',
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['in-progress', 'completed', 'abandoned'],
      default: 'in-progress',
      index: true,
    },
    currentStage: {
      type: Number,
      default: 1,
      min: 1,
    },
    completedStages: {
      type: [Number],
      default: [],
    },
    answers: [
      {
        stage: { type: Number, required: true },
        userAnswer: { type: String, required: true },
        isCorrect: { type: Boolean, required: true },
        answeredAt: { type: Date, default: Date.now },
      },
    ],
    score: {
      type: Number,
      default: 0,
      min: 0,
    },
    xpEarned: {
      type: Number,
      default: 0,
      min: 0,
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    collection: 'quest_progress',
  }
);

// Compound indexes for fast query and user isolation
questProgressSchema.index({ user: 1, quest: 1 });
questProgressSchema.index({ user: 1, status: 1 });
questProgressSchema.index({ user: 1, completedAt: -1 });

const QuestProgress = mongoose.model('QuestProgress', questProgressSchema);

export default QuestProgress;
