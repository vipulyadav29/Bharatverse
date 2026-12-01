import mongoose from 'mongoose';
import User from '../models/User.js';
import Course from '../models/Course.js';
import LessonProgress from '../models/LessonProgress.js';
import Quiz from '../models/Quiz.js';
import QuizAttempt from '../models/QuizAttempt.js';
import GameSession from '../models/GameSession.js';
import Activity from '../models/Activity.js';
import Achievement, { DEFAULT_BADGES } from '../models/Achievement.js';
import Mission from '../models/Mission.js';
import Event from '../models/Event.js';
import EventRegistration from '../models/EventRegistration.js';
import Notification from '../models/Notification.js';
import { saveProfileImage, deleteProfileImage } from '../config/cloudinary.js';

// ==========================================
// 1. GET /api/dashboard/overview
// ==========================================
export const getDashboardOverview = async (req, res) => {
  try {
    const userId = req.user._id;

    // Fetch user details excluding password
    const user = await User.findById(userId).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // 1. Learning Streak (from user model or activities calculation)
    const learningStreak = user.learningStreak || 0;

    // 2. Topics Completed (from LessonProgress)
    const totalCourses = await Course.find();
    const totalTopicsAvailable = totalCourses.reduce((sum, c) => sum + (c.totalLessons || 10), 0) || 50;

    const userProgressRecords = await LessonProgress.find({ userId });
    const topicsCompleted = userProgressRecords.reduce((sum, p) => sum + (p.completedLessons || 0), 0);
    const topicsCompletedPercentage = totalTopicsAvailable > 0 
      ? Math.min(100, Math.round((topicsCompleted / totalTopicsAvailable) * 100))
      : 0;

    // 3. Quiz Statistics (from QuizAttempt)
    const quizAttempts = await QuizAttempt.find({ userId });
    const quizzesTaken = quizAttempts.length;
    let avgQuizScore = 0;
    if (quizzesTaken > 0) {
      const totalScoreSum = quizAttempts.reduce((sum, q) => sum + (q.percentage || 0), 0);
      avgQuizScore = Math.round(totalScoreSum / quizzesTaken);
    }

    // 4. Games Played (from GameSession)
    const gameSessions = await GameSession.find({ userId });
    const gamesPlayed = gameSessions.length;
    let topRank = 0;
    if (gamesPlayed > 0) {
      topRank = Math.max(...gameSessions.map((g) => g.rank || g.score || 0));
    }

    // 5. Achievements Count (from Achievement where unlocked = true)
    const unlockedAchievements = await Achievement.countDocuments({ userId, unlocked: true });

    const statsObj = {
      learningProgressPercentage: topicsCompletedPercentage,
      questsCompleted: topicsCompleted,
      achievementsEarned: unlockedAchievements,
      totalXP: (topicsCompleted * 50) + (quizzesTaken * 100),
      learningStreak: learningStreak,
      topicsCompleted: topicsCompleted,
      quizStatistics: {
        totalAttempted: quizzesTaken,
        averageScore: avgQuizScore,
        displayScore: `${avgQuizScore}%`,
      },
    };

    return res.status(200).json({
      success: true,
      data: {
        user: {
          id: user._id,
          fullName: user.fullName,
          username: user.username || user.fullName,
          email: user.email,
          role: user.role,
          interest: user.interest,
          profileImage: user.profileImage || '',
          createdAt: user.createdAt,
        },
        learningStreak: {
          days: learningStreak,
          message: learningStreak > 0 ? 'Keep going!' : 'Start your streak today!',
        },
        topicsCompleted: {
          completed: topicsCompleted,
          total: totalTopicsAvailable,
          percentage: topicsCompletedPercentage,
        },
        quizStatistics: {
          totalAttempted: quizzesTaken,
          averageScore: avgQuizScore,
          displayScore: `${avgQuizScore}%`,
        },
        gamesPlayed: {
          totalGames: gamesPlayed,
          topRank: topRank,
        },
        achievements: {
          totalEarned: unlockedAchievements,
        },
        overallProgress: topicsCompletedPercentage,
      },
      stats: statsObj,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        interest: user.interest,
        profileImage: user.profileImage || '',
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    console.error('[Dashboard Overview Error]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve dashboard overview' });
  }
};

// ==========================================
// 2. GET /api/dashboard/continue-learning
// ==========================================
export const getContinueLearning = async (req, res) => {
  try {
    const userId = req.user._id;

    // Get all standard courses
    const courses = await Course.find({ isRecommended: { $ne: true } }).sort({ order: 1 });
    const userProgress = await LessonProgress.find({ userId });

    const progressMap = {};
    userProgress.forEach((p) => {
      progressMap[p.courseId.toString()] = p;
    });

    const results = courses.map((course) => {
      const prog = progressMap[course._id.toString()];
      const completedLessons = prog ? prog.completedLessons : 0;
      const totalLessons = course.totalLessons || 10;
      const percentage = prog ? prog.percentage : Math.round((completedLessons / totalLessons) * 100);
      const remainingLessons = Math.max(0, totalLessons - completedLessons);

      return {
        id: course._id,
        slug: course.slug,
        title: course.title,
        category: course.category,
        thumbnail: course.thumbnail,
        totalLessons,
        completedLessons,
        percentage,
        remainingLessons,
        completed: completedLessons >= totalLessons,
      };
    });

    return res.status(200).json({
      success: true,
      courses: results,
    });
  } catch (err) {
    console.error('[Continue Learning Error]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve learning courses' });
  }
};

