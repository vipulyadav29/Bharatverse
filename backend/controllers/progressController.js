import UserProgress from '../models/UserProgress.js';
import Achievement, { DEFAULT_BADGES } from '../models/Achievement.js';
import LearningProgress from '../models/LearningProgress.js';
import Activity from '../models/Activity.js';
import HistoryTopic from '../models/HistoryTopic.js';

// Helper to ensure user achievements are initialized with DEFAULT_BADGES
const syncUserAchievements = async (userId) => {
  const existing = await Achievement.find({ userId });
  const existingMap = new Map(existing.map((a) => [a.badgeId, a]));

  const missingBadges = [];
  for (const b of DEFAULT_BADGES) {
    if (!existingMap.has(b.badgeId)) {
      missingBadges.push({
        userId,
        badgeId: b.badgeId,
        title: b.title,
        description: b.description,
        category: b.category,
        icon: b.icon,
        color: b.color,
        unlocked: false,
      });
    }
  }

  if (missingBadges.length > 0) {
    await Achievement.insertMany(missingBadges, { ordered: false }).catch(() => {});
  }

  return await Achievement.find({ userId }).sort({ unlocked: -1, createdAt: 1 });
};

// GET /api/progress/me
export const getMyProgress = async (req, res) => {
  try {
    const userId = req.user._id;

    // Get or initialize UserProgress
    let progress = await UserProgress.findOne({ userId });
    if (!progress) {
      progress = await UserProgress.create({
        userId,
        completedTopics: ['ancient-civilizations'], // default starter progress
        exploredPeriods: ['indus-valley', 'maurya-empire'],
        learningStreak: 3,
      });
    }

    // Get total topics count
    const totalTopicsCount = 10; // standardized out of 10 curriculum units
    const completedCount = progress.completedTopics ? progress.completedTopics.length : 0;
    const completionPercentage = Math.min(100, Math.round((completedCount / totalTopicsCount) * 100));

    // Get synced achievements
    const achievements = await syncUserAchievements(userId);

    return res.status(200).json({
      success: true,
      data: {
        historyTopicsCompleted: completedCount,
        totalTopics: totalTopicsCount,
        completionPercentage,
        completedTopics: progress.completedTopics || [],
        completedStories: progress.completedStories || [],
        exploredPeriods: progress.exploredPeriods || [],
        learningStreak: progress.learningStreak || 3,
        quizPerformance: {
          attempts: progress.quizAttemptsCount || 0,
          bestScore: progress.bestQuizScore || 0,
          totalScore: progress.totalScore || 0,
        },
        achievements,
      },
    });
  } catch (error) {
    console.error('[ProgressController - getMyProgress Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch user progress',
    });
  }
};

// POST /api/progress/complete-topic
export const completeTopic = async (req, res) => {
  try {
    const userId = req.user._id;
    const { topicId } = req.body;

    if (!topicId) {
      return res.status(400).json({
        success: false,
        message: 'Topic ID is required',
      });
    }

    let progress = await UserProgress.findOne({ userId });
    if (!progress) {
      progress = await UserProgress.create({ userId });
    }

    const alreadyCompleted = progress.completedTopics.includes(topicId);
    if (!alreadyCompleted) {
      progress.completedTopics.push(topicId);
      progress.lastActiveDate = new Date();
      await progress.save();

      // Award 50 XP
      await LearningProgress.findOneAndUpdate(
        { userId },
        { $inc: { totalXP: 50, questsCompleted: 1 } },
        { upsert: true }
      );

      // Log activity
      const topicDoc = await HistoryTopic.findOne({ topicId });
      const topicName = topicDoc ? topicDoc.title : topicId;
      try {
        await Activity.create({
          userId,
          type: 'Topic Completed',
          title: `Completed ${topicName}`,
          detail: 'Mastered historical overview and key milestones.',
          category: 'History',
        });
      } catch (_err) {}
    }

    // Check achievement unlocking conditions
    const newlyUnlocked = [];

    // Condition 1: History Beginner (completed at least 1 or 5 topics)
    if (progress.completedTopics.length >= 1) {
      let badge = await Achievement.findOne({ userId, badgeId: 'history-beginner' });
      if (badge && !badge.unlocked) {
        badge.unlocked = true;
        badge.unlockedAt = new Date();
        await badge.save();
        newlyUnlocked.push(badge);
      }
    }

    // Condition 2: Culture Seeker (completed art-architecture or culture-society)
    if (
      progress.completedTopics.includes('art-architecture') ||
      progress.completedTopics.includes('culture-society')
    ) {
      let badge = await Achievement.findOne({ userId, badgeId: 'culture-seeker' });
      if (badge && !badge.unlocked) {
        badge.unlocked = true;
        badge.unlockedAt = new Date();
        await badge.save();
        newlyUnlocked.push(badge);
      }
    }

    const totalTopicsCount = 10;
    const completedCount = progress.completedTopics.length;
    const completionPercentage = Math.min(100, Math.round((completedCount / totalTopicsCount) * 100));

    return res.status(200).json({
      success: true,
      message: 'Topic completed successfully',
      data: {
        completedTopics: progress.completedTopics,
        historyTopicsCompleted: completedCount,
        totalTopics: totalTopicsCount,
        completionPercentage,
        newlyUnlocked,
      },
    });
  } catch (error) {
    console.error('[ProgressController - completeTopic Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to record topic completion',
    });
  }
};

