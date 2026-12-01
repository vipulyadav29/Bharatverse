import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Achievement from '../models/Achievement.js';
import Activity from '../models/Activity.js';
import SavedItem from '../models/SavedItem.js';
import QuestProgress from '../models/QuestProgress.js';
import UserExploration from '../models/UserExploration.js';
import GameStats from '../models/GameStats.js';
import Civilization from '../models/Civilization.js';
import LessonProgress from '../models/LessonProgress.js';
import QuizAttempt from '../models/QuizAttempt.js';
import { saveProfileImage, deleteProfileImage } from '../config/cloudinary.js';

const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;

// Helper: Sanitize User Document
export const sanitizeUserProfile = (user) => {
  if (!user) return null;
  return {
    _id: user._id,
    id: user._id,
    fullName: user.fullName,
    username: user.username || (user.email ? user.email.split('@')[0] : 'Explorer'),
    email: user.email,
    role: user.role || 'student',
    isVerified: user.isVerified || false,
    interest: user.interest,
    interests: user.interests && user.interests.length ? user.interests : [user.interest || 'Indian History'],
    bio: user.bio || 'Exploring the glorious heritage of Bharat.',
    location: user.location || 'India',
    profileImage: user.profileImage || '',
    profilePhoto: user.profileImage || '', // Alias for navbar/components
    xp: user.xp || 0,
    learningStreak: user.learningStreak || 0,
    preferredLanguage: user.preferredLanguage || 'en',
    themePreference: user.themePreference || 'dark',
    notificationPreferences: user.notificationPreferences || {
      learning: true,
      achievements: true,
      quests: true,
      games: true,
      email: false,
    },
    privacySettings: user.privacySettings || {
      profileVisibility: 'public',
      showActivity: true,
      showStats: true,
    },
    createdAt: user.createdAt,
    termsAcceptedAt: user.termsAcceptedAt,
  };
};

// ============================================================
// 1. GET /api/profile/me
// ============================================================
export const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    return res.status(200).json({
      success: true,
      user: sanitizeUserProfile(user),
    });
  } catch (err) {
    console.error('[Profile Error - getMyProfile]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve profile' });
  }
};

// ============================================================
// 2. PUT /api/profile/me
// ============================================================
export const updateMyProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const { fullName, bio, location, interests, interest, username } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Input Validation
    if (fullName !== undefined) {
      const trimmed = fullName.trim();
      if (trimmed.length < 3 || trimmed.length > 60) {
        return res.status(400).json({ success: false, message: 'Full name must be between 3 and 60 characters' });
      }
      user.fullName = trimmed;
    }

    if (username !== undefined) {
      user.username = username.trim().toLowerCase().replace(/[^a-z0-9_]/g, '');
    }

    if (bio !== undefined) {
      if (bio.length > 300) {
        return res.status(400).json({ success: false, message: 'Bio cannot exceed 300 characters' });
      }
      user.bio = bio.trim();
    }

    if (location !== undefined) {
      user.location = location.trim();
    }

    if (interest !== undefined && interest) {
      user.interest = interest;
    }

    if (Array.isArray(interests)) {
      user.interests = interests;
    }

    await user.save();

    // Log Activity
    try {
      await Activity.create({
        userId,
        type: 'lesson',
        title: 'Updated Profile Information',
        description: 'Refined personal biography and heritage interests.',
        icon: 'CheckCircle',
        link: '/profile',
      });
    } catch (_actErr) {
      // non-critical
    }

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user: sanitizeUserProfile(user),
    });
  } catch (err) {
    console.error('[Profile Error - updateMyProfile]:', err);
    return res.status(500).json({ success: false, message: 'Failed to update profile' });
  }
};