// ==========================================
// 3. GET /api/dashboard/recommendations
// ==========================================
export const getRecommendations = async (req, res) => {
  try {
    const userInterest = req.user.interest;

    // Fetch recommended courses
    let recommendations = await Course.find({ isRecommended: true }).sort({ order: 1 });
    if (recommendations.length === 0) {
      recommendations = await Course.find().limit(3);
    }

    const formatted = recommendations.map((c) => ({
      id: c._id,
      slug: c.slug,
      title: c.title,
      description: c.description,
      category: c.category,
      thumbnail: c.thumbnail,
      totalLessons: c.totalLessons,
      difficulty: c.difficulty,
    }));

    return res.status(200).json({
      success: true,
      recommendations: formatted,
    });
  } catch (err) {
    console.error('[Recommendations Error]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve recommendations' });
  }
};

// ==========================================
// 4. GET /api/dashboard/activity
// ==========================================
export const getRecentActivity = async (req, res) => {
  try {
    const userId = req.user._id;
    const activities = await Activity.find({ userId })
      .sort({ createdAt: -1 })
      .limit(5);

    const formatted = activities.map((a) => {
      // Calculate relative time string
      const diffMs = Date.now() - new Date(a.createdAt).getTime();
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
      const diffDays = Math.floor(diffHours / 24);

      let timeAgo = 'Just now';
      if (diffDays > 0) {
        timeAgo = `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
      } else if (diffHours > 0) {
        timeAgo = `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
      }

      return {
        id: a._id,
        type: a.type,
        title: a.title,
        description: a.description,
        icon: a.icon,
        link: a.link,
        timeAgo,
        createdAt: a.createdAt,
      };
    });

    return res.status(200).json({
      success: true,
      activities: formatted,
    });
  } catch (err) {
    console.error('[Activity Error]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve recent activities' });
  }
};

// ==========================================
// 5. GET /api/dashboard/progress
// ==========================================
export const getCategoryProgress = async (req, res) => {
  try {
    const userId = req.user._id;

    // Master categories
    const categories = [
      { name: 'Ancient History', color: '#14B8A6' }, // Teal
      { name: 'Medieval History', color: '#06B6D4' }, // Cyan
      { name: 'Modern India', color: '#F59E0B' }, // Amber
      { name: 'Art & Culture', color: '#F43F5E' }, // Coral
      { name: 'Forts & Monuments', color: '#A855F7' }, // Purple
    ];

    const courses = await Course.find();
    const userProgress = await LessonProgress.find({ userId });

    const courseMap = {};
    courses.forEach((c) => { courseMap[c._id.toString()] = c; });

    // Calculate completion per category
    const catStats = {};
    categories.forEach((cat) => {
      catStats[cat.name] = { completed: 0, total: 0 };
    });

    courses.forEach((c) => {
      if (catStats[c.category]) {
        catStats[c.category].total += (c.totalLessons || 10);
      }
    });

    userProgress.forEach((p) => {
      const course = courseMap[p.courseId.toString()];
      if (course && catStats[course.category]) {
        catStats[course.category].completed += (p.completedLessons || 0);
      }
    });

    let totalAllCompleted = 0;
    let totalAllAvailable = 0;

    const formattedCategories = categories.map((cat) => {
      const stats = catStats[cat.name] || { completed: 0, total: 10 };
      const pct = stats.total > 0 ? Math.min(100, Math.round((stats.completed / stats.total) * 100)) : 0;
      totalAllCompleted += stats.completed;
      totalAllAvailable += stats.total;

      return {
        category: cat.name,
        percentage: pct,
        completed: stats.completed,
        total: stats.total,
        color: cat.color,
      };
    });

    const overallPercentage = totalAllAvailable > 0 
      ? Math.min(100, Math.round((totalAllCompleted / totalAllAvailable) * 100))
      : 0;

    return res.status(200).json({
      success: true,
      overallProgress: {
        percentage: overallPercentage,
        completedTopics: totalAllCompleted,
        totalTopics: totalAllAvailable || 50,
      },
      categories: formattedCategories,
    });
  } catch (err) {
    console.error('[Category Progress Error]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve progress details' });
  }
};

