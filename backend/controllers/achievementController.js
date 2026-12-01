import AchievementDefinition from '../models/AchievementDefinition.js';
import UserAchievement from '../models/UserAchievement.js';
import Achievement from '../models/Achievement.js';
import User from '../models/User.js';
import UserProgress from '../models/UserProgress.js';
import LearningProgress from '../models/LearningProgress.js';
import LessonProgress from '../models/LessonProgress.js';
import QuizAttempt from '../models/QuizAttempt.js';
import UserExploration from '../models/UserExploration.js';
import QuestProgress from '../models/QuestProgress.js';
import GameStats from '../models/GameStats.js';
import Activity from '../models/Activity.js';

// Deduplication map to prevent race conditions when multiple parallel calls hit syncUserAchievements
const activeSyncs = new Map();

/**
 * Authoritative Achievement Synchronization & Evaluator:
 * Calculates real authenticated user progress from across BharatVerse database records,
 * unlocks eligible badges, awards XP once, and updates persisted UserAchievement documents.
 */
export const syncUserAchievements = async (userId) => {
  const syncKey = String(userId);
  if (activeSyncs.has(syncKey)) {
    return activeSyncs.get(syncKey);
  }

  const syncPromise = (async () => {
    // 1. Fetch active achievement definitions sorted by order
    const definitions = await AchievementDefinition.find({ isActive: true }).sort({ order: 1 });
    if (!definitions.length) return { userAchievements: [], newlyUnlocked: [] };

    // 2. Query real user records from all collections in parallel
    const [
      userDoc,
      userProgressDoc,
      learningProgressDoc,
      lessonsCount,
      quizAttempts,
      explorationDoc,
      questsCount,
      gameStatsDoc,
      legacyUnlockedBadges,
    ] = await Promise.all([
      User.findById(userId),
      UserProgress.findOne({ userId }),
      LearningProgress.findOne({ userId }),
      LessonProgress.countDocuments({ userId, completed: true }),
      QuizAttempt.find({ userId }),
      UserExploration.findOne({ userId }),
      QuestProgress.countDocuments({
        $and: [
          { $or: [{ user: userId }, { userId }] },
          { $or: [{ status: 'completed' }, { completed: true }] },
        ],
      }),
      GameStats.findOne({ userId }),
      Achievement.find({ userId, unlocked: true }),
    ]);

    // 3. Compute real metric values
    const totalLessonsFromModules = (learningProgressDoc?.activeModules || []).reduce(
      (sum, m) => sum + (m.completedLessons || 0),
      0
    );
    const totalLessons = Math.max(
      lessonsCount,
      userProgressDoc?.completedTopics?.length || 0,
      totalLessonsFromModules
    );

    const totalQuizzes = Math.max(
      quizAttempts.length,
      userProgressDoc?.quizAttemptsCount || 0
    );

    const perfectQuizzesCount = quizAttempts.filter(
      (q) => q.percentage === 100 || (q.totalQuestions > 0 && q.correctAnswers === q.totalQuestions)
    ).length;

    const quizzesPassedCount = quizAttempts.filter(
      (q) => q.passed || q.percentage >= 60
    ).length;

    const totalQuests = Math.max(
      questsCount,
      learningProgressDoc?.questsCompleted || 0
    );

    const gamesPlayed = gameStatsDoc?.totalGames || 0;
    const gamesWon = Math.max(
      gameStatsDoc?.gamesWon || 0,
      (gameStatsDoc?.chaturangaWins || 0) +
        (gameStatsDoc?.pachisiWins || 0) +
        (gameStatsDoc?.mokshaPatamWins || 0)
    );

    const totalMonuments = Math.max(
      explorationDoc?.visitedMonuments?.length || 0,
      explorationDoc?.regionsExplored?.length || 0,
      userProgressDoc?.exploredPeriods?.length || 0
    );

    const totalXP = Math.max(
      userDoc?.xp || 0,
      learningProgressDoc?.totalXP || 0,
      userProgressDoc?.totalScore || 0
    );

    const streakDays = Math.max(
      userDoc?.learningStreak || 0,
      userProgressDoc?.learningStreak || 0,
      1
    );

    // Legacy unlocked badge IDs for backward compatibility
    const legacySet = new Set((legacyUnlockedBadges || []).map((a) => a.badgeId));

    const metrics = {
      lessons_completed: totalLessons,
      quizzes_completed: totalQuizzes,
      quiz_perfect_score: perfectQuizzesCount,
      quizzes_passed: quizzesPassedCount,
      quests_completed: totalQuests,
      games_played: gamesPlayed,
      games_won: gamesWon,
      monuments_explored: totalMonuments,
      total_xp: totalXP,
      streak_days: streakDays,
    };

    const userAchievements = [];
    const newlyUnlocked = [];
    let xpIncrement = 0;

    for (const def of definitions) {
      // Check legacy equivalences so existing user badges are never lost
      const isLegacyMatch =
        legacySet.has(def.badgeId) ||
        (def.badgeId === 'first-lesson' && (legacySet.has('history-beginner') || legacySet.has('history-novice') || legacySet.has('history-explorer'))) ||
        (def.badgeId === 'knowledge-seeker' && (legacySet.has('timeline-scholar') || legacySet.has('timeline-explorer') || legacySet.has('vedic-historian'))) ||
        (def.badgeId === 'quiz-first-victory' && legacySet.has('quiz-master')) ||
        (def.badgeId === 'first-quest' && (legacySet.has('first-quest') || legacySet.has('quest-champion'))) ||
        (def.badgeId === 'game-first-match' && (legacySet.has('game-challenger') || legacySet.has('chaturanga-novice'))) ||
        (def.badgeId === 'exploration-explorer' && (legacySet.has('monument-explorer') || legacySet.has('culture-seeker') || legacySet.has('heritage-scholar')));

      const rawVal = metrics[def.metricType] ?? 0;
      const currentProgress = isLegacyMatch ? def.target : Math.min(def.target, rawVal);
      const shouldUnlock = isLegacyMatch || currentProgress >= def.target;

      let userAch = await UserAchievement.findOne({ userId, badgeId: def.badgeId });

      if (!userAch) {
        try {
          userAch = await UserAchievement.create({
            userId,
            achievementId: def._id,
            badgeId: def.badgeId,
            name: def.name,
            description: def.description,
            category: def.category,
            requirement: def.requirement,
            icon: def.icon,
            color: def.color,
            points: def.points,
            pointsEarned: shouldUnlock ? def.points : 0,
            isUnlocked: shouldUnlock,
            xpAwarded: shouldUnlock,
            progress: currentProgress,
            target: def.target,
            unlockedAt: shouldUnlock ? new Date() : null,
          });

          if (shouldUnlock) {
            newlyUnlocked.push(userAch);
            xpIncrement += def.points;

            try {
              await Activity.create({
                userId,
                type: 'badge',
                title: `Unlocked Badge: ${def.name}`,
                description: def.description,
                icon: 'Trophy',
                link: '/achievements',
              });
            } catch (_e) {}
          }
        } catch (_dupErr) {
          userAch = await UserAchievement.findOne({ userId, badgeId: def.badgeId });
        }
      }

      if (userAch) {
        let changed = false;

        // Keep definition metadata in sync
        if (userAch.name !== def.name) {
          userAch.name = def.name;
          changed = true;
        }
        if (userAch.description !== def.description) {
          userAch.description = def.description;
          changed = true;
        }
        if (userAch.requirement !== def.requirement) {
          userAch.requirement = def.requirement;
          changed = true;
        }
        if (userAch.category !== def.category) {
          userAch.category = def.category;
          changed = true;
        }
        if (userAch.icon !== def.icon) {
          userAch.icon = def.icon;
          changed = true;
        }
        if (userAch.color !== def.color) {
          userAch.color = def.color;
          changed = true;
        }
        if (userAch.points !== def.points) {
          userAch.points = def.points;
          changed = true;
        }
        if (userAch.target !== def.target) {
          userAch.target = def.target;
          changed = true;
        }

        // Update progress
        if (userAch.progress !== currentProgress) {
          userAch.progress = currentProgress;
          changed = true;
        }

        // Handle newly unlocked achievement
        if (!userAch.isUnlocked && shouldUnlock) {
          userAch.isUnlocked = true;
          userAch.unlockedAt = new Date();
          userAch.pointsEarned = def.points;
          newlyUnlocked.push(userAch);
          changed = true;

          // Award XP only if not previously awarded
          if (!userAch.xpAwarded) {
            userAch.xpAwarded = true;
            xpIncrement += def.points;
          }

          try {
            await Activity.create({
              userId,
              type: 'badge',
              title: `Unlocked Badge: ${def.name}`,
              description: def.description,
              icon: 'Trophy',
              link: '/achievements',
            });
          } catch (_e) {}
        }

        if (changed) {
          await userAch.save();
        }
      }

      // Mirror to legacy Achievement collection for full ecosystem backward compatibility
      try {
        await Achievement.findOneAndUpdate(
          { userId, badgeId: def.badgeId },
          {
            $set: {
              title: def.name,
              description: def.description,
              category: def.category,
              icon: def.icon,
              color: def.color,
              unlocked: userAch ? userAch.isUnlocked : shouldUnlock,
              unlockedAt: userAch?.unlockedAt || (shouldUnlock ? new Date() : null),
            },
          },
          { upsert: true }
        );
      } catch (_e) {}

      if (userAch) {
        userAchievements.push(userAch);
      }
    }

    // Award accumulated XP once to User & LearningProgress
    if (xpIncrement > 0) {
      try {
        await Promise.all([
          User.findByIdAndUpdate(userId, { $inc: { xp: xpIncrement } }),
          LearningProgress.findOneAndUpdate(
            { userId },
            { $inc: { totalXP: xpIncrement } },
            { upsert: true }
          ),
        ]);
      } catch (_xpErr) {
        console.warn('[syncUserAchievements XP increment warning]:', _xpErr.message);
      }
    }

    return { userAchievements, newlyUnlocked };
  })();

  activeSyncs.set(syncKey, syncPromise);
  try {
    return await syncPromise;
  } finally {
    activeSyncs.delete(syncKey);
  }
};

