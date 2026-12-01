import React, { useState } from 'react';
import {
  RotateCcw,
  Target,
  Trophy,
  CheckCircle2,
  XCircle,
  Clock,
  HelpCircle,
  BarChart3,
  AlertTriangle,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const QuizPerformanceCard = ({
  performance,
  loading = false,
  onReset,
  isResetting = false,
}) => {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const { isHindi } = useLanguage();

  const {
    totalQuizzes = 0,
    totalQuestions = 0,
    totalCorrect = 0,
    totalIncorrect = 0,
    accuracy = 0,
    averageScore = 0,
    bestScore = 0,
    latestScore = 0,
    totalQuizXP = 0,
    learnerLevel = null,
    lastAttemptDate = null,
    recentAttempts = [],
  } = performance || {};

  // Circular progress calculations for Accuracy
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (Math.min(100, Math.max(0, accuracy)) / 100) * circumference;

  // Format last attempt date
  const formatLastAttempt = (dateStr) => {
    if (!dateStr) return isHindi ? 'अभी तक कोई प्रयास नहीं' : 'No quizzes attempted yet';
    try {
      const d = new Date(dateStr);
      return new Intl.DateTimeFormat(isHindi ? 'hi-IN' : 'en-IN', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(d);
    } catch (_e) {
      return isHindi ? 'हाल ही में' : 'Recently';
    }
  };

  // Performance summary badge
  const getPerformanceBadge = () => {
    if (learnerLevel && learnerLevel.title) {
      const text = isHindi ? learnerLevel.titleHi || learnerLevel.title : learnerLevel.title;
      return {
        text,
        color:
          learnerLevel.tier === 'Grandmaster' || learnerLevel.tier === 'Master'
            ? 'text-[#F5B942] bg-[#F5B942]/10 border-[#F5B942]/30 shadow-[0_0_12px_rgba(245,185,66,0.2)]'
            : learnerLevel.tier === 'Scholar'
            ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
            : 'text-amber-400 bg-amber-500/10 border-amber-500/20',
      };
    }
    if (totalQuizzes === 0) {
      return { text: isHindi ? 'नया अन्वेषक' : 'New Explorer', color: 'text-gray-400 bg-white/5 border-white/10' };
    }
    if (accuracy >= 85) {
      return {
        text: isHindi ? 'विद्वान स्तर' : 'Scholar Level',
        color: 'text-[#F5B942] bg-[#F5B942]/10 border-[#F5B942]/30 shadow-[0_0_12px_rgba(245,185,66,0.2)]',
      };
    }
    if (accuracy >= 70) {
      return { text: isHindi ? 'दक्ष' : 'Proficient', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' };
    }
    if (accuracy >= 50) {
      return { text: isHindi ? 'प्रगतिशील' : 'Developing', color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' };
    }
    return { text: isHindi ? 'अभ्यास की आवश्यकता' : 'Needs Practice', color: 'text-rose-400 bg-rose-500/10 border-rose-500/20' };
  };

  const badge = getPerformanceBadge();

  const handleConfirmReset = async () => {
    if (onReset) {
      await onReset();
    }
    setShowConfirmModal(false);
  };

  return (
    <>
      <div className="rounded-2xl bg-gradient-to-b from-[#0a1829] via-[#071322] to-[#050D18] border border-white/10 hover:border-[#F5B942]/40 p-5 shadow-[0_12px_36px_rgba(5,13,24,0.5)] flex flex-col justify-between text-left relative overflow-hidden transition-all duration-300">
        {/* Decorative Golden Ambient Glow */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-[#F5B942]/10 rounded-full blur-2xl pointer-events-none" />

        <div>
          {/* Card Header with Title and Reset Action Button */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-[#F5B942]/20 to-[#E9A52D]/10 text-[#F5B942] border border-[#F5B942]/30">
                <BarChart3 className="w-3.5 h-3.5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-white font-serif tracking-tight">
                  {isHindi ? 'प्रश्नोत्तरी प्रदर्शन' : 'Quiz Performance'}
                </h3>
                <p className="text-[10px] text-gray-400">
                  {isHindi ? 'सत्यापित छात्र विश्लेषण' : 'Authenticated student analytics'}
                </p>
              </div>
            </div>

            {/* Reset Progress Button */}
            <button
              type="button"
              onClick={() => setShowConfirmModal(true)}
              disabled={isResetting || loading || totalQuizzes === 0}
              title={totalQuizzes === 0 ? (isHindi ? 'रीसेट करने के लिए कोई रिकॉर्ड नहीं' : 'No quiz records to reset') : (isHindi ? 'प्रश्नोत्तरी इतिहास रीसेट करें' : 'Reset quiz performance history')}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-rose-500/15 border border-white/10 hover:border-rose-500/30 text-gray-300 hover:text-rose-300 text-xs font-semibold transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed group"
            >
              <RotateCcw className={`w-3.5 h-3.5 transition-transform group-hover:-rotate-90 ${isResetting ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">{isHindi ? 'रीसेट करें' : 'Reset Progress'}</span>
              <span className="sm:hidden">{isHindi ? 'रीसेट' : 'Reset'}</span>
            </button>
          </div>

          {/* Overall Accuracy Highlight with Visual Circular Progress Indicator */}
          <div className="my-4 p-4 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between gap-4">
            {/* Left: Accuracy Stats & Performance Summary */}
            <div className="space-y-1 text-left">
              <div className="text-[11px] font-mono uppercase tracking-wider text-gray-400">
                {isHindi ? 'कुल सटीकता दर' : 'Overall Accuracy'}
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-[#F5B942] font-serif tracking-tight flex items-baseline gap-1">
                {accuracy}
                <span className="text-xl font-sans font-bold text-[#F5B942]/80">%</span>
              </div>
              <div className="pt-0.5 flex flex-wrap items-center gap-1.5">
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold border ${badge.color}`}>
                  <Sparkles className="w-2.5 h-2.5" />
                  {badge.text}
                </span>
                {totalQuizXP > 0 && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#F5B942]/10 text-[#F5B942] border border-[#F5B942]/20 font-mono">
                    +{totalQuizXP} XP
                  </span>
                )}
              </div>
            </div>

            {/* Right: Circular Progress Indicator Ring */}
            <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
              <svg className="w-20 h-20 -rotate-90 transform" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth="6"
                  className="text-black/60"
                  fill="transparent"
                />
                <circle
                  cx="40"
                  cy="40"
                  r={radius}
                  stroke="url(#accuracyGradient)"
                  strokeWidth="6"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-700 ease-out"
                />
                <defs>
                  <linearGradient id="accuracyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F5B942" />
                    <stop offset="100%" stopColor="#F97316" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <Target className="w-5 h-5 text-[#F5B942]" />
              </div>
            </div>
          </div>

          {/* Section A: Total Quizzes & Questions Answered Breakdown */}
          <div className="space-y-2 mb-4">
            <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider font-mono">
              {isHindi ? 'प्रश्नों का विवरण' : 'Question Breakdown'}
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                <span className="text-gray-400">{isHindi ? 'कुल प्रश्नोत्तरी:' : 'Total Quizzes:'}</span>
                <span className="font-bold text-white font-mono">{totalQuizzes}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                <span className="text-gray-400">{isHindi ? 'उत्तर दिए गए:' : 'Answered:'}</span>
                <span className="font-bold text-white font-mono">{totalQuestions}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 flex items-center justify-between">
                <div className="flex items-center gap-1 text-emerald-400">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{isHindi ? 'सही:' : 'Correct:'}</span>
                </div>
                <span className="font-bold text-emerald-400 font-mono">{totalCorrect}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-rose-500/5 border border-rose-500/20 flex items-center justify-between">
                <div className="flex items-center gap-1 text-rose-400">
                  <XCircle className="w-3 h-3" />
                  <span>{isHindi ? 'गलत:' : 'Incorrect:'}</span>
                </div>
                <span className="font-bold text-rose-400 font-mono">{totalIncorrect}</span>
              </div>
            </div>
          </div>

          {/* Section B: Score Breakdown (Average, Best, Latest) */}
          <div className="space-y-2 mb-4">
            <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider font-mono">
              {isHindi ? 'स्कोर इतिहास' : 'Score History'}
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-[10px] text-gray-400">{isHindi ? 'औसत' : 'Average'}</div>
                <div className="text-sm sm:text-base font-bold text-amber-300 font-serif mt-0.5">
                  {averageScore}%
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-[10px] text-gray-400 flex items-center justify-center gap-0.5">
                  <Trophy className="w-2.5 h-2.5 text-[#F5B942]" />
                  <span>{isHindi ? 'सर्वश्रेष्ठ' : 'Best'}</span>
                </div>
                <div className="text-sm sm:text-base font-bold text-[#F5B942] font-serif mt-0.5">
                  {bestScore}%
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
                <div className="text-[10px] text-gray-400">{isHindi ? 'नवीनतम' : 'Latest'}</div>
                <div className="text-sm sm:text-base font-bold text-cyan-300 font-serif mt-0.5">
                  {latestScore}%
                </div>
              </div>
            </div>
          </div>

          {/* Section C: Recent Quiz Activity */}
          {recentAttempts && recentAttempts.length > 0 && (
            <div className="space-y-1.5 mb-4">
              <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider font-mono flex items-center justify-between">
                <span>{isHindi ? 'हालिया प्रदर्शन' : 'Recent Performance'}</span>
                <span className="text-[10px] text-[#F5B942]">{isHindi ? 'अंतिम प्रयास' : 'latest attempts'}</span>
              </div>
              <div className="space-y-1.5 max-h-36 overflow-y-auto scrollbar-none pr-0.5">
                {recentAttempts.slice(0, 3).map((att) => (
                  <div
                    key={att.id || att._id}
                    className="p-2 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between text-xs"
                  >
                    <div className="truncate max-w-[170px] text-left">
                      <div className="font-semibold text-gray-200 truncate">{att.quizTitle}</div>
                      <div className="text-[10px] text-gray-400 font-mono">
                        {att.correctAnswers}/{att.totalQuestions} {isHindi ? 'सही' : 'correct'}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span
                        className={`font-mono font-bold px-2 py-0.5 rounded-md text-[11px] border ${
                          att.percentage >= 80
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
                            : att.percentage >= 60
                            ? 'bg-amber-500/10 text-amber-300 border-amber-500/25'
                            : 'bg-rose-500/10 text-rose-400 border-rose-500/25'
                        }`}
                      >
                        {att.percentage}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer: Dynamic Last Attempt Date */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-400">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3 h-3 text-[#F5B942]" />
            <span>{isHindi ? 'अंतिम प्रयास:' : 'Last Attempt:'}</span>
          </div>
          <span className="font-medium text-gray-300 truncate max-w-[170px]" title={lastAttemptDate ? new Date(lastAttemptDate).toLocaleString() : ''}>
            {formatLastAttempt(lastAttemptDate)}
          </span>
        </div>
      </div>

      {/* Confirmation Modal for Resetting Quiz History */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md rounded-2xl bg-gradient-to-b from-[#0b1b2d] via-[#071322] to-[#050D18] border border-[#F5B942]/30 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] text-left">
            <div className="flex items-start gap-3.5 mb-4">
              <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400 shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-serif font-bold text-white tracking-tight">
                  {isHindi ? 'प्रश्नोत्तरी इतिहास रीसेट करें?' : 'Reset Quiz Performance History?'}
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  {isHindi ? 'यह कार्रवाई स्थायी है और केवल आपके खाते पर लागू होती है।' : 'This action is permanent and applies only to your account.'}
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-gray-300 space-y-2 mb-6">
              <p>
                {isHindi
                  ? `रीसेट करने से आपके ${totalQuizzes} प्रश्नोत्तरी प्रयास, स्कोर, सटीकता आंकड़े और उत्तर विवरण हटा दिए जाएंगे।`
                  : `Resetting will clear your ${totalQuizzes} quiz attempts, recorded scores, accuracy statistics, and answered question metrics.`}
              </p>
              <p className="text-emerald-400 text-[11px]">
                {isHindi
                  ? '✓ आपकी पाठ्यक्रम प्रगति, अध्ययन किए गए युग, पढ़ी गई कथाएँ, XP और उपलब्धियाँ नहीं हटाई जाएंगी।'
                  : '✓ Your curriculum learning progress, explored periods, completed stories, bookmarks, XP, and achievements will NOT be deleted.'}
              </p>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                disabled={isResetting}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-gray-300 hover:text-white text-xs font-semibold transition-all cursor-pointer"
              >
                {isHindi ? 'रद्द करें' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                disabled={isResetting}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white text-xs font-bold shadow-lg transition-all cursor-pointer disabled:opacity-50"
              >
                {isResetting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>{isHindi ? 'रीसेट हो रहा है...' : 'Resetting...'}</span>
                  </>
                ) : (
                  <>
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{isHindi ? 'रीसेट की पुष्टि करें' : 'Confirm Reset'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default QuizPerformanceCard;
