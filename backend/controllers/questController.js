import mongoose from 'mongoose';
import Quest from '../models/Quest.js';
import QuestProgress from '../models/QuestProgress.js';
import QuestCategory from '../models/QuestCategory.js';
import User from '../models/User.js';
import Achievement from '../models/Achievement.js';
import LearningProgress from '../models/LearningProgress.js';
import Activity from '../models/Activity.js';
import Notification from '../models/Notification.js';

// Helper to sanitize quest for public/student view (hide correctAnswer from challenges)
const sanitizeQuest = (questDoc) => {
  if (!questDoc) return null;
  const q = questDoc.toObject ? questDoc.toObject({ virtuals: true }) : { ...questDoc };
  if (Array.isArray(q.challenges)) {
    q.challenges = q.challenges.map((c) => {
      const { correctAnswer, ...rest } = c;
      return rest;
    });
  }
  q.stages = q.challenges;
  return q;
};

// 1. GET /api/quests - List quests with filtering
export const getQuests = async (req, res) => {
  try {
    const { category, era, historicalEra, difficulty, search, featured, recommended, limit = 50, page = 1 } = req.query;

    const filter = { isPublished: true };

    // Category filter: All Quests, Historical, Puzzle, Adventure, AI Generated, Multiplayer
    if (category && category.toLowerCase() !== 'all' && category.toLowerCase() !== 'all quests') {
      filter.category = new RegExp(`^${category}$`, 'i');
    }

    // Historical Era filter: Ancient India, Medieval India, Modern India, Cultural Heritage, Mythology, AI Generated
    const targetEra = era || historicalEra;
    if (targetEra && targetEra.toLowerCase() !== 'all') {
      filter.historicalEra = new RegExp(`^${targetEra}$`, 'i');
    }

    // Difficulty filter
    if (difficulty && difficulty.toLowerCase() !== 'all') {
      filter.difficulty = new RegExp(`^${difficulty}$`, 'i');
    }

    // Featured / Recommended filter
    if (featured === 'true' || featured === true) {
      filter.isFeatured = true;
    }
    if (recommended === 'true' || recommended === true) {
      filter.isRecommended = true;
    }

    // Search filter across title, description, historicalPeriod
    if (search && search.trim()) {
      const term = search.trim();
      filter.$or = [
        { title: { $regex: term, $options: 'i' } },
        { description: { $regex: term, $options: 'i' } },
        { historicalPeriod: { $regex: term, $options: 'i' } },
      ];
    }

    const skip = (Math.max(1, parseInt(page, 10)) - 1) * parseInt(limit, 10);
    const quests = await Quest.find(filter)
      .select('-challenges.correctAnswer')
      .sort({ isFeatured: -1, isRecommended: -1, order: 1, createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit, 10));

    const total = await Quest.countDocuments(filter);

    return res.status(200).json({
      success: true,
      count: quests.length,
      total,
      data: quests.map((q) => {
        const item = q.toObject({ virtuals: true });
        item.stages = item.challenges;
        return item;
      }),
    });
  } catch (err) {
    console.error('[Quest Controller Error - getQuests]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve quests' });
  }
};

// 2. GET /api/quests/categories - Categories with dynamic quest counts
export const getQuestCategories = async (req, res) => {
  try {
    const categories = await QuestCategory.find().sort({ order: 1 });

    const categoriesWithCounts = await Promise.all(
      categories.map(async (cat) => {
        const count = await Quest.countDocuments({
          historicalEra: new RegExp(`^${cat.era}$`, 'i'),
          isPublished: true,
        });
        return {
          id: cat._id,
          name: cat.name,
          slug: cat.slug,
          era: cat.era,
          description: cat.description,
          image: cat.image,
          questCount: count,
          order: cat.order,
        };
      })
    );

    return res.status(200).json({
      success: true,
      count: categoriesWithCounts.length,
      data: categoriesWithCounts,
    });
  } catch (err) {
    console.error('[Quest Controller Error - getQuestCategories]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve quest categories' });
  }
};