// ============================================================
// 1. GET /api/achievements
// ============================================================
export const getAchievements = async (req, res) => {
  try {
    const userId = req.user._id;
    const { category } = req.query;

    // Run authoritative evaluation
    await syncUserAchievements(userId);

    const filter = { userId };
    if (category && category !== 'All' && category !== 'all') {
      filter.category = category;
    }

    const achievements = await UserAchievement.find(filter).sort({
      isUnlocked: -1,
      unlockedAt: -1,
      progress: -1,
      createdAt: 1,
    });

    return res.status(200).json({
      success: true,
      count: achievements.length,
      achievements,
    });
  } catch (err) {
    console.error('[Achievements Error - getAchievements]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve achievements' });
  }
};

// ============================================================
// 2. GET /api/achievements/summary
// ============================================================
export const getAchievementSummary = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId).select('-password');

    await syncUserAchievements(userId);

    const allUserAchs = await UserAchievement.find({ userId });
    const totalBadges = allUserAchs.length;
    const unlockedList = allUserAchs.filter((a) => a.isUnlocked);
    const totalUnlocked = unlockedList.length;
    const totalLocked = Math.max(0, totalBadges - totalUnlocked);
    const completionPercentage = totalBadges > 0 ? Math.round((totalUnlocked / totalBadges) * 100) : 0;
    const totalPoints = unlockedList.reduce((sum, a) => sum + (a.pointsEarned || a.points || 0), 0);
    const totalXP = Math.max(user?.xp || 0, totalPoints);

    const level = Math.max(1, Math.floor(totalXP / 100) + 1);
    const levelTitles = [
      'History Novice',
      'Curious Explorer',
      'Heritage Apprentice',
      'Monument Tracker',
      'History Explorer',
      'Ancient Chronicler',
      'Civilization Master',
      'Grand Historian of Bharat',
    ];
    const levelTitle = levelTitles[Math.min(level - 1, levelTitles.length - 1)];

    return res.status(200).json({
      success: true,
      summary: {
        user: {
          fullName: user?.fullName || 'Bharat Explorer',
          username: user?.username || (user?.email ? user.email.split('@')[0] : 'Explorer'),
          profilePhoto: user?.profileImage || '',
          interest: user?.interest || 'History Enthusiast',
          level,
          levelTitle,
        },
        totalAchievements: totalBadges,
        totalBadges,
        unlockedAchievements: totalUnlocked,
        totalUnlocked,
        lockedAchievements: totalLocked,
        totalLocked,
        completionPercentage,
        totalPoints,
        totalXP,
      },
    });
  } catch (err) {
    console.error('[Achievements Error - getAchievementSummary]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve summary' });
  }
};

