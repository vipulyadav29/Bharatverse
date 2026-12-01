import Quiz from '../models/Quiz.js';
import QuizAttempt from '../models/QuizAttempt.js';
import Question from '../models/Question.js';
import UserProgress from '../models/UserProgress.js';
import Achievement from '../models/Achievement.js';
import Activity from '../models/Activity.js';
import LearningProgress from '../models/LearningProgress.js';
import {
  ALL_QUIZ_QUESTIONS,
  QUIZ_CATEGORIES,
  QUIZ_DIFFICULTIES,
  QUIZ_MODES,
  normalizeQuestionText,
} from '../utils/quizQuestionBank.js';

// Helper: Fisher-Yates array shuffle
const shuffleArray = (array) => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

// Determine learner rank based on accuracy and quiz count
const getLearnerLevel = (totalQuizzes, accuracy) => {
  if (totalQuizzes === 0) return { title: 'Curious Explorer', titleHi: 'जिज्ञासु अन्वेषक', tier: 'Beginner' };
  if (totalQuizzes >= 20 && accuracy >= 80) return { title: 'BharatVerse Polymath', titleHi: 'भारतवर्ष महापंडित', tier: 'Grandmaster' };
  if (totalQuizzes >= 12 && accuracy >= 75) return { title: 'Historical Master', titleHi: 'ऐतिहासिक महारथी', tier: 'Master' };
  if (totalQuizzes >= 6 && accuracy >= 65) return { title: 'Heritage Scholar', titleHi: 'धरोहर विद्वान', tier: 'Scholar' };
  if (totalQuizzes >= 3) return { title: 'History Apprentice', titleHi: 'इतिहास शिक्षार्थी', tier: 'Apprentice' };
  return { title: 'Curious Explorer', titleHi: 'जिज्ञासु अन्वेषक', tier: 'Explorer' };
};

