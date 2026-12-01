import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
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
      default: '',
    },
    category: {
      type: String,
      required: true,
      enum: [
        'Ancient History',
        'Medieval History',
        'Modern India',
        'Art & Culture',
        'Forts & Monuments',
      ],
      default: 'Ancient History',
    },
    thumbnail: {
      type: String,
      required: true,
      default: '/assets/card-learn-history.png',
    },
    totalLessons: {
      type: Number,
      required: true,
      default: 10,
    },
    difficulty: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Intermediate',
    },
    isRecommended: {
      type: Boolean,
      default: false,
    },
    recommendedForInterests: {
      type: [String],
      default: [],
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    collection: 'courses',
  }
);

courseSchema.index({ category: 1, order: 1 });

const Course = mongoose.model('Course', courseSchema);

export default Course;
