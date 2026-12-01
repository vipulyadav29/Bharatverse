import mongoose from 'mongoose';

const DEFAULT_BADGES = [
  {
    badgeId: 'history-beginner',
    title: 'History Beginner',
    description: 'Complete your first history topics.',
    category: 'History',
    icon: 'BookOpen',
    color: '#F97316', // Orange
  },
  {
    badgeId: 'timeline-explorer',
    title: 'Timeline Explorer',
    description: 'Explore 3 or more historical periods.',
    category: 'History',
    icon: 'Compass',
    color: '#3B82F6', // Blue
  },
  {
    badgeId: 'quiz-master',
    title: 'Quiz Master',
    description: 'Score 100 points in history quizzes.',
    category: 'Quizzes',
    icon: 'Trophy',
    color: '#EAB308', // Gold
  },
  {
    badgeId: 'culture-seeker',
    title: 'Culture Seeker',
    description: 'Explore Indian art, cultural traditions and architecture.',
    category: 'Culture',
    icon: 'Landmark',
    color: '#A855F7', // Purple
  },
  {
    badgeId: 'history-explorer',
    title: 'History Explorer',
    description: 'Complete your first historical timeline exploration.',
    category: 'History',
    icon: 'BookOpen',
    color: '#F97316', // Orange
  },
  {
    badgeId: 'game-challenger',
    title: 'Game Challenger',
    description: 'Play traditional Indian strategy games like Chaturanga.',
    category: 'Games',
    icon: 'Gamepad2',
    color: '#3B82F6', // Blue
  },
  {
    badgeId: 'quest-champion',
    title: 'Quest Champion',
    description: 'Solve historical quests and overcome interactive dilemmas.',
    category: 'Quests',
    icon: 'Shield',
    color: '#10B981', // Emerald
  },
  {
    badgeId: 'heritage-scholar',
    title: 'Heritage Scholar',
    description: 'Explore 5 architectural monuments and cultural sites.',
    category: 'Exploration',
    icon: 'Crown',
    color: '#EC4899', // Pink
  },
  {
    badgeId: 'first-quest',
    title: 'First Quest',
    description: 'Complete your first historical quest on BharatQuest.',
    category: 'Quests',
    icon: 'Shield',
    color: '#FFBD35', // Gold
  },
  {
    badgeId: 'history-explorer-quest',
    title: 'Quest History Explorer',
    description: 'Complete 5 historical quests across Indian eras.',
    category: 'Quests',
    icon: 'BookOpen',
    color: '#F97316', // Orange
  },
  {
    badgeId: 'puzzle-master',
    title: 'Puzzle Master',
    description: 'Decode 5 ancient puzzle challenges and riddles.',
    category: 'Quests',
    icon: 'Compass',
    color: '#A855F7', // Purple
  },
  {
    badgeId: 'adventure-seeker',
    title: 'Adventure Seeker',
    description: 'Complete 5 thrilling adventure and escape missions.',
    category: 'Quests',
    icon: 'Award',
    color: '#3B82F6', // Blue
  },
  {
    badgeId: 'bharat-legend',
    title: 'Bharat Legend',
    description: 'Complete 50 quests and master the heritage of Bharat.',
    category: 'Quests',
    icon: 'Crown',
    color: '#EAB308', // Gold
  },
];

const achievementSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    badgeId: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    icon: {
      type: String,
      default: 'Award',
    },
    color: {
      type: String,
      default: '#F5B942',
    },
    unlocked: {
      type: Boolean,
      default: false,
    },
    unlockedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    collection: 'achievements',
  }
);

// Compound unique index so each user has at most one record per badge
achievementSchema.index({ userId: 1, badgeId: 1 }, { unique: true });

const Achievement = mongoose.model('Achievement', achievementSchema);

export default Achievement;
export { DEFAULT_BADGES };