// ==========================================
// 6. GET /api/dashboard/quizzes
// ==========================================
export const getUpcomingQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find({ isActive: true }).sort({ order: 1 });
    const formatted = quizzes.map((q) => ({
      id: q._id,
      slug: q.slug,
      title: q.title,
      category: q.category,
      thumbnail: q.thumbnail,
      questionsCount: q.questionsCount || 10,
      durationMinutes: q.durationMinutes,
      difficulty: q.difficulty,
    }));

    return res.status(200).json({
      success: true,
      quizzes: formatted,
    });
  } catch (err) {
    console.error('[Quizzes Error]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve quizzes' });
  }
};

// ==========================================
// 7. GET /api/dashboard/achievements
// ==========================================
export const getAchievements = async (req, res) => {
  try {
    const userId = req.user._id;

    // Check if achievements are seeded for this student; if not, initialize
    let achievements = await Achievement.find({ userId });
    if (achievements.length === 0) {
      const toCreate = DEFAULT_BADGES.map((b) => ({
        userId,
        badgeId: b.badgeId,
        title: b.title,
        description: b.description,
        category: b.category,
        icon: b.icon,
        color: b.color || '#F5B942',
        unlocked: false,
        unlockedAt: null,
      }));
      achievements = await Achievement.insertMany(toCreate);
    }

    return res.status(200).json({
      success: true,
      achievements: achievements.map((a) => ({
        id: a._id,
        badgeId: a.badgeId,
        title: a.title,
        description: a.description,
        category: a.category,
        icon: a.icon,
        color: a.color,
        unlocked: a.unlocked,
        unlockedAt: a.unlockedAt,
      })),
    });
  } catch (err) {
    console.error('[Achievements Error]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve achievements' });
  }
};

// ==========================================
// 8. GET /api/dashboard/missions
// ==========================================
export const getMissions = async (req, res) => {
  try {
    const userId = req.user._id;
    const missions = await Mission.find({ active: true });

    const formatted = missions.map((m) => {
      const isCompleted = m.completedBy && m.completedBy.some((id) => id.toString() === userId.toString());
      return {
        id: m._id,
        slug: m.slug,
        title: m.title,
        description: m.description,
        thumbnail: m.thumbnail,
        rewardXP: m.rewardXP,
        badgeReward: m.badgeReward,
        category: m.category,
        completed: Boolean(isCompleted),
      };
    });

    return res.status(200).json({
      success: true,
      missions: formatted,
    });
  } catch (err) {
    console.error('[Missions Error]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve missions' });
  }
};

// ==========================================
// 9. GET /api/dashboard/events
// ==========================================
export const getEvents = async (req, res) => {
  try {
    const userId = req.user._id;
    const events = await Event.find({ isActive: true }).sort({ order: 1 });

    const registrations = await EventRegistration.find({ userId });
    const regSet = new Set(registrations.map((r) => r.eventId.toString()));

    const formatted = events.map((e) => ({
      id: e._id,
      slug: e.slug,
      day: e.day,
      month: e.month,
      title: e.title,
      description: e.description,
      actionType: e.actionType,
      actionLabel: e.actionLabel,
      link: e.link,
      isRegistered: regSet.has(e._id.toString()),
    }));

    return res.status(200).json({
      success: true,
      events: formatted,
    });
  } catch (err) {
    console.error('[Events Error]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve events' });
  }
};