// GET /api/quiz/questions
// Query params: category, difficulty, mode, limit, lang
export const getQuizQuestions = async (req, res) => {
  try {
    const {
      category = 'All',
      difficulty = 'All',
      mode = 'quick',
      limit,
    } = req.query;

    // Determine target question limit according to mode
    let targetCount = 5;
    const foundMode = QUIZ_MODES.find((m) => m.id === mode);
    if (foundMode) {
      targetCount = foundMode.count;
    }
    if (limit && !isNaN(parseInt(limit, 10))) {
      targetCount = Math.max(3, Math.min(25, parseInt(limit, 10)));
    }

    // 1. Check if user is logged in to exclude recently attempted questions
    const userId = req.user ? req.user._id : null;
    let recentlyAttemptedIds = new Set();

    if (userId) {
      try {
        const recentAttempts = await QuizAttempt.find({ userId })
          .sort({ attemptedAt: -1 })
          .limit(20)
          .select('questionIds');

        recentAttempts.forEach((att) => {
          if (Array.isArray(att.questionIds)) {
            att.questionIds.forEach((id) => recentlyAttemptedIds.add(id));
          }
        });
      } catch (attErr) {
        console.warn('[QuizController] Failed to query recent attempts for uniqueness filter:', attErr.message);
      }
    }

    // 2. Fetch candidate questions from MongoDB Question model (or fallback to ALL_QUIZ_QUESTIONS)
    let candidates = [];
    try {
      const query = { isActive: { $ne: false } };

      if (category && category !== 'All' && category !== 'all') {
        query.category = { $regex: new RegExp(`^${category.trim()}$`, 'i') };
      }

      if (difficulty && difficulty !== 'All' && difficulty !== 'all') {
        query.difficulty = { $regex: new RegExp(`^${difficulty.trim()}$`, 'i') };
      }

      candidates = await Question.find(query).lean();
    } catch (dbErr) {
      console.warn('[QuizController] MongoDB Question query failed, using in-memory question bank:', dbErr.message);
    }

    // Fallback to in-memory question bank if MongoDB had no records or query errored
    if (!candidates || candidates.length === 0) {
      candidates = ALL_QUIZ_QUESTIONS.filter((q) => {
        const matchCategory =
          category === 'All' || category === 'all' || !category ||
          q.category.toLowerCase() === category.trim().toLowerCase();

        const matchDifficulty =
          difficulty === 'All' || difficulty === 'all' || !difficulty ||
          q.difficulty.toLowerCase() === difficulty.trim().toLowerCase();

        return matchCategory && matchDifficulty;
      });
    }

    // If still empty (e.g. invalid category/difficulty filter combination), fallback to all questions
    if (candidates.length === 0) {
      candidates = [...ALL_QUIZ_QUESTIONS];
    }

    // 3. Strict Uniqueness: Separate into Unseen vs Seen
    const unseen = candidates.filter((q) => !recentlyAttemptedIds.has(q.questionId));
    const seen = candidates.filter((q) => recentlyAttemptedIds.has(q.questionId));

    let selected = [];
    const usedNormalizedTexts = new Set();

    const addQuestionIfUnique = (q) => {
      const norm = q.normalizedText || normalizeQuestionText(q.questionText);
      if (!usedNormalizedTexts.has(norm)) {
        usedNormalizedTexts.add(norm);
        selected.push(q);
        return true;
      }
      return false;
    };

    // First, pick from unseen questions (shuffled)
    const shuffledUnseen = shuffleArray(unseen);
    for (const q of shuffledUnseen) {
      if (selected.length >= targetCount) break;
      addQuestionIfUnique(q);
    }

    // If unseen questions aren't enough to reach targetCount, backfill with seen questions (shuffled)
    if (selected.length < targetCount) {
      const shuffledSeen = shuffleArray(seen);
      for (const q of shuffledSeen) {
        if (selected.length >= targetCount) break;
        addQuestionIfUnique(q);
      }
    }

    // Final shuffle so order is randomized
    selected = shuffleArray(selected);

    // 4. Map questions for client payload
    const mappedQuestions = selected.map((q, idx) => ({
      questionId: q.questionId,
      index: idx,
      category: q.category,
      difficulty: q.difficulty,
      questionText: q.questionText,
      questionTextHi: q.questionTextHi || q.questionText,
      options: q.options,
      optionsHi: q.optionsHi && q.optionsHi.length === 4 ? q.optionsHi : q.options,
      correctOptionIndex: q.correctOptionIndex,
      explanation: q.explanation,
      explanationHi: q.explanationHi || q.explanation,
      historicalEra: q.historicalEra || q.category,
    }));

    return res.status(200).json({
      success: true,
      quizTitle: foundMode ? `${foundMode.title} - ${category === 'All' ? 'BharatVerse' : category}` : 'BharatVerse Historical Challenge',
      category: category === 'All' ? 'Mixed Indian History' : category,
      difficulty,
      mode,
      totalQuestions: mappedQuestions.length,
      questions: mappedQuestions,
      unseenCount: unseen.length,
      totalAvailable: candidates.length,
    });
  } catch (error) {
    console.error('[QuizController - getQuizQuestions Error]:', error);

    // Guaranteed resilient fallback: Never leave client stuck
    const fallbackList = shuffleArray(ALL_QUIZ_QUESTIONS).slice(0, 5).map((q, idx) => ({
      questionId: q.questionId,
      index: idx,
      category: q.category,
      difficulty: q.difficulty,
      questionText: q.questionText,
      questionTextHi: q.questionTextHi || q.questionText,
      options: q.options,
      optionsHi: q.optionsHi || q.options,
      correctOptionIndex: q.correctOptionIndex,
      explanation: q.explanation,
      explanationHi: q.explanationHi || q.explanation,
      historicalEra: q.historicalEra || q.category,
    }));

    return res.status(200).json({
      success: true,
      fallback: true,
      quizTitle: 'BharatVerse Quick Quiz (Offline Mode)',
      category: 'Mixed Indian History',
      difficulty: 'Medium',
      mode: 'quick',
      totalQuestions: fallbackList.length,
      questions: fallbackList,
      unseenCount: fallbackList.length,
      totalAvailable: ALL_QUIZ_QUESTIONS.length,
    });
  }
};

