import HistoricalPeriod from '../models/HistoricalPeriod.js';
import HistoryTopic from '../models/HistoryTopic.js';
import HistoryStory from '../models/HistoryStory.js';
import SavedItem from '../models/SavedItem.js';
import QuizAttempt from '../models/QuizAttempt.js';
import LearningProgress from '../models/LearningProgress.js';
import Activity from '../models/Activity.js';
import Achievement from '../models/Achievement.js';
import { historicalDetailsCatalog, normalizePeriodSlug } from '../utils/historicalDetailsCatalog.js';

const defaultTimelineList = [
  { order: 1, title: 'Indus Valley Civilization', slug: 'indus-valley-civilization', periodId: 'indus-valley', dateRange: '3300–1300 BCE', era: 'Bronze Age Urbanization', image: '/assets/topics/indus-valley-civilization.jpg', description: 'Advanced town planning, baked-brick architecture, maritime dockyards at Lothal, and sanitation engineering.' },
  { order: 2, title: 'Vedic Period', slug: 'vedic-period', periodId: 'vedic-period', dateRange: '1500–600 BCE', era: 'Iron Age & Sacred Literature', image: '/assets/topics/indian-culture-traditions.jpg', description: 'Composition of the four Vedas, Upanishads, early democratic assemblies (Sabha and Samiti), and Sanskrit philosophy.' },
  { order: 3, title: 'Mahajanapadas & Magadha', slug: 'mahajanapadas', periodId: 'mahajanapadas', dateRange: '600–321 BCE', era: 'Second Urbanization & Spiritual Renunciation', image: '/assets/monument-mahabodhi.jpg', description: 'Rise of sixteen great states, the republican Vajji confederacy, life of Gautama Buddha and Mahavira, and Magadhan rise.' },
  { order: 4, title: 'Maurya Empire', slug: 'maurya-empire', periodId: 'maurya-empire', dateRange: '322–185 BCE', era: 'Pan-Subcontinental Unification & Dhamma', image: '/assets/topics/famous-indian-rulers.jpg', description: 'Chandragupta Maurya, Chanakya’s Arthashastra, and Emperor Ashoka’s Edicts of peace and Dharma transmission.' },
  { order: 5, title: 'Gupta Empire (Golden Age)', slug: 'gupta-empire', periodId: 'gupta-empire', dateRange: '320–550 CE', era: 'Classical Golden Age of Arts & Sciences', image: '/assets/scientist-aryabhata.jpg', description: 'Aryabhata’s trigonometry and zero, Kalidasa’s poetry, Nalanda University, Ajanta Caves, and metallurgic triumphs.' },
  { order: 6, title: 'Delhi Sultanate', slug: 'delhi-sultanate', periodId: 'delhi-sultanate', dateRange: '1206–1526 CE', era: 'Indo-Islamic Architecture & Administration', image: '/assets/monument-qutb-minar.jpg', description: 'Qutb Minar, Amir Khusrau’s musical synthesis, market economic reforms, and sovereign reign of Razia Sultan.' },
  { order: 7, title: 'Mughal Empire', slug: 'mughal-empire', periodId: 'mughal-empire', dateRange: '1526–1857 CE', era: 'Imperial Grandeur & Cultural Synthesis', image: '/assets/monument-taj-mahal.jpg', description: 'Akbar’s Sulh-i-Kul, the Taj Mahal, Red Fort, miniature painting ateliers, and subcontinental manufacturing powerhouse.' },
  { order: 8, title: 'Maratha Empire', slug: 'maratha-empire', periodId: 'maratha-empire', dateRange: '1674–1818 CE', era: 'Hindavi Swarajya & Naval Power', image: '/assets/ruler-shivaji.jpg', description: 'Chhatrapati Shivaji Maharaj, hill fortresses, Kanhoji Angre’s maritime prowess, and Peshwa pan-Indian expansion.' },
  { order: 9, title: 'Indian Freedom Struggle', slug: 'freedom-struggle', periodId: 'freedom-struggle', dateRange: '1857–1947 CE', era: 'Mass Satyagraha, Armed Liberation & Swaraj', image: '/assets/leader-mahatma-gandhi.jpg', description: '1857 Revolt, Mahatma Gandhi’s Satyagraha, Netaji’s INA, Bhagat Singh’s sacrifice, and Sardar Patel’s unification.' },
  { order: 10, title: 'Modern India & Republic Era', slug: 'modern-india', periodId: 'modern-india', dateRange: '1947 CE – Present', era: 'Democracy, Space Exploration & Tech Leadership', image: '/assets/monument-gateway-of-india.jpg', description: 'Dr. Ambedkar’s Constitution, Green Revolution, ISRO lunar triumphs, digital public infrastructure, and democracy.' },
];