// ==========================================
// 10. POST /api/dashboard/profile/photo
// ==========================================
export const updateProfilePhoto = async (req, res) => {
  try {
    const userId = req.user._id;
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please select an image file to upload' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const oldPublicId = user.profilePhotoPublicId;
    const oldUrl = user.profileImage;

    const result = await saveProfileImage(req.file);

    user.profileImage = result.url;
    user.profilePhotoPublicId = result.publicId;
    await user.save();

    if (oldPublicId || oldUrl) {
      await deleteProfileImage(oldPublicId, oldUrl);
    }

    return res.status(200).json({
      success: true,
      message: 'Profile photo updated successfully',
      user: {
        id: user._id,
        fullName: user.fullName,
        username: user.username || user.fullName,
        email: user.email,
        role: user.role,
        interest: user.interest,
        profileImage: user.profileImage,
        profilePhoto: user.profileImage,
        profilePhotoPublicId: user.profilePhotoPublicId,
      },
    });
  } catch (err) {
    console.error('[Profile Photo Error]:', err);
    return res.status(500).json({ success: false, message: 'Failed to upload profile photo' });
  }
};

// ==========================================
// 11. POST /api/dashboard/lessons/complete (Interactive Action)
// ==========================================
export const completeLessonAction = async (req, res) => {
  try {
    const userId = req.user._id;
    const { courseSlug } = req.body;

    const course = await Course.findOne({ slug: courseSlug });
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    let progress = await LessonProgress.findOne({ userId, courseId: course._id });
    if (!progress) {
      progress = new LessonProgress({
        userId,
        courseId: course._id,
        courseSlug: course.slug,
        completedLessons: 0,
        totalLessons: course.totalLessons,
      });
    }

    if (progress.completedLessons < progress.totalLessons) {
      progress.completedLessons += 1;
      progress.percentage = Math.round((progress.completedLessons / progress.totalLessons) * 100);
      progress.completed = progress.completedLessons >= progress.totalLessons;
      progress.lastCompletedAt = new Date();
      await progress.save();

      // Update user streak if 0
      await User.findByIdAndUpdate(userId, { $inc: { learningStreak: 1 } });

      // Log activity
      await Activity.create({
        userId,
        type: 'lesson',
        title: `Completed lesson: ${course.title} (Part ${progress.completedLessons})`,
        description: `Advanced your mastery in ${course.category}.`,
        icon: 'CheckCircle',
        link: `/learn-history`,
      });

      // Unlock History Explorer badge if not unlocked
      await Achievement.findOneAndUpdate(
        { userId, badgeId: 'history-explorer', unlocked: false },
        { unlocked: true, unlockedAt: new Date() }
      );
    }

    return res.status(200).json({
      success: true,
      message: 'Lesson completed successfully',
      progress,
    });
  } catch (err) {
    console.error('[Complete Lesson Error]:', err);
    return res.status(500).json({ success: false, message: 'Failed to record lesson completion' });
  }
};

// ==========================================
// 12. POST /api/dashboard/quizzes/submit (Interactive Action)
// ==========================================
export const submitQuizAction = async (req, res) => {
  try {
    const userId = req.user._id;
    const { quizSlug, score = 8, totalQuestions = 10 } = req.body;

    const quiz = await Quiz.findOne({ slug: quizSlug });
    if (!quiz) {
      return res.status(404).json({ success: false, message: 'Quiz not found' });
    }

    const percentage = Math.round((score / totalQuestions) * 100);
    const attempt = await QuizAttempt.create({
      userId,
      quizId: quiz._id,
      quizSlug: quiz.slug,
      quizTitle: quiz.title,
      score,
      totalQuestions,
      percentage,
      passed: percentage >= 60,
    });

    // Log Activity
    await Activity.create({
      userId,
      type: 'quiz',
      title: `Scored ${score}/${totalQuestions} in ${quiz.title}`,
      description: `Tested knowledge in ${quiz.category}.`,
      icon: 'Trophy',
      link: `/quiz-zone`,
    });

    // Unlock Quiz Master badge if score >= 8
    if (score >= 8) {
      await Achievement.findOneAndUpdate(
        { userId, badgeId: 'quiz-master', unlocked: false },
        { unlocked: true, unlockedAt: new Date() }
      );
    }

    return res.status(200).json({
      success: true,
      message: 'Quiz attempt saved successfully',
      attempt,
    });
  } catch (err) {
    console.error('[Quiz Submit Error]:', err);
    return res.status(500).json({ success: false, message: 'Failed to record quiz attempt' });
  }
};