// POST /api/quiz/submit
// Payload: { quizSlug, category, difficulty, mode, answers: [{ questionId, questionIndex, selectedOptionIndex }] }
export const submitQuiz = async (req, res) => {
  try {
    const userId = req.user ? req.user._id : null;
    const {
      quizSlug = 'history-quick-quiz',
      category = 'Ancient History',
      difficulty = 'Medium',
      mode = 'quick',
      answers = [],
    } = req.body;

    if (!Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid quiz answers to submit',
      });
    }

    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;
    const evaluationResults = [];
    const questionIdsAttempted = [];

    // Evaluate answers
    for (let i = 0; i < answers.length; i++) {
      const submission = answers[i];
      const qId = submission.questionId;
      const userSelection = submission.selectedOptionIndex !== undefined ? submission.selectedOptionIndex : -1;

      // Find question from DB or in-memory bank
      let qData = null;
      if (qId) {
        try {
          qData = await Question.findOne({ questionId: qId }).lean();
        } catch (_findErr) {}
        if (!qData) {
          qData = ALL_QUIZ_QUESTIONS.find((item) => item.questionId === qId);
        }
      }

      // If questionId not provided, fallback to master question by index
      if (!qData) {
        qData = ALL_QUIZ_QUESTIONS[submission.questionIndex || i] || ALL_QUIZ_QUESTIONS[0];
      }

      questionIdsAttempted.push(qData.questionId || `q-${i}`);

      const isUnanswered = userSelection === -1 || userSelection === null || userSelection === undefined;
      const isCorrect = !isUnanswered && userSelection === qData.correctOptionIndex;

      if (isUnanswered) {
        unansweredCount += 1;
      } else if (isCorrect) {
        correctCount += 1;
      } else {
        incorrectCount += 1;
      }

      // Asynchronously increment question attempt stats in DB if available
      if (qData.questionId) {
        Question.updateOne(
          { questionId: qData.questionId },
          {
            $inc: {
              timesAttempted: 1,
              ...(isCorrect ? { timesCorrect: 1 } : {}),
            },
          }
        ).catch(() => {});
      }

      evaluationResults.push({
        questionId: qData.questionId,
        questionIndex: submission.questionIndex !== undefined ? submission.questionIndex : i,
        questionText: qData.questionText,
        questionTextHi: qData.questionTextHi,
        options: qData.options,
        optionsHi: qData.optionsHi,
        selectedOptionIndex: userSelection,
        correctOptionIndex: qData.correctOptionIndex,
        isCorrect,
        isUnanswered,
        explanation: qData.explanation,
        explanationHi: qData.explanationHi,
      });
    }

    const totalQuestions = answers.length;
    const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    // 20 XP per correct question + 20 XP bonus for perfect 100% score
    const xpEarned = correctCount * 20 + (percentage === 100 && totalQuestions >= 5 ? 20 : 0);
    const passed = percentage >= 60;

    let attemptId = null;
    const newlyUnlockedAchievements = [];

    // 1. Record Attempt if user authenticated
    if (userId) {
      try {
        const attempt = await QuizAttempt.create({
          userId,
          quizSlug,
          quizTitle: `${category} Quiz`,
          topic: category,
          category,
          difficulty,
          mode,
          questionIds: questionIdsAttempted,
          score: xpEarned,
          xpEarned,
          totalQuestions,
          correctAnswers: correctCount,
          incorrectAnswers: incorrectCount,
          unansweredCount,
          percentage,
          passed,
          answers: evaluationResults.map((r) => ({
            questionId: r.questionId,
            selectedOptionIndex: r.selectedOptionIndex,
            correctOptionIndex: r.correctOptionIndex,
            isCorrect: r.isCorrect,
          })),
          attemptedAt: new Date(),
        });
        attemptId = attempt._id;
      } catch (attSaveErr) {
        console.error('[QuizController] Failed to record QuizAttempt:', attSaveErr.message);
      }

      // 2. Update UserProgress
      try {
        let userProgress = await UserProgress.findOne({ userId });
        if (!userProgress) {
          userProgress = await UserProgress.create({ userId });
        }
        userProgress.quizAttemptsCount = (userProgress.quizAttemptsCount || 0) + 1;
        if (xpEarned > (userProgress.bestQuizScore || 0)) {
          userProgress.bestQuizScore = xpEarned;
        }
        userProgress.totalScore = (userProgress.totalScore || 0) + xpEarned;
        userProgress.lastActiveDate = new Date();
        await userProgress.save();
      } catch (progErr) {
        console.error('[QuizController] Failed to update UserProgress:', progErr.message);
      }

      // 3. Update LearningProgress totalXP
      try {
        await LearningProgress.findOneAndUpdate(
          { userId },
          { $inc: { totalXP: xpEarned } },
          { upsert: true }
        );
      } catch (lpErr) {
        console.error('[QuizController] Failed to update LearningProgress:', lpErr.message);
      }

      // 4. Log Activity
      try {
        await Activity.create({
          userId,
          type: 'Quiz Completed',
          title: `Completed ${category} (${mode})`,
          detail: `Scored ${xpEarned} XP (${percentage}%) with ${correctCount}/${totalQuestions} correct answers.`,
          category: 'Quizzes',
        });
      } catch (_actErr) {}

      // 5. Check and unlock achievements
      try {
        if (percentage >= 80) {
          let badge = await Achievement.findOne({ userId, badgeId: 'quiz-master' });
          if (!badge) {
            badge = await Achievement.create({
              userId,
              badgeId: 'quiz-master',
              title: 'Quiz Master',
              description: 'Score 80% or higher in a historical quiz challenge.',
              category: 'Quizzes',
              icon: 'Trophy',
              color: '#F5B942',
              unlocked: true,
              unlockedAt: new Date(),
            });
            newlyUnlockedAchievements.push(badge);
          }
        }

        const totalAttemptsCount = await QuizAttempt.countDocuments({ userId });
        if (totalAttemptsCount >= 10) {
          let scholarBadge = await Achievement.findOne({ userId, badgeId: 'quiz-scholar' });
          if (!scholarBadge) {
            scholarBadge = await Achievement.create({
              userId,
              badgeId: 'quiz-scholar',
              title: 'History Scholar',
              description: 'Completed 10 BharatVerse historical quiz challenges.',
              category: 'Quizzes',
              icon: 'Award',
              color: '#3B82F6',
              unlocked: true,
              unlockedAt: new Date(),
            });
            newlyUnlockedAchievements.push(scholarBadge);
          }
        }
      } catch (_achErr) {}
    }

    return res.status(200).json({
      success: true,
      score: xpEarned,
      xpEarned,
      totalQuestions,
      correctCount,
      incorrectCount,
      unansweredCount,
      percentage,
      passed,
      results: evaluationResults,
      attemptId,
      newAchievements: newlyUnlockedAchievements,
    });
  } catch (error) {
    console.error('[QuizController - submitQuiz Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to submit quiz answers',
    });
  }
};