export const topicImageMap = {
  'ancient-civilizations': '/assets/topics/indus-valley-civilization.jpg',
  'famous-rulers': '/assets/topics/famous-indian-rulers.jpg',
  'battles-events': '/assets/topics/ancient-indian-battles.jpg',
  'art-architecture': '/assets/topics/indian-temple-architecture.jpg',
  'science-innovation': '/assets/topics/ancient-indian-science.jpg',
  'culture-society': '/assets/topics/indian-culture-traditions.jpg',
};

export const defaultTopicsList = [
  {
    topicId: 'ancient-civilizations',
    order: 1,
    title: 'Ancient History',
    shortDescription: 'Journey through the Indus Valley Civilization, Harappa, Mohenjo-daro excavations and bronze-age urbanism.',
    fullDescription: 'Delve into the sophisticated urbanism of Harappa, Rakhigarhi, and Dholavira. Uncover standardized brick construction, complex water harvesting reservoirs, enigmatic pictographic seals, and peaceful trade networks that spanned Mesopotamia and the Persian Gulf.',
    image: '/assets/topics/indus-valley-civilization.jpg',
    category: 'Archaeology & Origins',
    readTime: '6 min read',
    keyPoints: ['Planned cities with baked bricks', 'Advanced underground drainage', 'Standardized weights and measures', 'Ancient marine dockyard at Lothal'],
  },
  {
    topicId: 'famous-rulers',
    order: 2,
    title: 'Famous Rulers',
    shortDescription: 'Explore the vision, strategies, and legacies of Ashoka, Chandragupta, Shivaji, and Akbar.',
    fullDescription: 'Analyze the leadership philosophies that shaped the subcontinent: Chandragupta Maurya\'s unyielding discipline, Emperor Ashoka\'s ethical edicts of Dhamma, Raja Raja Chola\'s naval ambitions, and Chhatrapati Shivaji Maharaj\'s chivalrous guerrilla code.',
    image: '/assets/topics/famous-indian-rulers.jpg',
    category: 'Leadership & Statecraft',
    readTime: '7 min read',
    keyPoints: ['Ashoka\'s pillars and peace decrees', 'Shivaji\'s innovative hill warfare', 'Raja Raja Chola\'s maritime expeditions', 'Samudragupta\'s military campaigns'],
  },
  {
    topicId: 'battles-events',
    order: 3,
    title: 'Battles & Events',
    shortDescription: 'Momentous military clashes and turning points: Kalinga, Panipat, Plassey, and 1857.',
    fullDescription: 'Examine momentous military clashes and political turning points: The Battle of the Hydaspes against Alexander, the devastating Kalinga conflict that catalyzed Ashoka\'s pacifism, the three Battles of Panipat, and the historic 1857 Uprising.',
    image: '/assets/topics/ancient-indian-battles.jpg',
    category: 'Military History',
    readTime: '8 min read',
    keyPoints: ['261 BCE: Battle of Kalinga transformation', '1526, 1556, 1761: Battles of Panipat', '1857: First War of Independence', 'Naval battles of Kanhoji Angre'],
  },
  {
    topicId: 'art-architecture',
    order: 4,
    title: 'Art & Architecture',
    shortDescription: 'Rock-cut caves of Ellora, towering Dravidian Gopurams, stepwells, and monumental palaces.',
    fullDescription: 'Marvel at India\'s architectural and artistic brilliance: the monolithic Kailash Temple carved top-down from a single basalt cliff at Ellora, the cosmic geometry of Brihadisvara Temple, the geometric marvel of Chand Baori, and delicate Mughal and Rajasthani frescoes.',
    image: '/assets/topics/indian-temple-architecture.jpg',
    category: 'Sacred Monuments',
    readTime: '7 min read',
    keyPoints: ['Kailash Temple: 200,000 tons carved rock', 'Brihadisvara: 80-ton granite vimana dome', 'Ajanta: 2,000-year-old natural dye murals', 'Hampi stone chariot and musical pillars'],
  },
  {
    topicId: 'science-innovation',
    order: 5,
    title: 'Science & Technology',
    shortDescription: 'Pioneering contributions to mathematics, metallurgy, astronomy, and Ayurvedic medicine.',
    fullDescription: 'Discover ancient India\'s world-changing innovations: Aryabhata\'s calculation of Pi and Earth\'s axial rotation, Sushruta\'s surgical procedures (father of plastic surgery), Brahmagupta\'s rules for zero, and the rust-resistant 1,600-year-old Delhi Iron Pillar.',
    image: '/assets/topics/ancient-indian-science.jpg',
    category: 'Science & Discovery',
    readTime: '6 min read',
    keyPoints: ['Zero and decimal place-value system', 'Sushruta Samhita: early rhinoplasty & cataract', 'Wootz crucible steel technology', 'Astronomical observatories of Jantar Mantar'],
  },
  {
    topicId: 'culture-society',
    order: 6,
    title: 'Culture & Society',
    shortDescription: 'Classical dance forms, sacred traditions, literature, culinary traditions, and music.',
    fullDescription: 'Immerse yourself in India\'s living cultural heritage: the eight classical dance forms codifying Bharata Muni\'s Natyashastra, timeless ragas in Carnatic and Hindustani classical music, silk-weaving traditions of Varanasi and Kanchipuram, and sacred festival traditions.',
    image: '/assets/topics/indian-culture-traditions.jpg',
    category: 'Living Traditions',
    readTime: '5 min read',
    keyPoints: ['Natyashastra and 8 classical dances', 'Hindustani and Carnatic musical systems', 'Ancient handloom silk craftsmanship', 'Philosophy of Vasudhaiva Kutumbakam'],
  },
];