// ==========================================
// 13. POST /api/dashboard/events/:id/register (Interactive Action)
// ==========================================
export const registerEventAction = async (req, res) => {
  try {
    const userId = req.user._id;
    const eventId = req.params.id;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    const existing = await EventRegistration.findOne({ userId, eventId });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Already registered for this event' });
    }

    await EventRegistration.create({
      userId,
      eventId: event._id,
      eventTitle: event.title,
    });

    await Event.findByIdAndUpdate(eventId, {
      $addToSet: { registeredUsers: userId },
    });

    // Log Activity
    await Activity.create({
      userId,
      type: 'event',
      title: `Registered for ${event.title}`,
      description: `Marked calendar for ${event.day} ${event.month}.`,
      icon: 'Calendar',
      link: '/events',
    });

    return res.status(200).json({
      success: true,
      message: 'Successfully registered for event',
    });
  } catch (err) {
    console.error('[Event Register Error]:', err);
    return res.status(500).json({ success: false, message: 'Failed to register for event' });
  }
};

// ==========================================
// 14. GET /api/dashboard/leaderboard
// ==========================================
export const getLeaderboard = async (req, res) => {
  try {
    const currentUserId = req.user?._id;

    // Retrieve genuine registered users, excluding any placeholder test accounts
    const query = {
      email: { $not: /(@bharatverse\.test|@bharatverse\.in)/i },
    };

    const students = await User.find(query).select('fullName username profileImage learningStreak xp createdAt role');

    // Make sure current authenticated user is included in the candidate list if they exist in DB
    if (currentUserId) {
      const userIds = students.map((s) => s._id.toString());
      if (!userIds.includes(currentUserId.toString())) {
        const currentDoc = await User.findById(currentUserId).select('fullName username profileImage learningStreak xp createdAt role');
        if (currentDoc) {
          students.push(currentDoc);
        }
      }
    }

    // Deduplicate user records by unique _id to guarantee no duplicate entries
    const uniqueStudentsMap = new Map();
    for (const student of students) {
      if (student && student._id) {
        uniqueStudentsMap.set(student._id.toString(), student);
      }
    }
    const uniqueStudents = Array.from(uniqueStudentsMap.values());

    const leaderboardData = await Promise.all(
      uniqueStudents.map(async (student) => {
        const lessonProgress = await LessonProgress.find({ userId: student._id });
        const completedLessons = lessonProgress.reduce((sum, p) => sum + (p.completedLessons || 0), 0);
        const quizCount = await QuizAttempt.countDocuments({ userId: student._id });

        // 50 XP per completed lesson topic + 100 XP per quiz attempt
        const progressXP = (completedLessons * 50) + (quizCount * 100);
        const totalXP = Math.max(Number(student.xp) || 0, progressXP);

        // Derive dynamic achievement status based on real XP
        let learnerStatus = 'Novice Explorer';
        if (totalXP >= 1000) learnerStatus = 'Grand Heritage Master';
        else if (totalXP >= 500) learnerStatus = 'Distinguished Scholar';
        else if (totalXP >= 250) learnerStatus = 'Historical Voyager';
        else if (totalXP >= 50) learnerStatus = 'Heritage Seeker';

        return {
          studentId: student._id.toString(),
          fullName: student.fullName || student.username || 'Explorer',
          username: student.username || '',
          profileImage: student.profileImage || '',
          totalXP,
          learningStreak: student.learningStreak || 0,
          status: learnerStatus,
          createdAt: student.createdAt,
          isCurrentUser: currentUserId ? student._id.toString() === currentUserId.toString() : false,
        };
      })
    );

    // Sort descending by XP with deterministic secondary sorting (streak desc, createdAt asc, studentId asc)
    leaderboardData.sort((a, b) => {
      if (b.totalXP !== a.totalXP) {
        return b.totalXP - a.totalXP;
      }
      if ((b.learningStreak || 0) !== (a.learningStreak || 0)) {
        return (b.learningStreak || 0) - (a.learningStreak || 0);
      }
      const timeA = new Date(a.createdAt || 0).getTime();
      const timeB = new Date(b.createdAt || 0).getTime();
      if (timeA !== timeB) {
        return timeA - timeB;
      }
      return a.studentId.localeCompare(b.studentId);
    });

    // Assign standard competition ranks (tied users receive identical rank)
    let currentRank = 1;
    for (let i = 0; i < leaderboardData.length; i++) {
      if (i > 0 && leaderboardData[i].totalXP < leaderboardData[i - 1].totalXP) {
        currentRank = i + 1;
      }
      leaderboardData[i].rank = currentRank;
    }

    // Limit to top 25 users; if authenticated user is further down, ensure they are included
    let ranked = leaderboardData.slice(0, 25);
    const currentUserInList = ranked.some((item) => item.isCurrentUser);
    if (!currentUserInList && currentUserId) {
      const currentUserEntry = leaderboardData.find((item) => item.isCurrentUser);
      if (currentUserEntry) {
        ranked.push(currentUserEntry);
      }
    }

    // Sanitize response: only return public leaderboard information (no email, password, tokens)
    const sanitizedLeaderboard = ranked.map((item) => ({
      studentId: item.studentId,
      fullName: item.fullName,
      username: item.username,
      profileImage: item.profileImage,
      totalXP: item.totalXP,
      learningStreak: item.learningStreak,
      status: item.status,
      rank: item.rank,
      isCurrentUser: item.isCurrentUser,
    }));

    return res.status(200).json({
      success: true,
      count: sanitizedLeaderboard.length,
      leaderboard: sanitizedLeaderboard,
    });
  } catch (err) {
    console.error('[Leaderboard Error]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve leaderboard' });
  }
};

