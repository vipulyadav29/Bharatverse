import mongoose from 'mongoose';

const quizAttemptSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    quizId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Quiz',
      required: false,
      index: true,
    },
    quizSlug: {
      type: String,
      default: 'history-quick-quiz',
    },
    quizTitle: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      default: 'Mixed History',
      index: true,
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard', 'Mixed'],
      default: 'Medium',
    },
    mode: {
      type: String,
      default: 'Quick Quiz',
    },
    topic: {
      type: String,
      default: 'Indian History',
    },
    questionIds: {
      type: [String],
      default: [],
    },
    answers: [
      {
        questionId: String,
        questionText: String,
        selectedOptionIndex: Number,
        correctOptionIndex: Number,
        isCorrect: Boolean,
        explanation: String,
      },
    ],
    score: {
      type: Number,
      required: true,
      min: 0,
    },
    xpEarned: {
      type: Number,
      default: 0,
    },
    totalQuestions: {
      type: Number,
      required: true,
      default: 5,
    },
    correctAnswers: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    incorrectAnswers: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    unansweredCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    percentage: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    passed: {
      type: Boolean,
      default: true,
    },
    attemptedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    collection: 'quiz_attempts',
  }
);

quizAttemptSchema.index({ userId: 1, attemptedAt: -1 });

const QuizAttempt = mongoose.model('QuizAttempt', quizAttemptSchema);

export default QuizAttempt;
