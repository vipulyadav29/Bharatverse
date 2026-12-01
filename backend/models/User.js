import mongoose from 'mongoose';

const permittedInterests = [
  'Indian History',
  'Indian Culture',
  'Ancient Civilizations',
  'Indian Monuments',
  'Traditional Games',
  'Historical Exploration',
  'Civilization Building'
];

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [3, 'Full name must be at least 3 characters'],
      maxlength: [60, 'Full name cannot exceed 60 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email address'],
    },
    password: {
      type: String,
      required: [
        function () {
          return !this.googleId && !this.githubId;
        },
        'Password is required for local accounts',
      ],
      validate: {
        validator: function (v) {
          if (!v && (this.googleId || this.githubId)) return true;
          return v && v.length >= 60;
        },
        message: 'Password must be securely hashed',
      },
    },
    googleId: {
      type: String,
      sparse: true,
      index: true,
    },
    githubId: {
      type: String,
      sparse: true,
      index: true,
    },
    authProvider: {
      type: String,
      enum: ['local', 'google', 'github'],
      default: 'local',
    },
    dateOfBirth: {
      type: Date,
      required: [
        function () {
          return !this.googleId && !this.githubId;
        },
        'Date of birth is required',
      ],
      default: function () {
        return this.googleId || this.githubId ? new Date('2000-01-01') : undefined;
      },
    },
    interest: {
      type: String,
      default: 'Indian History',
      enum: {
        values: permittedInterests,
        message: '{VALUE} is not a recognized heritage interest',
      },
    },
    role: {
      type: String,
      enum: ['student', 'admin'],
      default: 'student',
    },
    acceptedTerms: {
      type: Boolean,
      required: [true, 'You must accept the Terms & Conditions'],
      validate: {
        validator: (v) => v === true,
        message: 'You must accept the Terms & Conditions and Privacy Policy',
      },
    },
    profileImage: {
      type: String,
      default: '',
    },
    profilePhotoPublicId: {
      type: String,
      default: '',
    },
    learningStreak: {
      type: Number,
      default: 0,
    },
    lastActiveDate: {
      type: Date,
      default: Date.now,
    },
    termsAcceptedAt: {
      type: Date,
      default: Date.now,
    },
    xp: {
      type: Number,
      default: 0,
      min: 0,
    },
    username: {
      type: String,
      trim: true,
      default: '',
    },
    bio: {
      type: String,
      default: 'Exploring the glorious heritage of Bharat.',
      maxlength: [300, 'Bio cannot exceed 300 characters'],
    },
    location: {
      type: String,
      default: 'India',
      trim: true,
    },
    interests: {
      type: [String],
      default: ['Indian History'],
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    preferredLanguage: {
      type: String,
      enum: ['en', 'hi'],
      default: 'en',
    },
    themePreference: {
      type: String,
      enum: ['dark', 'light', 'system'],
      default: 'dark',
    },
    notificationPreferences: {
      learning: { type: Boolean, default: true },
      quizUpdates: { type: Boolean, default: true },
      quests: { type: Boolean, default: true },
      games: { type: Boolean, default: true },
      achievements: { type: Boolean, default: true },
      email: { type: Boolean, default: false },
      browserNotifications: { type: Boolean, default: false },
    },
    privacySettings: {
      profileVisibility: {
        type: String,
        enum: ['public', 'private', 'friends'],
        default: 'public',
      },
      showActivity: { type: Boolean, default: true },
      showStats: { type: Boolean, default: true },
    },
    sessionVersion: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
    collection: 'users',
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual alias for profilePhoto -> profileImage
userSchema.virtual('profilePhoto')
  .get(function () {
    return this.profileImage;
  })
  .set(function (val) {
    this.profileImage = val;
  });

userSchema.index({ xp: -1 });

const User = mongoose.model('User', userSchema);

export default User;
export { permittedInterests };
