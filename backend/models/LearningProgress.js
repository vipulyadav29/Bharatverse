import mongoose from 'mongoose';

const learningProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    totalXP: {
      type: Number,
      default: 0,
      min: 0,
    },
    learningProgressPercentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    questsCompleted: {
      type: Number,
      default: 0,
      min: 0,
    },
    activeModules: [
      {
        moduleId: { type: String, required: true },
        title: { type: String, required: true },
        category: { type: String, required: true },
        progressPercent: { type: Number, default: 0, min: 0, max: 100 },
        lastAccessedAt: { type: Date, default: Date.now },
        totalLessons: { type: Number, default: 10 },
        completedLessons: { type: Number, default: 0 },
      },
    ],
  },
  {
    timestamps: true,
    collection: 'learning_progress',
  }
);

const LearningProgress = mongoose.model('LearningProgress', learningProgressSchema);

export default LearningProgress;