// 3. GET /api/quests/featured - The primary featured quest (The Lost Scroll of Nalanda)
export const getFeaturedQuest = async (req, res) => {
  try {
    let quest = await Quest.findOne({ isFeatured: true, isPublished: true }).select('-challenges.correctAnswer');
    if (!quest) {
      // Fallback to highest order or Nalanda slug
      quest = await Quest.findOne({ slug: 'the-lost-scroll-of-nalanda' }).select('-challenges.correctAnswer');
    }
    if (!quest) {
      quest = await Quest.findOne({ isPublished: true }).select('-challenges.correctAnswer');
    }

    if (!quest) {
      return res.status(404).json({ success: false, message: 'No featured quest found' });
    }

    const item = quest.toObject({ virtuals: true });
    item.stages = item.challenges;

    return res.status(200).json({
      success: true,
      data: item,
    });
  } catch (err) {
    console.error('[Quest Controller Error - getFeaturedQuest]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve featured quest' });
  }
};

// 4. GET /api/quests/recommended - 4 Recommended quests matching screenshot
export const getRecommendedQuests = async (req, res) => {
  try {
    const quests = await Quest.find({ isRecommended: true, isPublished: true })
      .select('-challenges.correctAnswer')
      .sort({ order: 1 })
      .limit(4);

    return res.status(200).json({
      success: true,
      count: quests.length,
      data: quests.map((q) => {
        const item = q.toObject({ virtuals: true });
        item.stages = item.challenges;
        return item;
      }),
    });
  } catch (err) {
    console.error('[Quest Controller Error - getRecommendedQuests]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve recommended quests' });
  }
};

// 5. GET /api/quests/leaderboard - Top players with verified database XP & profile images
export const getLeaderboard = async (req, res) => {
  try {
    const currentUserId = req.user ? req.user._id : null;
    const limit = parseInt(req.query.limit, 10) || 5;

    // Fetch verified student users
    const students = await User.find({ role: 'student' }).select('fullName profileImage learningStreak xp createdAt');

    const leaderboardData = await Promise.all(
      students.map(async (student) => {
        // Quest completed XP & count
        const completedProgress = await QuestProgress.find({ user: student._id, status: 'completed' });
        const questXP = completedProgress.reduce((sum, p) => sum + (p.xpEarned || 0), 0);
        const questsCompletedCount = completedProgress.length;

        // Base user model verified XP + quest XP
        const baseUserXP = student.xp || 0;
        const totalXP = Math.max(baseUserXP, questXP, (student.learningStreak || 0) * 20);

        // Name and username
        const nameParts = (student.fullName || 'Explorer').trim().split(/\s+/);
        const username = nameParts[0] || 'Explorer';

        return {
          studentId: student._id,
          fullName: student.fullName,
          username: username,
          profileImage: student.profileImage || '',
          totalXP,
          questsCompleted: questsCompletedCount,
          isCurrentUser: currentUserId ? student._id.toString() === currentUserId.toString() : false,
        };
      })
    );

    // Sort descending by verified XP
    leaderboardData.sort((a, b) => b.totalXP - a.totalXP);

    const ranked = leaderboardData.slice(0, limit).map((item, index) => ({
      ...item,
      rank: index + 1,
    }));

    return res.status(200).json({
      success: true,
      leaderboard: ranked,
      totalParticipants: leaderboardData.length,
    });
  } catch (err) {
    console.error('[Quest Controller Error - getLeaderboard]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve quest leaderboard' });
  }
};