// ============================================================
// 3. POST /api/profile/upload-photo
// ============================================================
export const uploadProfilePhoto = async (req, res) => {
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

    // Save image to Cloudinary (or local storage if Cloudinary is unconfigured)
    const result = await saveProfileImage(req.file);

    user.profileImage = result.url;
    user.profilePhotoPublicId = result.publicId;
    await user.save();

    // After new image is saved, clean up previous image
    if (oldPublicId || oldUrl) {
      await deleteProfileImage(oldPublicId, oldUrl);
    }

    // Record Activity
    try {
      await Activity.create({
        userId,
        type: 'lesson',
        title: 'Updated Profile Picture',
        description: 'Uploaded a new visual portrait to BharatVerse.',
        icon: 'Award',
        link: '/profile',
      });
    } catch (_actErr) {}

    return res.status(200).json({
      success: true,
      message: 'Profile photo uploaded successfully',
      photoUrl: user.profileImage,
      user: sanitizeUserProfile(user),
    });
  } catch (err) {
    console.error('[Profile Error - uploadProfilePhoto]:', err);
    return res.status(500).json({ success: false, message: 'Failed to upload photo' });
  }
};

// ============================================================
// 4. DELETE /api/profile/photo
// ============================================================
export const removeProfilePhoto = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const oldPublicId = user.profilePhotoPublicId;
    const oldUrl = user.profileImage;

    user.profileImage = '';
    user.profilePhotoPublicId = '';
    await user.save();

    if (oldPublicId || oldUrl) {
      await deleteProfileImage(oldPublicId, oldUrl);
    }

    return res.status(200).json({
      success: true,
      message: 'Profile photo removed',
      user: sanitizeUserProfile(user),
    });
  } catch (err) {
    console.error('[Profile Error - removeProfilePhoto]:', err);
    return res.status(500).json({ success: false, message: 'Failed to remove photo' });
  }
};

// ============================================================
// 5. PUT /api/profile/change-password
// ============================================================
export const changePassword = async (req, res) => {
  try {
    const userId = req.user._id;
    const { currentPassword, newPassword, confirmPassword } = req.body;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({ success: false, message: 'All password fields are required' });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({ success: false, message: 'New password and confirmation do not match' });
    }

    if (!PASSWORD_REGEX.test(newPassword)) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 8 characters and contain uppercase, lowercase, number, and special character',
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Current password is incorrect' });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Password changed successfully',
    });
  } catch (err) {
    console.error('[Profile Error - changePassword]:', err);
    return res.status(500).json({ success: false, message: 'Failed to change password' });
  }
};

// ============================================================
// 6. GET /api/profile/statistics
// ============================================================
export const getProfileStatistics = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId);

    const [questCount, monumentCount, badgesCount, higherXpCount] = await Promise.all([
      QuestProgress.countDocuments({ userId, completed: true }),
      UserExploration.countDocuments({ userId, visited: true }),
      Achievement.countDocuments({ userId, unlocked: true }),
      User.countDocuments({ xp: { $gt: user?.xp || 0 } }),
    ]);

    const totalXP = user?.xp || 0;
    const levelNumber = Math.max(1, Math.floor(totalXP / 100) + 1);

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
    const levelTitle = levelTitles[Math.min(levelNumber - 1, levelTitles.length - 1)];

    return res.status(200).json({
      success: true,
      statistics: {
        level: levelNumber,
        levelTitle,
        questsCompleted: questCount,
        monumentsExplored: monumentCount,
        badgesEarned: badgesCount,
        globalRank: higherXpCount + 1,
        totalXP,
        learningStreak: user?.learningStreak || 0,
      },
    });
  } catch (err) {
    console.error('[Profile Error - getProfileStatistics]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve statistics' });
  }
};

// ============================================================
// 7. GET /api/profile/achievements
// ============================================================
export const getProfileAchievements = async (req, res) => {
  try {
    const userId = req.user._id;
    const badges = await Achievement.find({ userId }).sort({ unlocked: -1, unlockedAt: -1, createdAt: 1 });

    const unlockedCount = badges.filter((b) => b.unlocked).length;

    return res.status(200).json({
      success: true,
      totalBadges: badges.length,
      unlockedCount,
      achievements: badges,
    });
  } catch (err) {
    console.error('[Profile Error - getProfileAchievements]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve achievements' });
  }
};