// GET /api/history/timeline
export const getTimeline = async (req, res) => {
  try {
    let periods = await HistoricalPeriod.find().sort({ order: 1 });
    if (!periods || periods.length === 0) {
      periods = defaultTimelineList;
    }
    return res.status(200).json({
      success: true,
      count: periods.length,
      data: periods,
    });
  } catch (error) {
    console.error('[HistoryController - getTimeline Error]:', error);
    return res.status(200).json({
      success: true,
      count: defaultTimelineList.length,
      data: defaultTimelineList,
    });
  }
};

// GET /api/history/periods/:slug
export const getHistoricalPeriodBySlug = async (req, res) => {
  try {
    const rawSlug = req.params.slug;
    const normalized = normalizePeriodSlug(rawSlug);

    // Look up period in MongoDB
    let period = await HistoricalPeriod.findOne({
      $or: [
        { slug: normalized },
        { periodId: normalized },
        { periodId: normalized.replace('-civilization', '').replace('-empire', '') },
        { slug: rawSlug.toLowerCase() },
      ],
    });

    // Fallback to catalog data if not yet in database
    const catalogItem = historicalDetailsCatalog[normalized] || historicalDetailsCatalog['indus-valley-civilization'];

    if (!period && !catalogItem) {
      return res.status(404).json({
        success: false,
        message: `Historical period "${rawSlug}" not found`,
      });
    }

    // Merge DB document with catalog defaults to ensure all sections are authentic and period-specific
    const periodObj = period ? period.toObject() : {};
    const mergedData = {
      ...periodObj,
      ...catalogItem,
      slug: normalized,
      title: catalogItem?.title || periodObj?.title,
      dateRange: catalogItem?.dateRange || periodObj?.dateRange,
      overview: catalogItem?.overview || periodObj?.overview,
      geography: catalogItem?.geography || periodObj?.geography,
      politicalSystem: catalogItem?.politicalSystem || periodObj?.politicalSystem,
      societyCulture: catalogItem?.societyCulture || periodObj?.societyCulture,
      artArchitecture: catalogItem?.artArchitecture || periodObj?.artArchitecture,
      scienceTechnology: catalogItem?.scienceTechnology || periodObj?.scienceTechnology,
      timelineEvents: (catalogItem?.timelineEvents && catalogItem.timelineEvents.length > 0) ? catalogItem.timelineEvents : periodObj.timelineEvents,
      chronology: (catalogItem?.chronology && catalogItem.chronology.length > 0) ? catalogItem.chronology : periodObj.chronology,
      personalitiesAndArtifacts: (catalogItem?.personalitiesAndArtifacts && catalogItem.personalitiesAndArtifacts.length > 0) ? catalogItem.personalitiesAndArtifacts : periodObj.personalitiesAndArtifacts,
      personalities: (catalogItem?.personalities && catalogItem.personalities.length > 0) ? catalogItem.personalities : periodObj.personalities,
      interestingFacts: (catalogItem?.interestingFacts && catalogItem.interestingFacts.length > 0) ? catalogItem.interestingFacts : periodObj.interestingFacts,
      gallery: (catalogItem?.gallery && catalogItem.gallery.length > 0) ? catalogItem.gallery : periodObj.gallery,
      quiz: (catalogItem?.quiz && catalogItem.quiz.length > 0) ? catalogItem.quiz : periodObj.quiz,
      references: (catalogItem?.references && catalogItem.references.length > 0) ? catalogItem.references : periodObj.references,
    };

    // Calculate previous & next historical periods in chronological sequence
    let allPeriods = await HistoricalPeriod.find().sort({ order: 1 });
    if (!allPeriods || allPeriods.length === 0) {
      allPeriods = defaultTimelineList;
    }
    const currentIndex = allPeriods.findIndex(
      (p) => p.periodId === mergedData.periodId || p.slug === normalized || normalizePeriodSlug(p.slug) === normalized
    );

    let previousPeriod = null;
    let nextPeriod = null;

    if (currentIndex > 0) {
      const prev = allPeriods[currentIndex - 1];
      previousPeriod = {
        title: prev.title,
        slug: normalizePeriodSlug(prev.slug || prev.periodId),
        periodId: prev.periodId,
        dateRange: prev.dateRange,
        image: prev.image,
      };
    }
    if (currentIndex >= 0 && currentIndex < allPeriods.length - 1) {
      const nxt = allPeriods[currentIndex + 1];
      nextPeriod = {
        title: nxt.title,
        slug: normalizePeriodSlug(nxt.slug || nxt.periodId),
        periodId: nxt.periodId,
        dateRange: nxt.dateRange,
        image: nxt.image,
      };
    }

    return res.status(200).json({
      success: true,
      data: mergedData,
      previousPeriod,
      nextPeriod,
    });
  } catch (error) {
    console.error('[HistoryController - getHistoricalPeriodBySlug Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve historical period details',
    });
  }
};

