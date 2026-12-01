import Monument from '../models/Monument.js';
import { getVerifiedMonumentImage } from '../utils/historicalImageMap.js';

// Sanitize images to ensure verified authentic monument image is always served
const sanitizeMonumentImages = (m) => {
  if (!m) return m;
  const doc = m.toObject ? m.toObject() : { ...m };
  const verifiedImg = getVerifiedMonumentImage(doc.slug || doc.name, doc.category);
  doc.images = [verifiedImg];
  return doc;
};

// GET /api/monuments
export const getMonuments = async (req, res) => {
  try {
    const {
      search,
      category,
      state,
      historicalPeriod,
      region,
      sort,
      page = 1,
      limit = 40,
    } = req.query;

    const query = {};

    // 1. Search filter
    if (search && search.trim() !== '') {
      const s = search.trim();
      query.$or = [
        { name: { $regex: s, $options: 'i' } },
        { city: { $regex: s, $options: 'i' } },
        { state: { $regex: s, $options: 'i' } },
        { description: { $regex: s, $options: 'i' } },
      ];
    }

    // 2. Category filter
    if (category && category !== 'All' && category !== 'All Monuments') {
      query.category = category;
    }

    // 3. State filter
    if (state && state !== 'All' && state !== 'All States') {
      query.state = state;
    }

    // 4. Historical Period filter
    if (historicalPeriod && historicalPeriod !== 'All' && historicalPeriod !== 'All Periods') {
      query.historicalPeriod = historicalPeriod;
    }

    // 5. Region filter
    if (region && region !== 'All') {
      query.region = region;
    }

    // 6. Sorting
    let sortObj = { popularityCount: -1 };
    if (sort === 'rating' || sort === 'Highest Rated') {
      sortObj = { rating: -1, reviewCount: -1 };
    } else if (sort === 'alphabetical' || sort === 'Alphabetical') {
      sortObj = { name: 1 };
    } else if (sort === 'recent' || sort === 'Recently Added') {
      sortObj = { createdAt: -1 };
    } else if (sort === 'popularity' || sort === 'Sort by Popularity') {
      sortObj = { popularityCount: -1, rating: -1 };
    }

    const skip = (parseInt(page, 10) - 1) * parseInt(limit, 10);
    const total = await Monument.countDocuments(query);
    const monuments = await Monument.find(query)
      .sort(sortObj)
      .skip(skip)
      .limit(parseInt(limit, 10));

    return res.status(200).json({
      success: true,
      count: monuments.length,
      total,
      page: parseInt(page, 10),
      totalPages: Math.ceil(total / parseInt(limit, 10)),
      data: monuments.map(sanitizeMonumentImages),
    });
  } catch (err) {
    console.error('[MonumentController - getMonuments Error]:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch monuments catalog',
    });
  }
};

// GET /api/monuments/popular
export const getPopularMonuments = async (req, res) => {
  try {
    const popular = await Monument.find()
      .sort({ popularityCount: -1, rating: -1 })
      .limit(5);

    return res.status(200).json({
      success: true,
      count: popular.length,
      data: popular.map(sanitizeMonumentImages),
    });
  } catch (err) {
    console.error('[MonumentController - getPopularMonuments Error]:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch popular monuments',
    });
  }
};

// GET /api/monuments/featured
export const getFeaturedMonuments = async (req, res) => {
  try {
    const featured = await Monument.find({
      $or: [{ unescoStatus: true }, { rating: { $gte: 4.8 } }],
    })
      .sort({ popularityCount: -1 })
      .limit(8);

    return res.status(200).json({
      success: true,
      count: featured.length,
      data: featured.map(sanitizeMonumentImages),
    });
  } catch (err) {
    console.error('[MonumentController - getFeaturedMonuments Error]:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch featured monuments',
    });
  }
};

// GET /api/monuments/regions
export const getRegions = async (req, res) => {
  try {
    const regions = await Monument.aggregate([
      {
        $group: {
          _id: '$region',
          count: { $sum: 1 },
          states: { $addToSet: '$state' },
        },
      },
      { $sort: { count: -1 } },
    ]);

    return res.status(200).json({
      success: true,
      data: regions,
    });
  } catch (err) {
    console.error('[MonumentController - getRegions Error]:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch regions',
    });
  }
};

// GET /api/monuments/search
export const searchMonuments = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.trim() === '') {
      return res.status(200).json({ success: true, count: 0, data: [] });
    }

    const regex = new RegExp(q.trim(), 'i');
    const results = await Monument.find({
      $or: [{ name: regex }, { city: regex }, { state: regex }],
    })
      .select('name slug city state category images coordinates rating')
      .limit(10);

    return res.status(200).json({
      success: true,
      count: results.length,
      data: results.map(sanitizeMonumentImages),
    });
  } catch (err) {
    console.error('[MonumentController - searchMonuments Error]:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to search monuments',
    });
  }
};

// GET /api/monuments/:id
export const getMonumentById = async (req, res) => {
  try {
    const { id } = req.params;
    let monument = await Monument.findOne({ slug: id.toLowerCase() });
    if (!monument && id.match(/^[0-9a-fA-F]{24}$/)) {
      monument = await Monument.findById(id);
    }

    if (!monument) {
      return res.status(404).json({
        success: false,
        message: 'Monument not found',
      });
    }

    // Nearby monuments in the same state or region
    const nearby = await Monument.find({
      _id: { $ne: monument._id },
      $or: [{ state: monument.state }, { region: monument.region }],
    })
      .select('name slug city state category images rating')
      .limit(4);

    return res.status(200).json({
      success: true,
      data: sanitizeMonumentImages(monument),
      nearby: nearby.map(sanitizeMonumentImages),
    });
  } catch (err) {
    console.error('[MonumentController - getMonumentById Error]:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch monument details',
    });
  }
};
