import React from 'react';
import { Crown, Flame, AlertCircle, RefreshCw, Trophy, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const Leaderboard = ({ leaderboard = [], loading = false, error = null, onRetry }) => {
  const { t, isHindi } = useLanguage();

  const getRankBadge = (rank) => {
    if (rank === 1) {
      return (
        <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-yellow-500 to-amber-300 text-[#050D18] flex items-center justify-center font-black text-xs shadow-[0_0_12px_rgba(245,185,66,0.6)] shrink-0">
          1
        </div>
      );
    }
    if (rank === 2) {
      return (
        <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-gray-300 to-slate-100 text-[#050D18] flex items-center justify-center font-bold text-xs shadow shrink-0">
          2
        </div>
      );
    }
    if (rank === 3) {
      return (
        <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-700 to-amber-500 text-white flex items-center justify-center font-bold text-xs shadow shrink-0">
          3
        </div>
      );
    }
    return (
      <span className="text-xs font-bold text-gray-400 w-7 text-center shrink-0">
        #{rank}
      </span>
    );
  };

  const getStatusLabel = (status) => {
    if (!status) return null;
    if (isHindi) {
      if (status.includes('Grand Heritage Master')) return 'वरिष्ठ इतिहास मर्मज्ञ';
      if (status.includes('Distinguished Scholar')) return 'विद्वान अध्येता';
      if (status.includes('Historical Voyager')) return 'ऐतिहासिक यात्री';
      if (status.includes('Heritage Seeker') || status.includes('Heritage Explorer')) return 'धरोहर खोजी';
      if (status.includes('Novice Explorer') || status.includes('Novice')) return 'नव अन्वेषक';
      return status;
    }
    return status;
  };

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-[#071827]/90 backdrop-blur-xl border border-white/10 shadow-lg flex flex-col justify-between select-none text-left h-full min-w-0">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4 gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
              <Crown className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 className="font-serif-title font-bold text-base sm:text-lg text-white truncate">
                {t('leaderboard.title', isHindi ? 'अन्वेषक लीडरबोर्ड' : 'Explorer Leaderboard')}
              </h3>
              <p className="text-[11px] text-gray-400 truncate">
                {t('leaderboard.subtitle', isHindi ? 'विरासत अध्ययन अंकों (XP) द्वारा रैंक किए गए शीर्ष विद्वान' : 'Top scholars ranked by heritage learning points (XP)')}
              </p>
            </div>
          </div>
          <span className="text-[11px] text-gray-400 font-semibold flex items-center gap-1 shrink-0 px-2 py-0.5 rounded-full bg-white/5 border border-white/10">
            <Flame className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            {t('leaderboard.liveRankings', isHindi ? 'लाइव रैंकिंग' : 'Live Rankings')}
          </span>
        </div>

        {/* Dynamic Content: Loading Skeleton / Error State / Empty State / Ranked List */}
        {loading ? (
          <div className="space-y-2.5 py-2">
            <div className="p-3 text-center text-xs text-amber-400/80 flex items-center justify-center gap-2">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              <span>{t('leaderboard.loading', isHindi ? 'डेटाबेस से लाइव रैंकिंग प्राप्त की जा रही है...' : 'Retrieving live rankings from MongoDB...')}</span>
            </div>
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/5 animate-pulse"
              >
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-white/10" />
                  <div className="w-9 h-9 rounded-full bg-white/10" />
                  <div className="space-y-1.5">
                    <div className="w-24 h-3 bg-white/10 rounded" />
                    <div className="w-16 h-2 bg-white/10 rounded" />
                  </div>
                </div>
                <div className="w-12 h-4 bg-white/10 rounded" />
              </div>
            ))}
          </div>
        ) : error && leaderboard.length === 0 ? (
          <div className="p-6 rounded-xl bg-red-500/10 border border-red-500/30 text-center space-y-3 my-2">
            <AlertCircle className="w-6 h-6 text-red-400 mx-auto" />
            <p className="text-xs text-red-200">
              {error || t('leaderboard.error', isHindi ? 'भारतवर्ष सर्वर से लीडरबोर्ड लोड करने में असमर्थ।' : 'Unable to load leaderboard from BharatVerse server.')}
            </p>
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-200 text-xs font-semibold transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{t('leaderboard.retry', isHindi ? 'पुनः प्रयास करें' : 'Retry')}</span>
              </button>
            )}
          </div>
        ) : leaderboard.length === 0 ? (
          <div className="p-8 text-center rounded-xl bg-white/[0.02] border border-dashed border-white/10 space-y-2 my-2">
            <Trophy className="w-8 h-8 text-gray-500 mx-auto opacity-40" />
            <p className="text-xs text-gray-400 max-w-xs mx-auto leading-relaxed">
              {t('leaderboard.empty', isHindi ? 'अभी कोई अन्वेषक रैंकिंग उपलब्ध नहीं है। अंक (XP) अर्जित करने और बढ़त बनाने के लिए पाठ और प्रश्नोत्तरी पूरी करें!' : 'No explorer rankings available yet. Complete lessons and quizzes to earn XP and take the lead!')}
            </p>
          </div>
        ) : (
          <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
            {leaderboard.map((student) => {
              const statusText = getStatusLabel(student.status);
              return (
                <div
                  key={student.studentId}
                  className={`flex items-center justify-between p-2.5 sm:p-3 rounded-xl border transition-all duration-200 ${
                    student.isCurrentUser
                      ? 'bg-[#F5B942]/15 border-[#F5B942] ring-1 ring-[#F5B942]/40 shadow-[0_0_15px_rgba(245,185,66,0.2)]'
                      : 'bg-[#050D18]/70 border-white/5 hover:border-white/15'
                  }`}
                >
                  {/* Left: Rank + Avatar + Name + Status */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="shrink-0 flex items-center justify-center">
                      {getRankBadge(student.rank)}
                    </div>

                    <div className="w-9 h-9 rounded-full border border-white/20 overflow-hidden bg-[#071827] shrink-0">
                      <img
                        src={student.profileImage || '/assets/user-avatar.png'}
                        alt={student.fullName}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = '/assets/user-avatar.png';
                        }}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="text-xs sm:text-sm font-bold text-white truncate">
                          {student.fullName}
                        </span>
                        {student.isCurrentUser && (
                          <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-[#F5B942] text-[#050D18] font-black uppercase tracking-wider shrink-0">
                            {t('leaderboard.you', isHindi ? 'आप' : 'YOU')}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] text-gray-400 truncate">
                        <span>
                          {t('leaderboard.rank', isHindi ? 'रैंक' : 'Rank')} {student.rank}
                        </span>
                        {statusText && (
                          <>
                            <span className="text-gray-600">•</span>
                            <span className="text-gray-300 truncate">{statusText}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Actual XP Score */}
                  <div className="text-right shrink-0 pl-3">
                    <span className="font-serif-title font-bold text-xs sm:text-sm text-[#F5B942] block">
                      {student.totalXP}{' '}
                      <span className="text-[10px] font-sans text-gray-400 font-normal">
                        {t('leaderboard.xp', isHindi ? 'अंक' : 'XP')}
                      </span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;