// ============================================================
// 3. GET /api/achievements/categories
// ============================================================
export const getAchievementCategories = async (req, res) => {
  try {
    const userId = req.user._id;
    await syncUserAchievements(userId);

    const allUserAchs = await UserAchievement.find({ userId });

    const CATEGORY_META = [
      { name: 'Learning', icon: 'BookOpen', color: '#F97316' },
      { name: 'Quizzes', icon: 'Trophy', color: '#EAB308' },
      { name: 'Quests', icon: 'Shield', color: '#10B981' },
      { name: 'Games', icon: 'Gamepad2', color: '#3B82F6' },
      { name: 'Exploration', icon: 'MapPin', color: '#06B6D4' },
      { name: 'XP Milestones', icon: 'Star', color: '#EC4899' },
    ];

    const categories = CATEGORY_META.map((cat) => {
      const inCat = allUserAchs.filter((a) => a.category === cat.name);
      const total = inCat.length;
      const unlocked = inCat.filter((a) => a.isUnlocked).length;
      const percentage = total > 0 ? Math.round((unlocked / total) * 100) : 0;

      return {
        category: cat.name,
        icon: cat.icon,
        color: cat.color,
        unlockedCount: unlocked,
        totalCount: total,
        percentage,
      };
    });

    return res.status(200).json({
      success: true,
      categories,
    });
  } catch (err) {
    console.error('[Achievements Error - getAchievementCategories]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve categories' });
  }
};