// 6. GET /api/quests/progress/me & GET /api/quests/progress - Authenticated user stats
export const getMyProgress = async (req, res) => {
  try {
    const userId = req.user._id;

    // 1. Total available quests
    const totalQuests = await Quest.countDocuments({ isPublished: true });

    // 2. Completed quests by this authenticated user
    const completedRecords = await QuestProgress.find({ user: userId, status: 'completed' });
    const completedQuests = completedRecords.length;

    // 3. Percentage
    const completionPercentage = totalQuests > 0 ? Math.min(100, Math.round((completedQuests / totalQuests) * 100)) : 0;

    // 4. Badges unlocked
    const totalBadges = await Achievement.countDocuments({ userId, unlocked: true });

    // 5. Current streak
    const currentStreak = req.user.learningStreak || 1;

    // 6. Global rank based on verified total XP among all students
    const userXP = req.user.xp || 0;
    const studentsWithMoreXP = await User.countDocuments({
      role: 'student',
      xp: { $gt: userXP },
    });
    const globalRank = studentsWithMoreXP + 1;

    return res.status(200).json({
      success: true,
      data: {
        completionPercentage,
        completedQuests,
        totalQuests,
        totalBadges,
        currentStreak,
        globalRank,
        totalXP: userXP,
      },
    });
  } catch (err) {
    console.error('[Quest Controller Error - getMyProgress]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve user quest progress' });
  }
};

// 7. GET /api/quests/my-quests - User’s started/completed quest progress list
export const getMyQuests = async (req, res) => {
  try {
    const userId = req.user._id;
    const progressList = await QuestProgress.find({ user: userId })
      .populate('quest', 'title slug category historicalEra difficulty duration estimatedDuration image xpReward')
      .sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      count: progressList.length,
      data: progressList,
    });
  } catch (err) {
    console.error('[Quest Controller Error - getMyQuests]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve my quests' });
  }
};

// 8. GET /api/quests/:id - Quest details (by ObjectId or slug)
export const getQuestById = async (req, res) => {
  try {
    const { id } = req.params;

    let quest;
    if (mongoose.Types.ObjectId.isValid(id)) {
      quest = await Quest.findById(id).select('-challenges.correctAnswer');
    }
    if (!quest) {
      quest = await Quest.findOne({ slug: id.toLowerCase() }).select('-challenges.correctAnswer');
    }

    if (!quest) {
      return res.status(404).json({ success: false, message: 'Quest not found' });
    }

    const item = quest.toObject({ virtuals: true });
    item.stages = item.challenges;

    // If user is authenticated, attach their progress
    let userProgress = null;
    if (req.user) {
      userProgress = await QuestProgress.findOne({ user: req.user._id, quest: quest._id });
    }

    return res.status(200).json({
      success: true,
      data: item,
      userProgress,
    });
  } catch (err) {
    console.error('[Quest Controller Error - getQuestById]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve quest' });
  }
};

// 9. POST /api/quests/:id/start - Start or resume quest attempt
export const startQuest = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    let quest;
    if (mongoose.Types.ObjectId.isValid(id)) {
      quest = await Quest.findById(id).select('-challenges.correctAnswer');
    }
    if (!quest) {
      quest = await Quest.findOne({ slug: id.toLowerCase() }).select('-challenges.correctAnswer');
    }

    if (!quest) {
      return res.status(404).json({ success: false, message: 'Quest not found' });
    }

    let progress = await QuestProgress.findOne({ user: userId, quest: quest._id });
    if (!progress) {
      progress = await QuestProgress.create({
        user: userId,
        quest: quest._id,
        status: 'in-progress',
        currentStage: 1,
        completedStages: [],
        answers: [],
        score: 0,
        xpEarned: 0,
        startedAt: new Date(),
      });
    }

    const item = quest.toObject({ virtuals: true });
    item.stages = item.challenges;

    return res.status(200).json({
      success: true,
      message: 'Quest initialized successfully',
      progress,
      quest: item,
    });
  } catch (err) {
    console.error('[Quest Controller Error - startQuest]:', err);
    return res.status(500).json({ success: false, message: 'Failed to start quest' });
  }
};

