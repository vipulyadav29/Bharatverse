import bcrypt from 'bcryptjs';
import User, { permittedInterests } from '../models/User.js';
import UserAchievement from '../models/UserAchievement.js';
import Achievement from '../models/Achievement.js';
import UserProgress from '../models/UserProgress.js';
import LearningProgress from '../models/LearningProgress.js';
import LessonProgress from '../models/LessonProgress.js';
import QuizAttempt from '../models/QuizAttempt.js';
import UserExploration from '../models/UserExploration.js';
import QuestProgress from '../models/QuestProgress.js';
import GameStats from '../models/GameStats.js';
import SavedItem from '../models/SavedItem.js';
import Activity from '../models/Activity.js';
import Notification from '../models/Notification.js';

const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;

// Helper: Format User Profile for Settings View
export const formatUserSettings = (user, req) => {
  const userAgent = req.headers['user-agent'] || 'Modern Web Browser';
  let browser = 'Chrome';
  if (userAgent.includes('Firefox')) browser = 'Firefox';
  else if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) browser = 'Safari';
  else if (userAgent.includes('Edg')) browser = 'Microsoft Edge';

  let os = 'Windows 11 / 10';
  if (userAgent.includes('Mac OS')) os = 'macOS';
  else if (userAgent.includes('Linux')) os = 'Linux';
  else if (userAgent.includes('Android')) os = 'Android';
  else if (userAgent.includes('iPhone') || userAgent.includes('iPad')) os = 'iOS';

  const clientIp = req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '127.0.0.1';

  return {
    profile: {
      _id: user._id,
      id: user._id,
      fullName: user.fullName,
      username: user.username || (user.email ? user.email.split('@')[0] : 'explorer'),
      email: user.email,
      role: user.role || 'student',
      isVerified: user.isVerified || false,
      interest: user.interest || 'Indian History',
      interests: user.interests && user.interests.length ? user.interests : [user.interest || 'Indian History'],
      bio: user.bio || 'Exploring the glorious heritage of Bharat.',
      location: user.location || 'India',
      profileImage: user.profileImage || '',
      profilePhoto: user.profileImage || '',
      xp: user.xp || 0,
      learningStreak: user.learningStreak || 0,
      createdAt: user.createdAt,
    },
    preferences: {
      themePreference: user.themePreference || 'dark',
      preferredLanguage: user.preferredLanguage || 'en',
    },
    notifications: {
      learning: user.notificationPreferences?.learning ?? true,
      quizUpdates: user.notificationPreferences?.quizUpdates ?? true,
      quests: user.notificationPreferences?.quests ?? true,
      games: user.notificationPreferences?.games ?? true,
      achievements: user.notificationPreferences?.achievements ?? true,
      email: user.notificationPreferences?.email ?? false,
      browserNotifications: user.notificationPreferences?.browserNotifications ?? false,
    },
    privacy: {
      profileVisibility: user.privacySettings?.profileVisibility || 'public',
      showActivity: user.privacySettings?.showActivity ?? true,
      showStats: user.privacySettings?.showStats ?? true,
    },
    security: {
      hasPassword: Boolean(user.password),
      twoFactorEnabled: false,
      twoFactorStatus: 'unavailable',
      twoFactorNotice: 'Two-Factor Authentication (2FA) is scheduled for the upcoming Enterprise Security release.',
      activeSessions: [
        {
          id: 'current-session',
          device: 'Current Browser Session',
          browser,
          os,
          ip: clientIp.includes('::1') ? '127.0.0.1 (Localhost)' : clientIp,
          isCurrent: true,
          lastActive: new Date().toISOString(),
        },
      ],
    },
  };
};

// ============================================================
// 1. GET /api/settings - Fetch Full Authenticated User Settings
// ============================================================
export const getSettings = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    return res.status(200).json({
      success: true,
      settings: formatUserSettings(user, req),
    });
  } catch (err) {
    console.error('[Settings Error - getSettings]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve user settings' });
  }
};