// ============================================================
// 4. GET /api/achievements/recent
// ============================================================
export const getRecentUnlocks = async (req, res) => {
  try {
    const userId = req.user._id;
    const limit = Math.max(1, Math.min(20, parseInt(req.query.limit, 10) || 5));
    await syncUserAchievements(userId);

    const recent = await UserAchievement.find({ userId, isUnlocked: true })
      .sort({ unlockedAt: -1 })
      .limit(limit);

    return res.status(200).json({
      success: true,
      recentUnlocks: recent,
    });
  } catch (err) {
    console.error('[Achievements Error - getRecentUnlocks]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve recent unlocks' });
  }
};

// ============================================================
// 5. GET /api/achievements/milestone
// ============================================================
export const getNextMilestone = async (req, res) => {
  try {
    const userId = req.user._id;
    await syncUserAchievements(userId);

    const lockedList = await UserAchievement.find({ userId, isUnlocked: false });

    if (lockedList.length === 0) {
      return res.status(200).json({
        success: true,
        milestone: null,
        message: 'All available achievements unlocked! You are a true Legend of Bharat.',
      });
    }

    // Sort by proximity to completion (highest progress / target ratio)
    lockedList.sort((a, b) => {
      const ratioA = a.progress / (a.target || 1);
      const ratioB = b.progress / (b.target || 1);
      return ratioB - ratioA;
    });

    const milestone = lockedList[0];
    const percentage = Math.round((milestone.progress / (milestone.target || 1)) * 100);

    return res.status(200).json({
      success: true,
      milestone: {
        _id: milestone._id,
        badgeId: milestone.badgeId,
        name: milestone.name,
        description: milestone.description,
        category: milestone.category,
        requirement: milestone.requirement,
        icon: milestone.icon,
        color: milestone.color,
        points: milestone.points,
        progress: milestone.progress,
        target: milestone.target,
        percentage,
      },
    });
  } catch (err) {
    console.error('[Achievements Error - getNextMilestone]:', err);
    return res.status(500).json({ success: false, message: 'Failed to calculate next milestone' });
  }
};

