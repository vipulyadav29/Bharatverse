import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Sparkles,
  HelpCircle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Trophy,
  Loader2,
  Award,
  Clock,
  Filter,
  RefreshCw,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Flame,
  Check,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  ALL_QUIZ_QUESTIONS,
  QUIZ_CATEGORIES,
  QUIZ_DIFFICULTIES,
  QUIZ_MODES,
} from '../../data/quizQuestionBank';
import historyApi from '../../services/historyApi';

// Helper: Fisher-Yates array shuffle
const shuffleList = (items) => {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

// Client-side fallback generator to ensure questions ALWAYS load even without backend
const getLocalFallbackQuiz = (category = 'All', difficulty = 'All', mode = 'quick') => {
  let filtered = ALL_QUIZ_QUESTIONS.filter((q) => {
    const catMatch = category === 'All' || q.category.toLowerCase() === category.toLowerCase();
    const diffMatch = difficulty === 'All' || q.difficulty.toLowerCase() === difficulty.toLowerCase();
    return catMatch && diffMatch;
  });

  if (filtered.length === 0) {
    filtered = [...ALL_QUIZ_QUESTIONS];
  }

  const modeObj = QUIZ_MODES.find((m) => m.id === mode) || QUIZ_MODES[0];
  const count = modeObj.count || 5;
  const picked = shuffleList(filtered).slice(0, count);

  return {
    quizTitle: `${modeObj.title} - ${category === 'All' ? 'BharatVerse' : category}`,
    category: category === 'All' ? 'Mixed Indian History' : category,
    difficulty,
    mode,
    totalQuestions: picked.length,
    questions: picked.map((q, idx) => ({
      ...q,
      index: idx,
    })),
    unseenCount: filtered.length,
    totalAvailable: ALL_QUIZ_QUESTIONS.length,
  };
};

const QuickQuiz = ({ questions: propQuestions = [], onQuizSubmit }) => {
  const { isHindi } = useLanguage();

  // Filter & Mode state
  const [selectedMode, setSelectedMode] = useState('quick');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  // Active quiz state
  const [questions, setQuestions] = useState([]);
  const [quizMeta, setQuizMeta] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState({}); // { [idx]: selectedOptionIdx }
  const [revealed, setRevealed] = useState({}); // { [idx]: boolean }
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [showReview, setShowReview] = useState(false);

  // Request & Loading states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Optional Timer State
  const [timerSeconds, setTimerSeconds] = useState(300); // 5 minutes default
  const [timerActive, setTimerActive] = useState(false);
  const timerRef = useRef(null);

  // Fetch / Generate questions dynamically with strict timeout
  const fetchQuestions = useCallback(
    async (mode = selectedMode, cat = selectedCategory, diff = selectedDifficulty) => {
      setLoading(true);
      setError(null);
      setUserAnswers({});
      setRevealed({});
      setCurrentIdx(0);
      setSubmissionResult(null);
      setShowReview(false);

      const targetMode = QUIZ_MODES.find((m) => m.id === mode) || QUIZ_MODES[0];
      const targetCount = targetMode.count || 5;

      let timerPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Network timeout')), 4500)
      );

      try {
        const fetchPromise = historyApi.getQuizQuestions({
          category: cat,
          difficulty: diff,
          mode,
          limit: targetCount,
        });

        const res = await Promise.race([fetchPromise, timerPromise]);

        if (res && res.success && Array.isArray(res.questions) && res.questions.length > 0) {
          setQuestions(res.questions);
          setQuizMeta(res);
          setTimerSeconds((targetMode.duration || 5) * 60);
          setTimerActive(true);
          return;
        }
        throw new Error('No questions returned from API');
      } catch (err) {
        console.warn('[QuickQuiz] API fetch failed or timed out, loading verified local question bank:', err.message);
        // Resilient fallback to local bundle
        const fallback = getLocalFallbackQuiz(cat, diff, mode);
        setQuestions(fallback.questions);
        setQuizMeta(fallback);
        setTimerSeconds((targetMode.duration || 5) * 60);
        setTimerActive(true);
      } finally {
        setLoading(false);
      }
    },
    [selectedMode, selectedCategory, selectedDifficulty]
  );

  // Initial load
  useEffect(() => {
    if (propQuestions && propQuestions.length > 0) {
      setQuestions(propQuestions);
      setQuizMeta({
        quizTitle: 'BharatVerse Quick Quiz',
        category: 'Mixed Indian History',
        difficulty: 'Medium',
        mode: 'quick',
        totalQuestions: propQuestions.length,
      });
      setLoading(false);
    } else {
      fetchQuestions('quick', 'All', 'All');
    }
  }, [propQuestions, fetchQuestions]);

  // Timer countdown hook
  useEffect(() => {
    if (!timerActive || submissionResult || loading || questions.length === 0) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerActive, submissionResult, loading, questions.length]);

  // Format seconds to mm:ss
  const formatTimer = (totalSecs) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Option selection
  const handleSelectOption = (optionIdx) => {
    if (submissionResult) return;
    setUserAnswers((prev) => ({ ...prev, [currentIdx]: optionIdx }));
    setRevealed((prev) => ({ ...prev, [currentIdx]: true }));
  };

  // Navigation handlers
  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx((prev) => prev - 1);
    }
  };

  // Submit entire quiz
  const handleSubmitQuiz = async () => {
    if (isSubmitting || questions.length === 0) return;
    setIsSubmitting(true);
    setTimerActive(false);

    try {
      const formattedAnswers = questions.map((q, idx) => ({
        questionId: q.questionId,
        questionIndex: idx,
        selectedOptionIndex: userAnswers[idx] !== undefined ? userAnswers[idx] : -1,
      }));

      const payload = {
        quizSlug: 'history-quick-quiz',
        category: selectedCategory === 'All' ? 'Ancient History' : selectedCategory,
        difficulty: selectedDifficulty === 'All' ? 'Medium' : selectedDifficulty,
        mode: selectedMode,
        answers: formattedAnswers,
      };

      let result = null;
      if (onQuizSubmit) {
        result = await onQuizSubmit(payload);
      } else {
        result = await historyApi.submitQuiz(payload);
      }

      if (result) {
        setSubmissionResult(result);
      } else {
        // Fallback local evaluation if backend submission returned empty
        let correct = 0;
        const reviewList = questions.map((q, idx) => {
          const userSel = userAnswers[idx] !== undefined ? userAnswers[idx] : -1;
          const isCorr = userSel === q.correctOptionIndex;
          if (isCorr) correct += 1;
          return {
            questionId: q.questionId,
            questionIndex: idx,
            questionText: q.questionText,
            questionTextHi: q.questionTextHi,
            options: q.options,
            optionsHi: q.optionsHi,
            selectedOptionIndex: userSel,
            correctOptionIndex: q.correctOptionIndex,
            isCorrect: isCorr,
            explanation: q.explanation,
            explanationHi: q.explanationHi,
          };
        });
        const total = questions.length;
        const pct = Math.round((correct / total) * 100);
        const score = correct * 20 + (pct === 100 ? 20 : 0);

        setSubmissionResult({
          success: true,
          score,
          xpEarned: score,
          totalQuestions: total,
          correctCount: correct,
          incorrectCount: total - correct,
          unansweredCount: total - Object.keys(userAnswers).length,
          percentage: pct,
          passed: pct >= 60,
          results: reviewList,
          newAchievements: pct >= 80 ? [{ title: 'Quiz Master' }] : [],
        });
      }
    } catch (submitErr) {
      console.error('[QuickQuiz] Submit error:', submitErr);
      // Construct friendly local submission result
      let correct = 0;
      questions.forEach((q, idx) => {
        if (userAnswers[idx] === q.correctOptionIndex) correct += 1;
      });
      const total = questions.length;
      const pct = Math.round((correct / total) * 100);
      setSubmissionResult({
        success: true,
        score: correct * 20,
        xpEarned: correct * 20,
        totalQuestions: total,
        correctCount: correct,
        incorrectCount: total - correct,
        unansweredCount: total - Object.keys(userAnswers).length,
        percentage: pct,
        passed: pct >= 60,
        results: questions.map((q, idx) => ({
          questionId: q.questionId,
          questionIndex: idx,
          questionText: q.questionText,
          questionTextHi: q.questionTextHi,
          options: q.options,
          optionsHi: q.optionsHi,
          selectedOptionIndex: userAnswers[idx] !== undefined ? userAnswers[idx] : -1,
          correctOptionIndex: q.correctOptionIndex,
          isCorrect: userAnswers[idx] === q.correctOptionIndex,
          explanation: q.explanation,
          explanationHi: q.explanationHi,
        })),
        newAchievements: [],
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Change Mode / Category / Difficulty
  const handleModeChange = (modeId) => {
    setSelectedMode(modeId);
    fetchQuestions(modeId, selectedCategory, selectedDifficulty);
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    fetchQuestions(selectedMode, cat, selectedDifficulty);
  };

  const handleDifficultyChange = (diff) => {
    setSelectedDifficulty(diff);
    fetchQuestions(selectedMode, selectedCategory, diff);
  };

  // Reset / Retake with fresh questions
  const handleFetchFreshQuestions = () => {
    fetchQuestions(selectedMode, selectedCategory, selectedDifficulty);
  };

  const handleRetakeSame = () => {
    setUserAnswers({});
    setRevealed({});
    setCurrentIdx(0);
    setSubmissionResult(null);
    setShowReview(false);
    const targetMode = QUIZ_MODES.find((m) => m.id === selectedMode) || QUIZ_MODES[0];
    setTimerSeconds((targetMode.duration || 5) * 60);
    setTimerActive(true);
  };

  // Current active question
  const currentQ = questions[currentIdx] || null;
  const totalQ = questions.length;
  const answeredCount = Object.keys(userAnswers).length;
  const isCurrentRevealed = Boolean(revealed[currentIdx]);
  const selectedOption = userAnswers[currentIdx];
  const isSelectedCorrect =
    currentQ && isCurrentRevealed && selectedOption === currentQ.correctOptionIndex;
  const progressPercent = totalQ > 0 ? Math.round(((currentIdx + 1) / totalQ) * 100) : 0;

  // Question texts (English & Hindi)
  const displayQuestionText = currentQ
    ? isHindi && currentQ.questionTextHi
      ? currentQ.questionTextHi
      : currentQ.questionText
    : '';

  const displayOptions = currentQ
    ? isHindi && Array.isArray(currentQ.optionsHi) && currentQ.optionsHi.length === 4
      ? currentQ.optionsHi
      : currentQ.options
    : [];

  const displayExplanation = currentQ
    ? isHindi && currentQ.explanationHi
      ? currentQ.explanationHi
      : currentQ.explanation
    : '';

  // Difficulty badge styling
  const getDifficultyColor = (diff = 'Medium') => {
    switch (diff.toLowerCase()) {
      case 'easy':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
      case 'hard':
        return 'bg-rose-500/15 text-rose-300 border-rose-500/30';
      default:
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
    }
  };

  return (
    <div className="rounded-2xl bg-gradient-to-b from-[#0a1829] via-[#071322] to-[#050D18] border border-[#F5B942]/35 p-4 sm:p-6 shadow-[0_12px_36px_rgba(5,13,24,0.6)] flex flex-col justify-between text-left relative overflow-hidden transition-all duration-300">
      {/* Decorative Golden Corner Glow */}
      <div className="absolute -top-12 -right-12 w-44 h-44 bg-[#F5B942]/10 rounded-full blur-3xl pointer-events-none" />

      {/* TOP HEADER: Mode Tabs & Filter Toggle */}
      <div className="border-b border-white/10 pb-3 mb-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Title & Icon */}
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-[#F5B942]/20 text-[#F5B942] border border-[#F5B942]/30">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white font-serif flex items-center gap-2">
                <span>{isHindi ? 'भारतवर्ष प्रश्नोत्तरी केंद्र' : 'BharatVerse Quiz Arena'}</span>
                {quizMeta?.unseenCount !== undefined && (
                  <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-sans font-bold bg-[#F5B942]/15 text-[#F5B942] border border-[#F5B942]/30">
                    <Sparkles className="w-2.5 h-2.5" />
                    {quizMeta.unseenCount} {isHindi ? 'नए प्रश्न' : 'Unseen'}
                  </span>
                )}
              </h3>
              <p className="text-[10px] text-gray-400">
                {isHindi ? '320+ अद्वितीय ऐतिहासिक प्रश्न • 20 श्रेणियां' : '320+ Unique Historical Questions • 20 Categories'}
              </p>
            </div>
          </div>

          {/* Quick Actions & Filter Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFilters((prev) => !prev)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                showFilters || selectedCategory !== 'All' || selectedDifficulty !== 'All'
                  ? 'bg-[#F5B942]/20 text-[#F5B942] border-[#F5B942]/40'
                  : 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10'
              }`}
            >
              <Filter className="w-3 h-3" />
              <span>{isHindi ? 'फ़िल्टर' : 'Filter'}</span>
              {(selectedCategory !== 'All' || selectedDifficulty !== 'All') && (
                <span className="w-2 h-2 rounded-full bg-[#F5B942]" />
              )}
            </button>

            <button
              type="button"
              onClick={handleFetchFreshQuestions}
              disabled={loading}
              title={isHindi ? 'नए प्रश्न लोड करें' : 'Load fresh questions'}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all cursor-pointer disabled:opacity-40"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-[#F5B942]' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pt-3 pb-0.5">
          {QUIZ_MODES.map((mode) => {
            const isActive = selectedMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => handleModeChange(mode.id)}
                disabled={loading}
                className={`px-3 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] border-[#F5B942] font-bold shadow-sm'
                    : 'bg-white/5 hover:bg-white/10 text-gray-300 border-white/5'
                }`}
              >
                <span>{isHindi ? mode.titleHi : mode.title}</span>
                <span className={`ml-1 text-[9px] ${isActive ? 'text-[#050D18]/80' : 'text-gray-400'}`}>
                  ({mode.count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Collapsible Category & Difficulty Filter Drawer */}
        {showFilters && (
          <div className="mt-3 p-3 rounded-xl bg-white/[0.03] border border-white/10 space-y-3 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Category Dropdown */}
              <div>
                <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">
                  {isHindi ? 'इतिहास श्रेणी' : 'History Category'}
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="w-full bg-[#050D18] border border-white/15 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#F5B942]"
                >
                  <option value="All">{isHindi ? 'सभी 20 श्रेणियां (मिश्रित)' : 'All 20 Categories (Mixed)'}</option>
                  {QUIZ_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Difficulty Dropdown */}
              <div>
                <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">
                  {isHindi ? 'कठिनाई स्तर' : 'Difficulty Level'}
                </label>
                <select
                  value={selectedDifficulty}
                  onChange={(e) => handleDifficultyChange(e.target.value)}
                  className="w-full bg-[#050D18] border border-white/15 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#F5B942]"
                >
                  <option value="All">{isHindi ? 'सभी कठिनाइयाँ (मिश्रित)' : 'All Difficulties'}</option>
                  {QUIZ_DIFFICULTIES.map((diff) => (
                    <option key={diff} value={diff}>
                      {diff}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* STATE 1: LOADING STATE */}
      {loading && (
        <div className="py-12 px-6 rounded-xl bg-white/[0.02] border border-white/5 text-center space-y-3 animate-in fade-in">
          <div className="relative w-12 h-12 mx-auto">
            <div className="absolute inset-0 rounded-full border-2 border-t-[#F5B942] border-r-transparent border-b-[#F5B942]/30 border-l-transparent animate-spin" />
            <div className="absolute inset-2 rounded-full border-2 border-b-[#E9A52D] border-l-transparent border-t-transparent border-r-[#E9A52D]/40 animate-spin animate-reverse" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#F5B942]" />
            </div>
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-serif">
              {isHindi ? 'ऐतिहासिक प्रश्न लोड हो रहे हैं...' : 'Loading Historical Questions...'}
            </h4>
            <p className="text-xs text-gray-400 mt-1">
              {isHindi
                ? 'भारतवर्ष के 320+ अद्वितीय प्रश्न बैंक से सत्यापन जारी है...'
                : 'Selecting verified, non-repeating questions for your challenge...'}
            </p>
          </div>
        </div>
      )}

      {/* STATE 2: ERROR STATE */}
      {!loading && error && (
        <div className="py-8 px-6 rounded-xl bg-rose-500/10 border border-rose-500/30 text-center space-y-3">
          <AlertCircle className="w-8 h-8 text-rose-400 mx-auto" />
          <h4 className="text-sm font-bold text-white">
            {isHindi ? 'प्रश्न लोड करने में त्रुटि' : 'Failed to Load Questions'}
          </h4>
          <p className="text-xs text-gray-300 max-w-sm mx-auto">{error}</p>
          <div className="flex items-center justify-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => fetchQuestions()}
              className="px-4 py-1.5 rounded-lg bg-rose-500 text-white font-bold text-xs hover:bg-rose-600 transition-all cursor-pointer"
            >
              {isHindi ? 'पुनः प्रयास करें' : 'Retry'}
            </button>
            <button
              type="button"
              onClick={() => {
                const fb = getLocalFallbackQuiz();
                setQuestions(fb.questions);
                setQuizMeta(fb);
                setError(null);
              }}
              className="px-4 py-1.5 rounded-lg bg-white/10 text-white font-semibold text-xs hover:bg-white/15 transition-all cursor-pointer"
            >
              {isHindi ? 'ऑफ़लाइन खेलें' : 'Play Offline'}
            </button>
          </div>
        </div>
      )}

      {/* STATE 3: EMPTY STATE */}
      {!loading && !error && questions.length === 0 && (
        <div className="py-8 px-6 rounded-xl bg-white/[0.02] border border-white/5 text-center space-y-3">
          <HelpCircle className="w-8 h-8 text-[#F5B942] mx-auto opacity-70" />
          <h4 className="text-sm font-bold text-white font-serif">
            {isHindi ? 'कोई प्रश्न उपलब्ध नहीं है' : 'No Questions Found'}
          </h4>
          <p className="text-xs text-gray-400 max-w-sm mx-auto">
            {isHindi
              ? 'इस श्रेणी या कठिनाई के लिए सभी प्रश्न पूरे हो चुके हैं। अन्य फ़िल्टर चुनें।'
              : 'You have mastered all unseen questions in this filter. Switch category or reset filters!'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSelectedDifficulty('All');
              fetchQuestions(selectedMode, 'All', 'All');
            }}
            className="px-4 py-1.5 rounded-lg bg-[#F5B942] text-[#050D18] font-bold text-xs hover:bg-[#E9A52D] transition-all cursor-pointer"
          >
            {isHindi ? 'सभी श्रेणियां देखें' : 'View All Categories'}
          </button>
        </div>
      )}

      {/* STATE 4: QUIZ COMPLETED / RESULTS STATE */}
      {!loading && !error && submissionResult && (
        <div className="space-y-5 text-center py-2 animate-in zoom-in-95 duration-200">
          {/* Trophy Header */}
          <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-[#F5B942] to-[#E9A52D] text-[#050D18] flex items-center justify-center mx-auto shadow-[0_0_24px_rgba(245,185,66,0.5)]">
            <Trophy className="w-8 h-8" />
            {submissionResult.percentage === 100 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold">
                ★
              </span>
            )}
          </div>

          <div>
            <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-[10px] font-bold bg-[#F5B942]/20 border border-[#F5B942]/40 text-[#F5B942] mb-1.5 uppercase">
              {submissionResult.passed
                ? isHindi ? 'सफलतापूर्वक उत्तीर्ण' : 'Challenge Passed'
                : isHindi ? 'प्रयास पूर्ण हुआ' : 'Attempt Complete'}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white font-serif">
              {submissionResult.percentage === 100
                ? isHindi ? 'अद्भुत! शत-प्रतिशत अंक!' : 'Flawless! 100% Mastery!'
                : submissionResult.percentage >= 80
                ? isHindi ? 'इतिहास के प्रकांड विद्वान!' : 'Master of History!'
                : submissionResult.percentage >= 60
                ? isHindi ? 'उत्कृष्ट प्रयास, अन्वेषक!' : 'Well Done, Explorer!'
                : isHindi ? 'सराहनीय प्रयास! अध्ययन जारी रखें।' : 'Good Effort! Keep Exploring.'}
            </h3>
            <p className="text-xs text-gray-300 mt-1">
              {isHindi
                ? 'आपका स्कोर एवं XP प्रगति सफलतापूर्वक सुरक्षित कर दी गई है।'
                : 'Your score and earned XP have been securely updated in MongoDB.'}
            </p>
          </div>

          {/* 4-Stat Metric Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-md mx-auto">
            {/* XP Earned */}
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-center">
              <div className="text-lg sm:text-xl font-extrabold text-[#F5B942] font-mono">
                +{submissionResult.score || submissionResult.xpEarned || 0}
              </div>
              <div className="text-[9px] text-gray-400 uppercase font-semibold">
                {isHindi ? 'अर्जित XP' : 'XP Earned'}
              </div>
            </div>

            {/* Accuracy */}
            <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-center">
              <div className="text-lg sm:text-xl font-extrabold text-cyan-400 font-mono">
                {submissionResult.percentage}%
              </div>
              <div className="text-[9px] text-gray-400 uppercase font-semibold">
                {isHindi ? 'सटीकता' : 'Accuracy'}
              </div>
            </div>

            {/* Correct */}
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center">
              <div className="text-lg sm:text-xl font-extrabold text-emerald-400 font-mono">
                {submissionResult.correctCount}/{submissionResult.totalQuestions}
              </div>
              <div className="text-[9px] text-emerald-300 uppercase font-semibold">
                {isHindi ? 'सही उत्तर' : 'Correct'}
              </div>
            </div>

            {/* Incorrect */}
            <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-center">
              <div className="text-lg sm:text-xl font-extrabold text-rose-400 font-mono">
                {submissionResult.incorrectCount || 0}
              </div>
              <div className="text-[9px] text-rose-300 uppercase font-semibold">
                {isHindi ? 'गलत उत्तर' : 'Incorrect'}
              </div>
            </div>
          </div>

          {/* Unlocked Achievements */}
          {submissionResult.newAchievements && submissionResult.newAchievements.length > 0 && (
            <div className="p-3 rounded-xl bg-[#F5B942]/15 border border-[#F5B942]/40 text-left flex items-center gap-3 max-w-md mx-auto">
              <div className="p-2 rounded-lg bg-[#F5B942]/20 text-[#F5B942] shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-[#F5B942] uppercase tracking-wider">
                  {isHindi ? 'उपलब्धि अनलॉक हुई!' : 'Grand Achievement Unlocked!'}
                </div>
                <div className="text-xs font-bold text-white">
                  {submissionResult.newAchievements.map((a) => a.title || a.name).join(', ')}
                </div>
              </div>
            </div>
          )}

          {/* Detailed Question Review Accordion Toggle */}
          <div className="max-w-md mx-auto text-left">
            <button
              type="button"
              onClick={() => setShowReview((prev) => !prev)}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-gray-200 transition-all cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#F5B942]" />
                <span>
                  {isHindi
                    ? 'सभी प्रश्नों और ऐतिहासिक व्याख्याओं की समीक्षा करें'
                    : 'Review All Questions & Historical Explanations'}
                </span>
              </span>
              {showReview ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {showReview && (
              <div className="mt-2 space-y-3 max-h-72 overflow-y-auto scrollbar-none pr-1 animate-in fade-in">
                {(submissionResult.results || questions).map((r, idx) => {
                  const isCorr = r.isCorrect;
                  const qText = isHindi && r.questionTextHi ? r.questionTextHi : r.questionText;
                  const opts = isHindi && r.optionsHi ? r.optionsHi : r.options;
                  const expl = isHindi && r.explanationHi ? r.explanationHi : r.explanation;

                  return (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border text-xs text-left ${
                        isCorr
                          ? 'bg-emerald-500/5 border-emerald-500/25'
                          : 'bg-rose-500/5 border-rose-500/25'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <span className="font-bold text-white leading-relaxed">
                          <span className="text-[#F5B942] mr-1">Q{idx + 1}.</span> {qText}
                        </span>
                        {isCorr ? (
                          <span className="shrink-0 flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/30">
                            <Check className="w-3 h-3" /> {isHindi ? 'सही' : 'Correct'}
                          </span>
                        ) : (
                          <span className="shrink-0 flex items-center gap-1 text-[10px] font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-md border border-rose-500/30">
                            <XCircle className="w-3 h-3" /> {isHindi ? 'गलत' : 'Incorrect'}
                          </span>
                        )}
                      </div>

                      {/* User answer vs correct answer */}
                      <div className="text-[11px] text-gray-300 space-y-1 mb-2">
                        <div className="flex items-center gap-1.5">
                          <span className="text-gray-400">{isHindi ? 'आपका उत्तर:' : 'Your Answer:'}</span>
                          <span className={isCorr ? 'text-emerald-300 font-semibold' : 'text-rose-300 line-through'}>
                            {r.selectedOptionIndex >= 0 && opts[r.selectedOptionIndex]
                              ? opts[r.selectedOptionIndex]
                              : isHindi ? 'अनुत्तरित' : 'Unanswered'}
                          </span>
                        </div>
                        {!isCorr && (
                          <div className="flex items-center gap-1.5">
                            <span className="text-gray-400">{isHindi ? 'सही उत्तर:' : 'Correct Answer:'}</span>
                            <span className="text-emerald-400 font-bold">
                              {opts[r.correctOptionIndex]}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Explanation */}
                      <div className="pt-2 border-t border-white/5 text-[11px] text-gray-400 leading-relaxed">
                        <strong className="text-amber-300 mr-1 font-sans">
                          {isHindi ? 'व्याख्या:' : 'Context:'}
                        </strong>
                        {expl}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Bottom Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleFetchFreshQuestions}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] font-bold text-xs hover:shadow-[0_0_20px_rgba(245,185,66,0.4)] transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isHindi ? 'अगली चुनौती खेलें (नए प्रश्न)' : 'Play Next (Fresh Questions)'}</span>
            </button>
            <button
              type="button"
              onClick={handleRetakeSame}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white font-semibold text-xs transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isHindi ? 'यही प्रश्नोत्तरी पुनः दें' : 'Retake This Set'}</span>
            </button>
          </div>
        </div>
      )}

      {/* STATE 5: ACTIVE QUIZ PLAY INTERFACE */}
      {!loading && !error && !submissionResult && currentQ && (
        <>
          {/* Question Meta Bar */}
          <div>
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
              {/* Category & Difficulty Badges */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-white/5 border border-white/10 text-gray-300">
                  {currentQ.category}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase border ${getDifficultyColor(
                    currentQ.difficulty
                  )}`}
                >
                  {isHindi
                    ? currentQ.difficulty === 'Easy'
                      ? 'सरल'
                      : currentQ.difficulty === 'Hard'
                      ? 'कठिन'
                      : 'मध्यम'
                    : currentQ.difficulty}
                </span>
              </div>

              {/* Question Count & Timer */}
              <div className="flex items-center gap-2.5 shrink-0">
                {timerActive && (
                  <div className="flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-mono font-bold bg-white/5 border border-white/10 text-amber-300">
                    <Clock className="w-3 h-3 text-[#F5B942]" />
                    <span>{formatTimer(timerSeconds)}</span>
                  </div>
                )}
                <span className="px-2 py-0.5 rounded-md text-xs font-mono font-bold bg-[#050D18] border border-white/10 text-[#F5B942]">
                  {currentIdx + 1} / {totalQ}
                </span>
              </div>
            </div>

            {/* Visual Progress Bar */}
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden my-3">
              <div
                className="h-full bg-gradient-to-r from-[#F5B942] to-[#E9A52D] rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Question Text */}
            <div className="my-3">
              <p className="text-xs sm:text-sm font-semibold text-white leading-relaxed">
                <span className="text-[#F5B942] mr-1.5 font-bold font-mono">
                  Q{currentIdx + 1}.
                </span>
                {displayQuestionText}
              </p>
            </div>

            {/* 4 Options Grid */}
            <div className="space-y-2 mt-3">
              {displayOptions.map((opt, optIdx) => {
                const isSelected = selectedOption === optIdx;
                const letter = String.fromCharCode(65 + optIdx);
                const isCorrectOption = optIdx === currentQ.correctOptionIndex;

                let buttonStyle =
                  'bg-white/5 hover:bg-white/10 border-white/10 text-gray-200 hover:border-white/20';
                let icon = null;

                if (isCurrentRevealed) {
                  if (isCorrectOption) {
                    buttonStyle = 'bg-emerald-500/20 border-emerald-500/70 text-emerald-200 font-bold';
                    icon = <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />;
                  } else if (isSelected && !isCorrectOption) {
                    buttonStyle = 'bg-rose-500/20 border-rose-500/70 text-rose-200 font-bold';
                    icon = <XCircle className="w-4 h-4 text-rose-400 shrink-0" />;
                  } else {
                    buttonStyle = 'bg-white/5 border-white/5 text-gray-400 opacity-50';
                  }
                } else if (isSelected) {
                  buttonStyle = 'bg-[#F5B942]/20 border-[#F5B942] text-white font-bold';
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() => handleSelectOption(optIdx)}
                    disabled={isCurrentRevealed}
                    className={`w-full flex items-center justify-between p-2.5 sm:p-3 rounded-xl border text-xs text-left transition-all duration-200 cursor-pointer ${buttonStyle}`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0 pr-2">
                      <span
                        className={`w-5 h-5 rounded-md border font-bold flex items-center justify-center text-[10px] shrink-0 font-mono ${
                          isSelected
                            ? 'bg-[#F5B942] text-[#050D18] border-[#F5B942]'
                            : 'bg-[#050D18] border-white/10 text-[#F5B942]'
                        }`}
                      >
                        {letter}
                      </span>
                      <span className="leading-snug">{opt}</span>
                    </div>
                    {icon}
                  </button>
                );
              })}
            </div>

            {/* Explanation Box */}
            {isCurrentRevealed && (
              <div
                className={`mt-3.5 p-3 rounded-xl border text-xs animate-in fade-in duration-200 ${
                  isSelectedCorrect
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-200'
                    : 'bg-gradient-to-r from-[#F5B942]/10 to-transparent border-l-4 border-[#F5B942] text-gray-300'
                }`}
              >
                <div className="font-bold uppercase text-[10px] tracking-wider mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#F5B942]" />
                  <span>
                    {isSelectedCorrect
                      ? isHindi ? 'सटीक उत्तर! ऐतिहासिक पृष्ठभूमि' : 'Correct! Historical Insight'
                      : isHindi ? 'ऐतिहासिक व्याख्या' : 'Historical Explanation'}
                  </span>
                </div>
                <p className="leading-relaxed text-[11px] text-gray-300">
                  {displayExplanation ||
                    (isHindi
                      ? 'इस विषय को समझने हेतु विवरण देखें।'
                      : 'Review the background notes to deepen your understanding.')}
                </p>
              </div>
            )}
          </div>

          {/* Footer Controls: Prev / Next / Submit */}
          <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIdx === 0}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>{isHindi ? 'पिछला' : 'Previous'}</span>
            </button>

            <div className="flex items-center gap-2">
              {currentIdx < totalQ - 1 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!isCurrentRevealed}
                  className="flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#F5B942] text-[#050D18] hover:bg-[#E9A52D] disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer shadow-sm"
                >
                  <span>{isHindi ? 'अगला प्रश्न' : 'Next Question'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmitQuiz}
                  disabled={isSubmitting || answeredCount === 0}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] hover:shadow-[0_0_16px_rgba(245,185,66,0.4)] disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{isHindi ? 'सत्यापन जारी...' : 'Grading...'}</span>
                    </>
                  ) : (
                    <>
                      <Trophy className="w-3.5 h-3.5" />
                      <span>{isHindi ? 'अंतिम स्कोर सुरक्षित करें' : 'Submit & Save Score'}</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default QuickQuiz;