// ==========================================
// 14. GET /api/dashboard/notifications
// ==========================================
export const getNotifications = async (req, res) => {
  try {
    const userId = req.user._id;

    // Check if user has notifications; if not, seed default personalized notifications
    let count = await Notification.countDocuments({ userId });
    if (count === 0) {
      await Notification.insertMany([
        {
          userId,
          title: 'Welcome to BharatVerse!',
          description: 'Your personalized historical learning portal has been prepared.',
          type: 'system',
          isRead: false,
          link: '/dashboard',
        },
        {
          userId,
          title: 'Mauryan Quest Available',
          description: 'Embark on the Emperor Ashoka quest and unlock the Quest Champion badge.',
          type: 'quest',
          isRead: false,
          link: '/bharatquest',
        },
        {
          userId,
          title: 'Vedic Civilization Quiz Ready',
          description: 'Test your knowledge on ancient Indian Vedic traditions and earn 50 XP.',
          type: 'quiz',
          isRead: false,
          link: '/learn-history',
        },
      ]);
    }

    const notifications = await Notification.find({ userId }).sort({ createdAt: -1 });
    const unreadCount = notifications.filter((n) => !n.isRead).length;

    return res.status(200).json({
      success: true,
      unreadCount,
      count: notifications.length,
      notifications,
    });
  } catch (err) {
    console.error('[Notifications Error]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve notifications' });
  }
};

// ==========================================
// 15. PUT /api/dashboard/notifications/read-all
// ==========================================
export const markAllNotificationsAsRead = async (req, res) => {
  try {
    const userId = req.user._id;
    await Notification.updateMany({ userId, isRead: false }, { $set: { isRead: true } });

    return res.status(200).json({
      success: true,
      message: 'All notifications marked as read',
      unreadCount: 0,
    });
  } catch (err) {
    console.error('[Mark All Read Error]:', err);
    return res.status(500).json({ success: false, message: 'Failed to mark notifications as read' });
  }
};

// ==========================================
// 16. PUT /api/dashboard/notifications/:id/read
// ==========================================
export const markNotificationAsRead = async (req, res) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;

    const notification = await Notification.findOneAndUpdate(
      { _id: id, userId },
      { $set: { isRead: true } },
      { new: true }
    );

    if (!notification) {
      return res.status(404).json({ success: false, message: 'Notification not found' });
    }

    const unreadCount = await Notification.countDocuments({ userId, isRead: false });

    return res.status(200).json({
      success: true,
      message: 'Notification marked as read',
      notification,
      unreadCount,
    });
  } catch (err) {
    console.error('[Mark Single Read Error]:', err);
    return res.status(500).json({ success: false, message: 'Failed to update notification' });
  }
};


