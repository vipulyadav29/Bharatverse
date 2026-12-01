import UserExploration from '../models/UserExploration.js';
import Monument from '../models/Monument.js';
import LearningProgress from '../models/LearningProgress.js';
import Activity from '../models/Activity.js';
import Achievement from '../models/Achievement.js';

// Helper to get or create UserExploration record
const getOrCreateExploration = async (userId) => {
  let exploration = await UserExploration.findOne({ userId });
  if (!exploration) {
    exploration = await UserExploration.create({
      userId,
      favouriteMonuments: [],
      visitedMonuments: [],
      regionsExplored: [],
    });
  }
  return exploration;
};

// GET /api/exploration/me
export const getMyExploration = async (req, res) => {
  try {
    const userId = req.user._id;
    const exploration = await getOrCreateExploration(userId);

    await exploration.populate([
      { path: 'favouriteMonuments', select: 'name slug city state category images rating coordinates' },
      { path: 'visitedMonuments.monumentId', select: 'name slug city state category images rating region' },
    ]);

    const totalMonuments = await Monument.countDocuments();
    const visitedCount = exploration.visitedMonuments.length;
    const favouritesCount = exploration.favouriteMonuments.length;
    const regionsCount = exploration.regionsExplored.length;
    const completionPercentage = totalMonuments > 0 ? Math.min(100, Math.round((visitedCount / totalMonuments) * 100)) : 0;

    return res.status(200).json({
      success: true,
      data: {
        favouriteMonuments: exploration.favouriteMonuments,
        visitedMonuments: exploration.visitedMonuments,
        regionsExplored: exploration.regionsExplored,
        stats: {
          totalMonuments,
          totalExplored: visitedCount,
          totalVisited: visitedCount,
          totalFavourites: favouritesCount,
          regionsExploredCount: regionsCount,
          completionPercentage,
        },
      },
    });
  } catch (err) {
    console.error('[ExplorationController - getMyExploration Error]:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch user exploration record',
    });
  }
};

// GET /api/exploration/favourites
export const getFavourites = async (req, res) => {
  try {
    const userId = req.user._id;
    const exploration = await getOrCreateExploration(userId);
    await exploration.populate('favouriteMonuments');

    return res.status(200).json({
      success: true,
      count: exploration.favouriteMonuments.length,
      data: exploration.favouriteMonuments,
    });
  } catch (err) {
    console.error('[ExplorationController - getFavourites Error]:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch favourites',
    });
  }
};

// POST /api/exploration/favourites/:monumentId
export const addFavourite = async (req, res) => {
  try {
    const userId = req.user._id;
    const { monumentId } = req.params;

    let monument = await Monument.findById(monumentId);
    if (!monument && monumentId) {
      monument = await Monument.findOne({ slug: monumentId.toLowerCase() });
    }

    if (!monument) {
      return res.status(404).json({
        success: false,
        message: 'Monument not found',
      });
    }

    const exploration = await getOrCreateExploration(userId);
    const mIdStr = monument._id.toString();

    const isFav = exploration.favouriteMonuments.some((id) => id.toString() === mIdStr);
    if (!isFav) {
      exploration.favouriteMonuments.push(monument._id);
      exploration.lastExploredAt = new Date();
      await exploration.save();

      // Increment popularity
      monument.popularityCount = (monument.popularityCount || 0) + 1;
      await monument.save();
    }

    return res.status(200).json({
      success: true,
      message: `Added ${monument.name} to favourites`,
      favouriteIds: exploration.favouriteMonuments,
    });
  } catch (err) {
    console.error('[ExplorationController - addFavourite Error]:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to add favourite',
    });
  }
};

// DELETE /api/exploration/favourites/:monumentId
export const removeFavourite = async (req, res) => {
  try {
    const userId = req.user._id;
    const { monumentId } = req.params;

    let monument = await Monument.findById(monumentId);
    if (!monument && monumentId) {
      monument = await Monument.findOne({ slug: monumentId.toLowerCase() });
    }

    if (!monument) {
      return res.status(404).json({
        success: false,
        message: 'Monument not found',
      });
    }

    const exploration = await getOrCreateExploration(userId);
    const mIdStr = monument._id.toString();

    exploration.favouriteMonuments = exploration.favouriteMonuments.filter(
      (id) => id.toString() !== mIdStr
    );
    await exploration.save();

    // Decrement popularity safely
    if (monument.popularityCount > 0) {
      monument.popularityCount -= 1;
      await monument.save();
    }

    return res.status(200).json({
      success: true,
      message: `Removed ${monument.name} from favourites`,
      favouriteIds: exploration.favouriteMonuments,
    });
  } catch (err) {
    console.error('[ExplorationController - removeFavourite Error]:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to remove favourite',
    });
  }
};

