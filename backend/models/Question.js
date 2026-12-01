import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema(
  {
    questionId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    category: {
      type: String,
      required: true,
      index: true,
      trim: true,
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      default: 'Medium',
      index: true,
    },
    questionText: {
      type: String,
      required: true,
      trim: true,
    },
    questionTextHi: {
      type: String,
      required: true,
      trim: true,
    },
    options: {
      type: [String],
      required: true,
      validate: [val => val.length === 4, 'Question must have exactly 4 English options'],
    },
    optionsHi: {
      type: [String],
      required: true,
      validate: [val => val.length === 4, 'Question must have exactly 4 Hindi options'],
    },
    correctOptionIndex: {
      type: Number,
      required: true,
      min: 0,
      max: 3,
    },
    explanation: {
      type: String,
      default: '',
      trim: true,
    },
    explanationHi: {
      type: String,
      default: '',
      trim: true,
    },
    normalizedText: {
      type: String,
      required: true,
      index: true,
    },
    normalizedTextHi: {
      type: String,
      index: true,
    },
    historicalEra: {
      type: String,
      default: 'General Indian History',
    },
    tags: {
      type: [String],
      default: [],
    },
    timesAttempted: {
      type: Number,
      default: 0,
    },
    timesCorrect: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    collection: 'questions',
  }
);

questionSchema.index({ category: 1, difficulty: 1, isActive: 1 });

const Question = mongoose.model('Question', questionSchema);

export default Question;