// 10. POST /api/quests/:id/answer & POST /api/quests/:id/submit - Submit answer for a stage
export const submitAnswer = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;
    const { stage, answer } = req.body;

    if (!stage || typeof answer === 'undefined') {
      return res.status(400).json({ success: false, message: 'Stage number and answer are required' });
    }

    const stageNum = parseInt(stage, 10);

    // Fetch quest WITH correctAnswer
    let quest;
    if (mongoose.Types.ObjectId.isValid(id)) {
      quest = await Quest.findById(id).select('+challenges.correctAnswer');
    }
    if (!quest) {
      quest = await Quest.findOne({ slug: id.toLowerCase() }).select('+challenges.correctAnswer');
    }

    if (!quest) {
      return res.status(404).json({ success: false, message: 'Quest not found' });
    }

    // Find challenge for this stage
    const challenge = quest.challenges.find((c) => c.stage === stageNum);
    if (!challenge) {
      return res.status(404).json({ success: false, message: `Stage ${stageNum} not found in this quest` });
    }

    // Validate answer (case-insensitive & trimmed)
    const normalizedUserAnswer = String(answer).trim().toLowerCase();
    const normalizedCorrect = String(challenge.correctAnswer || '').trim().toLowerCase();

    const isIndexMatch =
      !isNaN(Number(answer)) &&
      Number.isInteger(Number(answer)) &&
      challenge.options &&
      challenge.options[Number(answer)] &&
      challenge.options[Number(answer)].trim().toLowerCase() === normalizedCorrect;

    const isCorrect = Boolean(normalizedUserAnswer === normalizedCorrect || isIndexMatch);

    // Get or create user progress
    let progress = await QuestProgress.findOne({ user: userId, quest: quest._id });
    if (!progress) {
      progress = await QuestProgress.create({
        user: userId,
        quest: quest._id,
        status: 'in-progress',
        currentStage: stageNum,
        completedStages: [],
        answers: [],
        score: 0,
        xpEarned: 0,
      });
    }

    // Record answer
    progress.answers.push({
      stage: stageNum,
      userAnswer: String(answer),
      isCorrect,
      answeredAt: new Date(),
    });

    const isLastStage = stageNum >= quest.challenges.length;

    if (isCorrect) {
      if (!progress.completedStages.includes(stageNum)) {
        progress.completedStages.push(stageNum);
        progress.score = (progress.score || 0) + (challenge.xpReward || 25);
      }
      if (!isLastStage) {
        progress.currentStage = Math.max(progress.currentStage, stageNum + 1);
      }
    }

    await progress.save();

    return res.status(200).json({
      success: true,
      isCorrect,
      explanation: challenge.explanation,
      hint: challenge.hint,
      xpAwarded: isCorrect ? challenge.xpReward : 0,
      currentStage: progress.currentStage,
      completedStages: progress.completedStages,
      isLastStage,
    });
  } catch (err) {
    console.error('[Quest Controller Error - submitAnswer]:', err);
    return res.status(500).json({ success: false, message: 'Failed to evaluate answer' });
  }
};