// ============================================================
// 2. PUT /api/settings/profile - Update Profile Fields
// ============================================================
export const updateProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const { fullName, username, bio, location, interest, interests } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (fullName !== undefined) {
      const trimmed = fullName.trim();
      if (trimmed.length < 3 || trimmed.length > 60) {
        return res.status(400).json({
          success: false,
          message: 'Full name must be between 3 and 60 characters long.',
        });
      }
      user.fullName = trimmed;
    }

    if (username !== undefined) {
      const cleaned = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, '');
      if (cleaned.length < 3) {
        return res.status(400).json({
          success: false,
          message: 'Username must be at least 3 alphanumeric characters or underscores.',
        });
      }
      user.username = cleaned;
    }

    if (bio !== undefined) {
      const trimmedBio = bio.trim();
      if (trimmedBio.length > 300) {
        return res.status(400).json({
          success: false,
          message: 'Bio cannot exceed 300 characters.',
        });
      }
      user.bio = trimmedBio;
    }

    if (location !== undefined) {
      user.location = location.trim();
    }

    if (interest !== undefined) {
      if (!permittedInterests.includes(interest)) {
        return res.status(400).json({
          success: false,
          message: `Interest must be one of: ${permittedInterests.join(', ')}`,
        });
      }
      user.interest = interest;
    }

    if (Array.isArray(interests)) {
      user.interests = interests.filter((i) => permittedInterests.includes(i));
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Profile information updated successfully.',
      user: {
        id: user._id,
        _id: user._id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        bio: user.bio,
        location: user.location,
        interest: user.interest,
        interests: user.interests,
        profileImage: user.profileImage,
        profilePhoto: user.profileImage,
      },
    });
  } catch (err) {
    console.error('[Settings Error - updateProfile]:', err);
    return res.status(500).json({ success: false, message: 'Failed to update profile settings.' });
  }
};

// ============================================================
// 3. PUT /api/settings/preferences - Update Theme & Language
// ============================================================
export const updatePreferences = async (req, res) => {
  try {
    const userId = req.user._id;
    const { themePreference, preferredLanguage } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (themePreference && ['dark', 'light', 'system'].includes(themePreference)) {
      user.themePreference = themePreference;
    }

    if (preferredLanguage && ['en', 'hi'].includes(preferredLanguage)) {
      user.preferredLanguage = preferredLanguage;
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Appearance & language preferences saved successfully.',
      preferences: {
        themePreference: user.themePreference,
        preferredLanguage: user.preferredLanguage,
      },
    });
  } catch (err) {
    console.error('[Settings Error - updatePreferences]:', err);
    return res.status(500).json({ success: false, message: 'Failed to save preferences.' });
  }
};

// ============================================================
// 4. PUT /api/settings/notifications - Update Notification Toggles
// ============================================================
export const updateNotifications = async (req, res) => {
  try {
    const userId = req.user._id;
    const {
      learning,
      quizUpdates,
      quests,
      games,
      achievements,
      email,
      browserNotifications,
    } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const current = user.notificationPreferences || {};

    user.notificationPreferences = {
      learning: learning !== undefined ? Boolean(learning) : current.learning ?? true,
      quizUpdates: quizUpdates !== undefined ? Boolean(quizUpdates) : current.quizUpdates ?? true,
      quests: quests !== undefined ? Boolean(quests) : current.quests ?? true,
      games: games !== undefined ? Boolean(games) : current.games ?? true,
      achievements: achievements !== undefined ? Boolean(achievements) : current.achievements ?? true,
      email: email !== undefined ? Boolean(email) : current.email ?? false,
      browserNotifications:
        browserNotifications !== undefined
          ? Boolean(browserNotifications)
          : current.browserNotifications ?? false,
    };

    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Notification preferences updated successfully.',
      notifications: user.notificationPreferences,
      notificationPreferences: user.notificationPreferences,
    });
  } catch (err) {
    console.error('[Settings Error - updateNotifications]:', err);
    return res.status(500).json({ success: false, message: 'Failed to update notification settings.' });
  }
};

// ============================================================
// 5. PUT /api/settings/privacy - Update Privacy Settings
// ============================================================
export const updatePrivacy = async (req, res) => {
  try {
    const userId = req.user._id;
    const { profileVisibility, showActivity, showStats } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const current = user.privacySettings || {};

    user.privacySettings = {
      profileVisibility:
        profileVisibility && ['public', 'private', 'friends'].includes(profileVisibility)
          ? profileVisibility
          : current.profileVisibility || 'public',
      showActivity: showActivity !== undefined ? Boolean(showActivity) : current.showActivity ?? true,
      showStats: showStats !== undefined ? Boolean(showStats) : current.showStats ?? true,
    };

    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Privacy settings updated successfully.',
      privacy: user.privacySettings,
      privacySettings: user.privacySettings,
    });
  } catch (err) {
    console.error('[Settings Error - updatePrivacy]:', err);
    return res.status(500).json({ success: false, message: 'Failed to update privacy settings.' });
  }
};