// ============================================================
// 6. POST /api/achievements/sync
// ============================================================
export const syncAchievements = async (req, res) => {
  try {
    const userId = req.user._id;
    const { userAchievements, newlyUnlocked } = await syncUserAchievements(userId);

    const user = await User.findById(userId).select('-password');
    const totalBadges = userAchievements.length;
    const unlockedList = userAchievements.filter((a) => a.isUnlocked);
    const totalUnlocked = unlockedList.length;
    const totalLocked = Math.max(0, totalBadges - totalUnlocked);
    const completionPercentage = totalBadges > 0 ? Math.round((totalUnlocked / totalBadges) * 100) : 0;
    const totalPoints = unlockedList.reduce((sum, a) => sum + (a.pointsEarned || a.points || 0), 0);
    const totalXP = Math.max(user?.xp || 0, totalPoints);

    const level = Math.max(1, Math.floor(totalXP / 100) + 1);
    const levelTitles = [
      'History Novice',
      'Curious Explorer',
      'Heritage Apprentice',
      'Monument Tracker',
      'History Explorer',
      'Ancient Chronicler',
      'Civilization Master',
      'Grand Historian of Bharat',
    ];
    const levelTitle = levelTitles[Math.min(level - 1, levelTitles.length - 1)];

    const CATEGORY_META = [
      { name: 'Learning', icon: 'BookOpen', color: '#F97316' },
      { name: 'Quizzes', icon: 'Trophy', color: '#EAB308' },
      { name: 'Quests', icon: 'Shield', color: '#10B981' },
      { name: 'Games', icon: 'Gamepad2', color: '#3B82F6' },
      { name: 'Exploration', icon: 'MapPin', color: '#06B6D4' },
      { name: 'XP Milestones', icon: 'Star', color: '#EC4899' },
    ];

    const categories = CATEGORY_META.map((cat) => {
      const inCat = userAchievements.filter((a) => a.category === cat.name);
      const total = inCat.length;
      const unlocked = inCat.filter((a) => a.isUnlocked).length;
      const percentage = total > 0 ? Math.round((unlocked / total) * 100) : 0;
      return {
        category: cat.name,
        icon: cat.icon,
        color: cat.color,
        unlockedCount: unlocked,
        totalCount: total,
        percentage,
      };
    });

    const recentUnlocks = await UserAchievement.find({ userId, isUnlocked: true })
      .sort({ unlockedAt: -1 })
      .limit(5);

    const lockedList = userAchievements.filter((a) => !a.isUnlocked);
    let milestone = null;
    if (lockedList.length > 0) {
      lockedList.sort((a, b) => {
        const ratioA = a.progress / (a.target || 1);
        const ratioB = b.progress / (b.target || 1);
        return ratioB - ratioA;
      });
      const topMilestone = lockedList[0];
      milestone = {
        _id: topMilestone._id,
        badgeId: topMilestone.badgeId,
        name: topMilestone.name,
        description: topMilestone.description,
        category: topMilestone.category,
        requirement: topMilestone.requirement,
        icon: topMilestone.icon,
        color: topMilestone.color,
        points: topMilestone.points,
        progress: topMilestone.progress,
        target: topMilestone.target,
        percentage: Math.round((topMilestone.progress / (topMilestone.target || 1)) * 100),
      };
    }

    const summary = {
      user: {
        fullName: user?.fullName || 'Bharat Explorer',
        username: user?.username || (user?.email ? user.email.split('@')[0] : 'Explorer'),
        profilePhoto: user?.profileImage || '',
        interest: user?.interest || 'History Enthusiast',
        level,
        levelTitle,
      },
      totalAchievements: totalBadges,
      totalBadges,
      unlockedAchievements: totalUnlocked,
      totalUnlocked,
      lockedAchievements: totalLocked,
      totalLocked,
      completionPercentage,
      totalPoints,
      totalXP,
    };

    return res.status(200).json({
      success: true,
      message:
        newlyUnlocked.length > 0
          ? `Successfully synchronized! Unlocked ${newlyUnlocked.length} new achievement${newlyUnlocked.length > 1 ? 's' : ''}.`
          : 'Achievements successfully synchronized with your latest activity.',
      newlyUnlockedCount: newlyUnlocked.length,
      newlyUnlocked,
      summary,
      categories,
      achievements: userAchievements,
      recentUnlocks,
      milestone,
    });
  } catch (err) {
    console.error('[Achievements Error - syncAchievements]:', err);
    return res.status(500).json({ success: false, message: 'Failed to synchronize achievements' });
  }
};