// ============================================================
// 8. GET /api/profile/activity
// ============================================================
export const getProfileActivity = async (req, res) => {
  try {
    const userId = req.user._id;
    let activities = await Activity.find({ userId }).sort({ createdAt: -1 }).limit(20);

    // If activities collection has few records, backfill with real user records
    if (activities.length === 0) {
      const synth = [];
      const recentQuests = await QuestProgress.find({ userId, completed: true }).populate('questId', 'title').limit(5);
      recentQuests.forEach((q) => {
        synth.push({
          _id: q._id,
          type: 'quest',
          title: `Completed Quest: ${q.questId?.title || 'Ancient Challenge'}`,
          description: `Mastered all stages and earned ${q.score || 100} XP.`,
          icon: 'Trophy',
          link: '/bharatquest',
          createdAt: q.completedAt || q.updatedAt,
        });
      });

      const recentQuiz = await QuizAttempt.find({ userId }).sort({ createdAt: -1 }).limit(5);
      recentQuiz.forEach((qz) => {
        synth.push({
          _id: qz._id,
          type: 'quiz',
          title: `Completed Heritage Quiz (${qz.percentage}%)`,
          description: `Scored ${qz.score} points on history examination.`,
          icon: 'CheckCircle',
          link: '/learn-history',
          createdAt: qz.createdAt,
        });
      });

      synth.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      activities = synth;
    }

    return res.status(200).json({
      success: true,
      count: activities.length,
      activities,
    });
  } catch (err) {
    console.error('[Profile Error - getProfileActivity]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve activity' });
  }
};

// ============================================================
// 9. GET /api/profile/learning-progress
// ============================================================
export const getProfileLearningProgress = async (req, res) => {
  try {
    const userId = req.user._id;

    const [lessonsCompleted, quizzesCompleted, questsCompleted, civRecord, gameStats] = await Promise.all([
      LessonProgress.countDocuments({ userId, completed: true }),
      QuizAttempt.countDocuments({ userId }),
      QuestProgress.countDocuments({ userId, completed: true }),
      Civilization.findOne({ userId }),
      GameStats.findOne({ userId }),
    ]);

    // Calculate module percentages
    const historyPct = Math.min(100, Math.round((lessonsCompleted / 10) * 100) || 20);
    const monumentPct = Math.min(100, Math.round((quizzesCompleted / 8) * 100) || 15);
    const questPct = Math.min(100, Math.round((questsCompleted / 6) * 100) || 10);
    const culturecraftPct = civRecord ? Math.min(100, Math.round((civRecord.resources.food / 1000) * 100) || 45) : 0;
    const gamesPct = gameStats ? Math.min(100, (gameStats.totalGames || 0) * 10) : 0;

    return res.status(200).json({
      success: true,
      modules: [
        {
          id: 'ancient-history',
          category: 'Ancient History',
          icon: 'BookOpen',
          percentage: historyPct,
          details: `${lessonsCompleted} topics studied`,
          color: '#F5B942',
        },
        {
          id: 'indian-monuments',
          category: 'Indian Monuments',
          icon: 'Landmark',
          percentage: monumentPct,
          details: `${monumentPct}% architectural immersion`,
          color: '#3B82F6',
        },
        {
          id: 'bharat-quests',
          category: 'BharatQuest Adventures',
          icon: 'Compass',
          percentage: questPct,
          details: `${questsCompleted} historical quests completed`,
          color: '#10B981',
        },
        {
          id: 'culturecraft',
          category: 'CultureCraft Empires',
          icon: 'Crown',
          percentage: culturecraftPct,
          details: civRecord ? `${civRecord.civilizationName} active` : 'Empire awaiting founding',
          color: '#A855F7',
        },
        {
          id: 'traditional-games',
          category: 'Traditional Games Mastery',
          icon: 'Gamepad2',
          percentage: gamesPct,
          details: `${gameStats?.gamesWon || 0} victories recorded`,
          color: '#F97316',
        },
      ],
    });
  } catch (err) {
    console.error('[Profile Error - getProfileLearningProgress]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve learning progress' });
  }
};