// POST /api/exploration/visited/:monumentId
export const markVisited = async (req, res) => {
  try {
    const userId = req.user._id;
    const { monumentId } = req.params;
    const { notes } = req.body || {};

    let monument = await Monument.findById(monumentId);
    if (!monument && monumentId) {
      monument = await Monument.findOne({ slug: monumentId.toLowerCase() });
    }

    if (!monument) {
      return res.status(404).json({
        success: false,
        message: 'Monument not found',
      });
    }

    const exploration = await getOrCreateExploration(userId);
    const mIdStr = monument._id.toString();

    const existingIndex = exploration.visitedMonuments.findIndex(
      (v) => v.monumentId && v.monumentId.toString() === mIdStr
    );

    if (existingIndex === -1) {
      exploration.visitedMonuments.push({
        monumentId: monument._id,
        visitedAt: new Date(),
        notes: notes || '',
      });

      if (monument.region && !exploration.regionsExplored.includes(monument.region)) {
        exploration.regionsExplored.push(monument.region);
      }

      exploration.lastExploredAt = new Date();
      await exploration.save();

      // Award +50 XP in LearningProgress
      await LearningProgress.findOneAndUpdate(
        { userId },
        { $inc: { totalXP: 50, questsCompleted: 1 } },
        { upsert: true }
      );

      // Log activity
      try {
        await Activity.create({
          userId,
          type: 'Monument Visited',
          title: `Explored ${monument.name}`,
          detail: `Visited ${monument.city}, ${monument.state}.`,
          category: 'Exploration',
        });
      } catch (_actErr) {}

      // Check achievement: "culture-seeker" (if visited >= 5 or explored cultural monuments)
      if (exploration.visitedMonuments.length >= 5) {
        let badge = await Achievement.findOne({ userId, badgeId: 'culture-seeker' });
        if (badge && !badge.unlocked) {
          badge.unlocked = true;
          badge.unlockedAt = new Date();
          await badge.save();
        }
      }
    }

    const totalMonuments = await Monument.countDocuments();
    const visitedCount = exploration.visitedMonuments.length;
    const completionPercentage = totalMonuments > 0 ? Math.min(100, Math.round((visitedCount / totalMonuments) * 100)) : 0;

    return res.status(200).json({
      success: true,
      message: `Marked ${monument.name} as visited`,
      data: {
        visitedMonuments: exploration.visitedMonuments,
        stats: {
          totalExplored: visitedCount,
          totalVisited: visitedCount,
          totalFavourites: exploration.favouriteMonuments.length,
          regionsExploredCount: exploration.regionsExplored.length,
          completionPercentage,
        },
      },
    });
  } catch (err) {
    console.error('[ExplorationController - markVisited Error]:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to record visited monument',
    });
  }
};

// GET /api/exploration/progress
export const getExplorationProgress = async (req, res) => {
  try {
    const userId = req.user._id;
    const exploration = await getOrCreateExploration(userId);

    const totalMonuments = await Monument.countDocuments();
    const visitedCount = exploration.visitedMonuments.length;
    const favouritesCount = exploration.favouriteMonuments.length;
    const regionsCount = exploration.regionsExplored.length;
    const completionPercentage = totalMonuments > 0 ? Math.min(100, Math.round((visitedCount / totalMonuments) * 100)) : 0;

    return res.status(200).json({
      success: true,
      data: {
        totalMonuments,
        totalExplored: visitedCount,
        totalVisited: visitedCount,
        totalFavourites: favouritesCount,
        regionsExplored: exploration.regionsExplored,
        regionsExploredCount: regionsCount,
        completionPercentage,
      },
    });
  } catch (err) {
    console.error('[ExplorationController - getExplorationProgress Error]:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch exploration progress',
    });
  }
};