// ============================================================
// 6. PUT /api/settings/password - Change Password with Verification
// ============================================================
export const changePassword = async (req, res) => {
  try {
    const userId = req.user._id;
    const { currentPassword, newPassword, confirmPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Current password and new password are required.',
      });
    }

    if (confirmPassword && newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'New password and confirm password do not match.',
      });
    }

    if (!PASSWORD_REGEX.test(newPassword)) {
      return res.status(400).json({
        success: false,
        message:
          'New password must be at least 8 characters long and contain at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special symbol.',
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Verify current password with bcrypt
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        field: 'currentPassword',
        message: 'Incorrect current password. Please verify and try again.',
      });
    }

    // Prevent reusing identical password
    const isSame = await bcrypt.compare(newPassword, user.password);
    if (isSame) {
      return res.status(400).json({
        success: false,
        field: 'newPassword',
        message: 'New password cannot be identical to your current password.',
      });
    }

    // Hash and persist new password
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Password changed successfully. Your account is secured.',
    });
  } catch (err) {
    console.error('[Settings Error - changePassword]:', err);
    return res.status(500).json({ success: false, message: 'Failed to change password.' });
  }
};

// ============================================================
// 7. GET /api/settings/export - Export User Data (JSON or CSV)
// ============================================================
export const exportUserData = async (req, res) => {
  try {
    const userId = req.user._id;
    const { type = 'full', format = 'json' } = req.query;

    const [
      user,
      userProgress,
      learningProgress,
      lessonProgress,
      quizAttempts,
      userAchievements,
      exploration,
      gameStats,
      savedItems,
    ] = await Promise.all([
      User.findById(userId).select('-password'),
      UserProgress.findOne({ userId }),
      LearningProgress.findOne({ userId }),
      LessonProgress.find({ userId }),
      QuizAttempt.find({ userId }),
      UserAchievement.find({ userId }),
      UserExploration.findOne({ userId }),
      GameStats.findOne({ userId }),
      SavedItem.find({ userId }),
    ]);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');

    if (type === 'learning') {
      if (format === 'csv') {
        const rows = [
          ['Topic/Lesson ID', 'Status', 'Date'],
          ...(userProgress?.completedTopics || []).map((t) => [t, 'Completed', userProgress.lastActiveDate || '']),
          ...lessonProgress.map((l) => [l.lessonId || l.topicId, l.completed ? 'Completed' : 'In Progress', l.updatedAt || '']),
        ];
        const csvContent = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="bharatverse_learning_${timestamp}.csv"`);
        return res.send(csvContent);
      }

      return res.status(200).json({
        exportType: 'learning',
        exportedAt: new Date().toISOString(),
        user: { fullName: user.fullName, email: user.email },
        completedTopics: userProgress?.completedTopics || [],
        exploredPeriods: userProgress?.exploredPeriods || [],
        learningStreak: userProgress?.learningStreak || 0,
        activeModules: learningProgress?.activeModules || [],
        lessonRecords: lessonProgress,
      });
    }

    if (type === 'games') {
      if (format === 'csv') {
        const rows = [
          ['Metric', 'Value'],
          ['Total Games Played', gameStats?.totalGames || 0],
          ['Games Won', gameStats?.gamesWon || 0],
          ['Chaturanga Wins', gameStats?.chaturangaWins || 0],
          ['Pachisi Wins', gameStats?.pachisiWins || 0],
          ['Moksha Patam Wins', gameStats?.mokshaPatamWins || 0],
          ['Best Win Streak', gameStats?.bestStreak || 0],
          ['Total Points', gameStats?.totalPoints || 0],
        ];
        const csvContent = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="bharatverse_games_${timestamp}.csv"`);
        return res.send(csvContent);
      }

      return res.status(200).json({
        exportType: 'games',
        exportedAt: new Date().toISOString(),
        user: { fullName: user.fullName, email: user.email },
        statistics: {
          totalGames: gameStats?.totalGames || 0,
          gamesWon: gameStats?.gamesWon || 0,
          chaturangaWins: gameStats?.chaturangaWins || 0,
          pachisiWins: gameStats?.pachisiWins || 0,
          mokshaPatamWins: gameStats?.mokshaPatamWins || 0,
          bestStreak: gameStats?.bestStreak || 0,
          totalPoints: gameStats?.totalPoints || 0,
        },
      });
    }

    // Default: Full export
    const fullPayload = {
      platform: 'BharatVerse Heritage Learning Platform',
      exportType: 'full',
      exportVersion: '2.0',
      exportedAt: new Date().toISOString(),
      user: {
        id: user._id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        role: user.role,
        bio: user.bio,
        location: user.location,
        interest: user.interest,
        interests: user.interests,
        xp: user.xp,
        learningStreak: user.learningStreak,
        createdAt: user.createdAt,
      },
      progress: {
        completedTopics: userProgress?.completedTopics || [],
        exploredPeriods: userProgress?.exploredPeriods || [],
        learningStreak: userProgress?.learningStreak || 0,
        totalScore: userProgress?.totalScore || 0,
      },
      quizzes: quizAttempts.map((q) => ({
        quizTitle: q.quizTitle,
        category: q.category,
        score: q.score,
        percentage: q.percentage,
        passed: q.passed,
        attemptedAt: q.attemptedAt,
      })),
      achievements: userAchievements.map((a) => ({
        name: a.name,
        category: a.category,
        points: a.points,
        isUnlocked: a.isUnlocked,
        progress: a.progress,
        target: a.target,
        unlockedAt: a.unlockedAt,
      })),
      exploration: {
        visitedMonumentsCount: exploration?.visitedMonuments?.length || 0,
        favouriteMonumentsCount: exploration?.favouriteMonuments?.length || 0,
        regionsExplored: exploration?.regionsExplored || [],
      },
      games: {
        totalGames: gameStats?.totalGames || 0,
        gamesWon: gameStats?.gamesWon || 0,
        chaturangaWins: gameStats?.chaturangaWins || 0,
        pachisiWins: gameStats?.pachisiWins || 0,
        mokshaPatamWins: gameStats?.mokshaPatamWins || 0,
      },
      savedItemsCount: savedItems.length,
    };

    if (format === 'csv') {
      const rows = [
        ['Section', 'Item', 'Value'],
        ['Profile', 'Full Name', user.fullName],
        ['Profile', 'Username', user.username],
        ['Profile', 'Email', user.email],
        ['Profile', 'Total XP', user.xp],
        ['Learning', 'Completed Topics Count', (userProgress?.completedTopics || []).length],
        ['Quizzes', 'Total Attempts', quizAttempts.length],
        ['Achievements', 'Unlocked Count', userAchievements.filter((a) => a.isUnlocked).length],
        ['Games', 'Total Matches Played', gameStats?.totalGames || 0],
        ['Games', 'Total Games Won', gameStats?.gamesWon || 0],
      ];
      const csvContent = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', `attachment; filename="bharatverse_full_data_${timestamp}.csv"`);
      return res.send(csvContent);
    }

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename="bharatverse_user_data_${timestamp}.json"`);
    return res.status(200).json(fullPayload);
  } catch (err) {
    console.error('[Settings Error - exportUserData]:', err);
    return res.status(500).json({ success: false, message: 'Failed to export user data.' });
  }
};

// ============================================================
// 8. POST /api/settings/logout-all - Invalidate Active Sessions
// ============================================================
export const logoutAllSessions = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.sessionVersion = (user.sessionVersion || 1) + 1;
    await user.save();

    res.clearCookie('token');

    return res.status(200).json({
      success: true,
      message: 'All active sessions have been terminated. You will need to log in again.',
    });
  } catch (err) {
    console.error('[Settings Error - logoutAllSessions]:', err);
    return res.status(500).json({ success: false, message: 'Failed to terminate sessions.' });
  }
};

// ============================================================
// 9. DELETE /api/settings/account - Delete Account with Password
// ============================================================
export const deleteAccount = async (req, res) => {
  try {
    const userId = req.user._id;
    const { password, confirmationText } = req.body;

    if (confirmationText !== 'DELETE') {
      return res.status(400).json({
        success: false,
        message: 'Please type DELETE in capital letters to confirm account deletion.',
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // If local account, verify password
    if (user.authProvider === 'local' && user.password) {
      if (!password) {
        return res.status(400).json({
          success: false,
          field: 'password',
          message: 'Password confirmation is required to delete your account.',
        });
      }
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({
          success: false,
          field: 'password',
          message: 'Incorrect password. Account deletion cancelled.',
        });
      }
    }

    // Safely remove associated user records
    await Promise.all([
      UserAchievement.deleteMany({ userId }),
      Achievement.deleteMany({ userId }),
      UserProgress.deleteMany({ userId }),
      LearningProgress.deleteMany({ userId }),
      LessonProgress.deleteMany({ userId }),
      QuizAttempt.deleteMany({ userId }),
      UserExploration.deleteMany({ userId }),
      QuestProgress.deleteMany({ $or: [{ user: userId }, { userId }] }),
      GameStats.deleteMany({ userId }),
      SavedItem.deleteMany({ userId }),
      Activity.deleteMany({ userId }),
      Notification.deleteMany({ userId }),
      User.findByIdAndDelete(userId),
    ]);

    res.clearCookie('token');

    return res.status(200).json({
      success: true,
      message: 'Your BharatVerse account and all associated heritage progress have been permanently deleted.',
    });
  } catch (err) {
    console.error('[Settings Error - deleteAccount]:', err);
    return res.status(500).json({ success: false, message: 'Failed to delete account.' });
  }
};