// ============================================================
// 10. GET & POST & DELETE /api/profile/saved-items
// ============================================================
export const getSavedItems = async (req, res) => {
  try {
    const userId = req.user._id;
    const { category, type } = req.query;

    const filter = { userId };
    if (category && category !== 'all') filter.category = category;
    if (type && type !== 'all') filter.itemType = type;

    const items = await SavedItem.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: items.length,
      savedItems: items,
    });
  } catch (err) {
    console.error('[Profile Error - getSavedItems]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve saved items' });
  }
};

export const addSavedItem = async (req, res) => {
  try {
    const userId = req.user._id;
    const { itemType, itemId, title, description, image, link, category } = req.body;

    if (!itemType || !itemId || !title) {
      return res.status(400).json({ success: false, message: 'Item type, item ID, and title are required' });
    }

    const saved = await SavedItem.findOneAndUpdate(
      { userId, itemType, itemId },
      {
        $set: {
          title,
          description: description || '',
          image: image || '/assets/card-learn-history-clean.png',
          link: link || '/dashboard',
          category: category || 'General Heritage',
        },
      },
      { upsert: true, new: true }
    );

    return res.status(201).json({
      success: true,
      message: 'Item saved successfully to your heritage collection',
      savedItem: saved,
    });
  } catch (err) {
    console.error('[Profile Error - addSavedItem]:', err);
    return res.status(500).json({ success: false, message: 'Failed to save item' });
  }
};

export const removeSavedItem = async (req, res) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;

    const deleted = await SavedItem.findOneAndDelete({ _id: id, userId });
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Saved item not found or unauthorized' });
    }

    return res.status(200).json({
      success: true,
      message: 'Item removed from saved items',
    });
  } catch (err) {
    console.error('[Profile Error - removeSavedItem]:', err);
    return res.status(500).json({ success: false, message: 'Failed to remove saved item' });
  }
};

// ============================================================
// 11. GET & PUT /api/profile/settings
// ============================================================
export const getProfileSettings = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    return res.status(200).json({
      success: true,
      settings: {
        preferredLanguage: user.preferredLanguage || 'en',
        themePreference: user.themePreference || 'dark',
        notificationPreferences: user.notificationPreferences || {
          learning: true,
          achievements: true,
          quests: true,
          games: true,
          email: false,
        },
        privacySettings: user.privacySettings || {
          profileVisibility: 'public',
          showActivity: true,
          showStats: true,
        },
      },
    });
  } catch (err) {
    console.error('[Profile Error - getProfileSettings]:', err);
    return res.status(500).json({ success: false, message: 'Failed to retrieve settings' });
  }
};

export const updateProfileSettings = async (req, res) => {
  try {
    const userId = req.user._id;
    const { preferredLanguage, themePreference, notificationPreferences, privacySettings } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (preferredLanguage && ['en', 'hi'].includes(preferredLanguage)) {
      user.preferredLanguage = preferredLanguage;
    }

    if (themePreference && ['dark', 'light', 'system'].includes(themePreference)) {
      user.themePreference = themePreference;
    }

    if (notificationPreferences && typeof notificationPreferences === 'object') {
      user.notificationPreferences = {
        ...user.notificationPreferences,
        ...notificationPreferences,
      };
    }

    if (privacySettings && typeof privacySettings === 'object') {
      user.privacySettings = {
        ...user.privacySettings,
        ...privacySettings,
      };
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Account preferences updated successfully',
      settings: {
        preferredLanguage: user.preferredLanguage,
        themePreference: user.themePreference,
        notificationPreferences: user.notificationPreferences,
        privacySettings: user.privacySettings,
      },
    });
  } catch (err) {
    console.error('[Profile Error - updateProfileSettings]:', err);
    return res.status(500).json({ success: false, message: 'Failed to update settings' });
  }
};