// POST /api/history/periods/:slug/quiz
export const submitPeriodQuiz = async (req, res) => {
  try {
    const rawSlug = req.params.slug;
    const normalized = normalizePeriodSlug(rawSlug);
    const { answers } = req.body; // [{ questionIndex: 0, selectedOptionIndex: 2 }]

    if (!Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid quiz answers to evaluate',
      });
    }

    // Get period questions from DB or catalog
    let period = await HistoricalPeriod.findOne({
      $or: [{ slug: normalized }, { periodId: normalized }],
    });
    const catalogItem = historicalDetailsCatalog[normalized] || historicalDetailsCatalog['indus-valley-civilization'];
    const questions = (period?.quiz && period.quiz.length > 0) ? period.quiz : (catalogItem?.quiz || []);

    if (questions.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No quiz questions available for this epoch',
      });
    }

    let correctCount = 0;
    const evaluationResults = [];

    questions.forEach((q, idx) => {
      const userSubmission = answers.find((a) => a.questionIndex === idx);
      const userSelection = userSubmission !== undefined ? userSubmission.selectedOptionIndex : -1;
      const isCorrect = userSelection === q.correctIndex;

      if (isCorrect) correctCount += 1;

      evaluationResults.push({
        questionIndex: idx,
        question: q.question,
        selectedOptionIndex: userSelection,
        correctIndex: q.correctIndex,
        isCorrect,
        explanation: q.explanation,
      });
    });

    const totalQuestions = questions.length;
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    const scorePoints = correctCount * 10; // 10 XP per question = 50 XP max

    let xpAwarded = 0;
    let repeatAttempt = false;

    // If user is authenticated, record attempt and handle XP
    if (req.user) {
      const userId = req.user._id;
      const quizSlug = `period-${normalized}`;

      // Check if user already passed this quiz previously to prevent infinite XP farming
      const previousPass = await QuizAttempt.findOne({
        userId,
        quizSlug,
        passed: true,
      });

      if (!previousPass && percentage >= 60) {
        xpAwarded = scorePoints;
        await LearningProgress.findOneAndUpdate(
          { userId },
          { $inc: { totalXP: xpAwarded } },
          { upsert: true }
        );

        try {
          await Activity.create({
            userId,
            type: 'Epoch Mastered',
            title: `Completed ${period?.title || normalized} Knowledge Check`,
            detail: `Scored ${scorePoints} pts (${percentage}%) with ${correctCount}/${totalQuestions} correct answers.`,
            category: 'History Quiz',
          });
        } catch (_e) {}
      } else if (previousPass) {
        repeatAttempt = true;
      }

      await QuizAttempt.create({
        userId,
        quizSlug,
        quizTitle: `${period?.title || normalized} Knowledge Check`,
        topic: period?.title || 'Historical Epoch Quiz',
        score: scorePoints,
        totalQuestions,
        correctAnswers: correctCount,
        incorrectAnswers: totalQuestions - correctCount,
        percentage,
        passed: percentage >= 60,
        attemptedAt: new Date(),
      });

      // Unlock "Quiz Master" achievement if >= 80%
      if (percentage >= 80) {
        let badge = await Achievement.findOne({ userId, badgeId: 'quiz-master' });
        if (badge && !badge.unlocked) {
          badge.unlocked = true;
          badge.unlockedAt = new Date();
          await badge.save();
        }
      }
    }

    return res.status(200).json({
      success: true,
      score: scorePoints,
      totalQuestions,
      correctCount,
      percentage,
      passed: percentage >= 60,
      xpAwarded,
      repeatAttempt,
      authenticated: Boolean(req.user),
      results: evaluationResults,
    });
  } catch (error) {
    console.error('[HistoryController - submitPeriodQuiz Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to evaluate historical quiz',
    });
  }
};

