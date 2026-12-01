import mongoose from 'mongoose';

const achievementDefinitionSchema = new mongoose.Schema(
  {
    badgeId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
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
      min: 10,
    },
    requirement: {
      type: String,
      required: true,
    },
    target: {
      type: Number,
      required: true,
      default: 1,
    },
    metricType: {
      type: String,
      enum: [
        'lessons_completed',
        'quizzes_completed',
        'quizzes_passed',
        'quiz_perfect_score',
        'quests_completed',
        'games_played',
        'games_won',
        'monuments_explored',
        'chaturanga_wins',
        'pachisi_wins',
        'buildings_constructed',
        'food_harvested',
        'policies_enacted',
        'streak_days',
        'saved_items_count',
        'total_xp',
      ],
      default: 'total_xp',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
    collection: 'achievement_definitions',
  }
);

achievementDefinitionSchema.index({ category: 1, order: 1 });

const AchievementDefinition = mongoose.model(
  'AchievementDefinition',
  achievementDefinitionSchema
);

export default AchievementDefinition;