// POST /api/progress/complete-story
export const completeStory = async (req, res) => {
  try {
    const userId = req.user._id;
    const { storyId } = req.body;

    if (!storyId) {
      return res.status(400).json({
        success: false,
        message: 'Story ID is required',
      });
    }

    let progress = await UserProgress.findOne({ userId });
    if (!progress) {
      progress = await UserProgress.create({ userId });
    }

    const alreadyCompleted = progress.completedStories.includes(storyId);
    if (!alreadyCompleted) {
      progress.completedStories.push(storyId);
      progress.lastActiveDate = new Date();
      await progress.save();

      // Award 40 XP
      await LearningProgress.findOneAndUpdate(
        { userId },
        { $inc: { totalXP: 40 } },
        { upsert: true }
      );

      try {
        await Activity.create({
          userId,
          type: 'Story Read',
          title: `Completed reading ${storyId}`,
          detail: 'Immersed in historical narrative and timeline.',
          category: 'Stories',
        });
      } catch (_err) {}
    }

    return res.status(200).json({
      success: true,
      message: 'Story marked as completed',
      data: {
        completedStories: progress.completedStories,
      },
    });
  } catch (error) {
    console.error('[ProgressController - completeStory Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to record story completion',
    });
  }
};

// POST /api/progress/explore-period
export const explorePeriod = async (req, res) => {
  try {
    const userId = req.user._id;
    const { periodId } = req.body;

    if (!periodId) {
      return res.status(400).json({
        success: false,
        message: 'Period ID is required',
      });
    }

    let progress = await UserProgress.findOne({ userId });
    if (!progress) {
      progress = await UserProgress.create({ userId });
    }

    const alreadyExplored = progress.exploredPeriods.includes(periodId);
    if (!alreadyExplored) {
      progress.exploredPeriods.push(periodId);
      progress.lastActiveDate = new Date();
      await progress.save();

      // Award 25 XP
      await LearningProgress.findOneAndUpdate(
        { userId },
        { $inc: { totalXP: 25 } },
        { upsert: true }
      );
    }

    const newlyUnlocked = [];
    // Condition: Timeline Explorer (explore >= 3 historical periods)
    if (progress.exploredPeriods.length >= 3) {
      let badge = await Achievement.findOne({ userId, badgeId: 'timeline-explorer' });
      if (badge && !badge.unlocked) {
        badge.unlocked = true;
        badge.unlockedAt = new Date();
        await badge.save();
        newlyUnlocked.push(badge);
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Period explored',
      data: {
        exploredPeriods: progress.exploredPeriods,
        newlyUnlocked,
      },
    });
  } catch (error) {
    console.error('[ProgressController - explorePeriod Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to record timeline exploration',
    });
  }
};

// GET /api/progress/achievements
export const getMyAchievements = async (req, res) => {
  try {
    const userId = req.user._id;
    const achievements = await syncUserAchievements(userId);

    return res.status(200).json({
      success: true,
      data: achievements,
    });
  } catch (error) {
    console.error('[ProgressController - getMyAchievements Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch user achievements',
    });
  }
};