// POST /api/history/periods/:slug/bookmark
export const togglePeriodBookmark = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Sign in to save historical periods to your bookmarks',
      });
    }

    const rawSlug = req.params.slug;
    const normalized = normalizePeriodSlug(rawSlug);
    const userId = req.user._id;

    const existing = await SavedItem.findOne({
      userId,
      itemType: 'historical-period',
      itemId: normalized,
    });

    if (existing) {
      await SavedItem.deleteOne({ _id: existing._id });
      return res.status(200).json({
        success: true,
        bookmarked: false,
        message: 'Removed from your saved bookmarks',
      });
    }

    // Lookup period details
    const catalogItem = historicalDetailsCatalog[normalized];
    const period = await HistoricalPeriod.findOne({
      $or: [{ slug: normalized }, { periodId: normalized }],
    });

    const title = period?.title || catalogItem?.title || normalized;
    const image = period?.image || catalogItem?.heroImage || '/assets/card-learn-history-clean.png';

    await SavedItem.create({
      userId,
      itemType: 'historical-period',
      itemId: normalized,
      title,
      description: period?.shortDescription || catalogItem?.shortDescription || '',
      image,
      link: `/history/${normalized}`,
      category: 'Indian History Timeline',
    });

    return res.status(201).json({
      success: true,
      bookmarked: true,
      message: 'Saved to your personal BharatVerse bookmarks',
    });
  } catch (error) {
    console.error('[HistoryController - togglePeriodBookmark Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update bookmark status',
    });
  }
};