// 11. POST /api/quests/:id/complete - Complete quest, award verified XP & achievements
export const completeQuest = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    let quest;
    if (mongoose.Types.ObjectId.isValid(id)) {
      quest = await Quest.findById(id);
    }
    if (!quest) {
      quest = await Quest.findOne({ slug: id.toLowerCase() });
    }

    if (!quest) {
      return res.status(404).json({ success: false, message: 'Quest not found' });
    }

    let progress = await QuestProgress.findOne({ user: userId, quest: quest._id });
    if (!progress) {
      return res.status(400).json({ success: false, message: 'Quest has not been started yet' });
    }

    // Prevent duplicate reward claims
    if (progress.status === 'completed') {
      return res.status(200).json({
        success: true,
        message: 'Quest was already marked as completed. Duplicate rewards prevented.',
        alreadyCompleted: true,
        xpEarned: progress.xpEarned,
        progress,
      });
    }

    // Mark completed
    progress.status = 'completed';
    progress.completedAt = new Date();
    const finalXP = quest.xpReward || 100;
    progress.xpEarned = finalXP;
    await progress.save();

    // 1. Update user total XP in MongoDB
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $inc: { xp: finalXP } },
      { new: true }
    );

    // 2. Update learning progress if exists
    await LearningProgress.findOneAndUpdate(
      { userId },
      { $inc: { totalXP: finalXP, questsCompleted: 1 } }
    );

    // 3. Unlock Achievements
    const newBadgesUnlocked = [];

    // Always unlock 'first-quest' on first completion
    const firstQuestBadge = await Achievement.findOneAndUpdate(
      { userId, badgeId: 'first-quest', unlocked: false },
      { $set: { unlocked: true, unlockedAt: new Date() } },
      { new: true }
    );
    if (firstQuestBadge) newBadgesUnlocked.push(firstQuestBadge);

    // Quest Champion badge
    const champBadge = await Achievement.findOneAndUpdate(
      { userId, badgeId: 'quest-champion', unlocked: false },
      { $set: { unlocked: true, unlockedAt: new Date() } },
      { new: true }
    );
    if (champBadge) newBadgesUnlocked.push(champBadge);

    // Category-specific badge checks
    const userCompletedCount = await QuestProgress.countDocuments({ user: userId, status: 'completed' });

    if (quest.category === 'Historical') {
      const histCompleted = await QuestProgress.countDocuments({
        user: userId,
        status: 'completed',
      });
      if (histCompleted >= 5) {
        const b = await Achievement.findOneAndUpdate(
          { userId, badgeId: 'history-explorer-quest', unlocked: false },
          { $set: { unlocked: true, unlockedAt: new Date() } },
          { new: true }
        );
        if (b) newBadgesUnlocked.push(b);
      }
    } else if (quest.category === 'Puzzle') {
      const p = await Achievement.findOneAndUpdate(
        { userId, badgeId: 'puzzle-master', unlocked: false },
        { $set: { unlocked: true, unlockedAt: new Date() } },
        { new: true }
      );
      if (p) newBadgesUnlocked.push(p);
    } else if (quest.category === 'Adventure') {
      const a = await Achievement.findOneAndUpdate(
        { userId, badgeId: 'adventure-seeker', unlocked: false },
        { $set: { unlocked: true, unlockedAt: new Date() } },
        { new: true }
      );
      if (a) newBadgesUnlocked.push(a);
    }

    if (userCompletedCount >= 50) {
      const legend = await Achievement.findOneAndUpdate(
        { userId, badgeId: 'bharat-legend', unlocked: false },
        { $set: { unlocked: true, unlockedAt: new Date() } },
        { new: true }
      );
      if (legend) newBadgesUnlocked.push(legend);
    }

    // 4. Record Activity
    await Activity.create({
      userId,
      type: 'mission',
      title: `Completed Quest: ${quest.title}`,
      description: `Earned +${finalXP} XP in ${quest.historicalEra}`,
      icon: 'Shield',
      link: `/bharatquest/quest/${quest.slug || quest._id}`,
    });

    // 5. Create Notification
    await Notification.create({
      userId,
      title: `Quest Mastered: ${quest.title}`,
      description: `Congratulations! You conquered all challenges and claimed +${finalXP} XP.`,
      type: 'quest',
      link: '/bharatquest',
    });

    return res.status(200).json({
      success: true,
      message: 'Quest completed successfully!',
      xpEarned: finalXP,
      totalUserXP: updatedUser.xp,
      newBadges: newBadgesUnlocked.map((b) => b.title),
      progress,
    });
  } catch (err) {
    console.error('[Quest Controller Error - completeQuest]:', err);
    return res.status(500).json({ success: false, message: 'Failed to complete quest' });
  }
};

// 12. GET /api/quests/:id/progress - Get single quest user progress
export const getQuestProgress = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    let quest;
    if (mongoose.Types.ObjectId.isValid(id)) {
      quest = await Quest.findById(id);
    }
    if (!quest) {
      quest = await Quest.findOne({ slug: id.toLowerCase() });
    }

    if (!quest) {
      return res.status(404).json({ success: false, message: 'Quest not found' });
    }

    const progress = await QuestProgress.findOne({ user: userId, quest: quest._id });

    return res.status(200).json({
      success: true,
      progress: progress || null,
    });
  } catch (err) {
    console.error('[Quest Controller Error - getQuestProgress]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve quest progress' });
  }
};