// GET /api/quiz/performance - Analytics for authenticated user
export const getQuizPerformance = async (req, res) => {
  try {
    const userId = req.user._id;

    const attempts = await QuizAttempt.find({ userId })
      .sort({ attemptedAt: -1, createdAt: -1 })
      .lean();

    if (!attempts || attempts.length === 0) {
      return res.status(200).json({
        success: true,
        data: {
          totalQuizzes: 0,
          totalQuestions: 0,
          totalCorrect: 0,
          totalIncorrect: 0,
          totalUnanswered: 0,
          accuracy: 0,
          averageScore: 0,
          bestScore: 0,
          totalQuizXP: 0,
          latestScore: 0,
          lastAttemptDate: null,
          learnerLevel: getLearnerLevel(0, 0),
          recentAttempts: [],
        },
      });
    }

    const totalQuizzes = attempts.length;
    let totalQuestions = 0;
    let totalCorrect = 0;
    let totalIncorrect = 0;
    let totalUnanswered = 0;
    let totalPercentageSum = 0;
    let bestScore = 0;
    let totalQuizXP = 0;

    attempts.forEach((att) => {
      const qTotal = att.totalQuestions || 5;
      const qCorrect =
        att.correctAnswers !== undefined && att.correctAnswers !== null
          ? att.correctAnswers
          : Math.round(((att.percentage || 0) / 100) * qTotal);
      const qIncorrect =
        att.incorrectAnswers !== undefined && att.incorrectAnswers !== null
          ? att.incorrectAnswers
          : Math.max(0, qTotal - qCorrect);
      const qUnanswered = att.unansweredCount || 0;

      totalQuestions += qTotal;
      totalCorrect += qCorrect;
      totalIncorrect += qIncorrect;
      totalUnanswered += qUnanswered;
      totalPercentageSum += att.percentage || 0;
      totalQuizXP += att.score || att.xpEarned || qCorrect * 20;

      if ((att.percentage || 0) > bestScore) {
        bestScore = att.percentage;
      }
    });

    const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
    const averageScore = Math.round(totalPercentageSum / totalQuizzes);
    const latestScore = attempts[0].percentage || 0;
    const lastAttemptDate = attempts[0].attemptedAt || attempts[0].createdAt;
    const learnerLevel = getLearnerLevel(totalQuizzes, accuracy);

    return res.status(200).json({
      success: true,
      data: {
        totalQuizzes,
        totalQuestions,
        totalCorrect,
        totalIncorrect,
        totalUnanswered,
        accuracy,
        averageScore,
        bestScore,
        totalQuizXP,
        latestScore,
        lastAttemptDate,
        learnerLevel,
        recentAttempts: attempts.slice(0, 5).map((a) => ({
          id: a._id,
          quizTitle: a.quizTitle || `${a.category || 'History'} Quiz`,
          category: a.category || 'History',
          difficulty: a.difficulty || 'Medium',
          score: a.score || a.xpEarned || 0,
          totalQuestions: a.totalQuestions || 5,
          correctAnswers:
            a.correctAnswers !== undefined
              ? a.correctAnswers
              : Math.round(((a.percentage || 0) / 100) * (a.totalQuestions || 5)),
          percentage: a.percentage || 0,
          attemptedAt: a.attemptedAt || a.createdAt,
        })),
      },
    });
  } catch (error) {
    console.error('[QuizController - getQuizPerformance Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch quiz performance',
    });
  }
};

// POST /api/quiz/reset or DELETE /api/quiz/reset - Reset authenticated user's quiz history
export const resetQuizPerformance = async (req, res) => {
  try {
    const userId = req.user._id;

    // 1. Delete all quiz attempt documents for this user
    const deleteResult = await QuizAttempt.deleteMany({ userId });

    // 2. Reset quiz counters in UserProgress without touching completed topics, stories, or achievements
    await UserProgress.findOneAndUpdate(
      { userId },
      {
        $set: {
          quizAttemptsCount: 0,
          bestQuizScore: 0,
        },
      }
    );

    // 3. Log activity audit
    try {
      await Activity.create({
        userId,
        type: 'Quiz Reset',
        title: 'Quiz Performance Reset',
        detail: 'Cleared historical quiz attempts and reset performance analytics.',
        category: 'Quizzes',
      });
    } catch (_actErr) {}

    return res.status(200).json({
      success: true,
      message: 'Your quiz performance history has been reset successfully.',
      deletedAttempts: deleteResult.deletedCount || 0,
    });
  } catch (error) {
    console.error('[QuizController - resetQuizPerformance Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to reset quiz performance',
    });
  }
};