// GET /api/history/periods/:slug/bookmark-status
export const getPeriodBookmarkStatus = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(200).json({ success: true, bookmarked: false });
    }

    const rawSlug = req.params.slug;
    const normalized = normalizePeriodSlug(rawSlug);
    const existing = await SavedItem.findOne({
      userId: req.user._id,
      itemType: 'historical-period',
      itemId: normalized,
    });

    return res.status(200).json({
      success: true,
      bookmarked: Boolean(existing),
    });
  } catch (error) {
    console.error('[HistoryController - getPeriodBookmarkStatus Error]:', error);
    return res.status(500).json({
      success: false,
      bookmarked: false,
    });
  }
};

// GET /api/history/topics
export const getTopics = async (req, res) => {
  try {
    let topics = await HistoryTopic.find().sort({ order: 1 });
    if (!topics || topics.length === 0) {
      topics = defaultTopicsList;
    } else {
      topics = topics.map((t) => {
        const obj = t.toObject ? t.toObject() : { ...t };
        if (topicImageMap[obj.topicId]) {
          obj.image = topicImageMap[obj.topicId];
        }
        return obj;
      });
    }
    return res.status(200).json({
      success: true,
      count: topics.length,
      data: topics,
    });
  } catch (error) {
    console.error('[HistoryController - getTopics Error]:', error);
    return res.status(200).json({
      success: true,
      count: defaultTopicsList.length,
      data: defaultTopicsList,
    });
  }
};

// GET /api/history/topics/:id
export const getTopicById = async (req, res) => {
  try {
    const { id } = req.params;
    let topic = await HistoryTopic.findOne({ topicId: id });
    if (!topic && id.match(/^[0-9a-fA-F]{24}$/)) {
      topic = await HistoryTopic.findById(id);
    }
    if (!topic) {
      topic = defaultTopicsList.find((t) => t.topicId === id);
    }

    if (!topic) {
      return res.status(404).json({
        success: false,
        message: 'History topic not found',
      });
    }

    const topicObj = topic.toObject ? topic.toObject() : { ...topic };
    if (topicImageMap[topicObj.topicId]) {
      topicObj.image = topicImageMap[topicObj.topicId];
    }

    return res.status(200).json({
      success: true,
      data: topicObj,
    });
  } catch (error) {
    console.error('[HistoryController - getTopicById Error]:', error);
    const fallback = defaultTopicsList.find((t) => t.topicId === req.params.id);
    if (fallback) {
      return res.status(200).json({ success: true, data: fallback });
    }
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch topic details',
    });
  }
};

// GET /api/history/stories
export const getStories = async (req, res) => {
  try {
    const stories = await HistoryStory.find().sort({ order: 1 });
    return res.status(200).json({
      success: true,
      count: stories.length,
      data: stories,
    });
  } catch (error) {
    console.error('[HistoryController - getStories Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch featured history stories',
    });
  }
};

// GET /api/history/stories/:id
export const getStoryById = async (req, res) => {
  try {
    const { id } = req.params;
    let story = await HistoryStory.findOne({ storyId: id });
    if (!story && id.match(/^[0-9a-fA-F]{24}$/)) {
      story = await HistoryStory.findById(id);
    }

    if (!story) {
      return res.status(404).json({
        success: false,
        message: 'History story not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: story,
    });
  } catch (error) {
    console.error('[HistoryController - getStoryById Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch story details',
    });
  }
};
