import React from 'react';
import { TrendingUp, ShieldCheck, Trophy, Zap, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const StatsCards = ({ stats, overview }) => {
  const { isHindi } = useLanguage();
  const data = stats || overview?.data || overview || {};
  const learningPercentage = data.learningProgressPercentage ?? data.overallProgress ?? data.topicsCompleted?.percentage ?? 0;
  const questsCompleted = data.questsCompleted ?? data.topicsCompleted?.completed ?? 0;
  const achievementsEarned = data.achievementsEarned ?? data.achievements?.totalEarned ?? 0;
  const totalXP = data.totalXP ?? (questsCompleted * 50);

  const cards = [
    {
      id: 'progress',
      title: isHindi ? 'अध्ययन प्रगति' : 'Learning Progress',
      value: `${learningPercentage}%`,
      subtitle: learningPercentage === 0
        ? (isHindi ? 'पहला मॉड्यूल शुरू करें' : 'Start your first module')
        : (isHindi ? `पाठ्यक्रम का ${learningPercentage}% पूरा हुआ` : `${learningPercentage}% of syllabus mastered`),
      icon: TrendingUp,
      color: 'from-amber-500/20 to-[#F5B942]/10',
      iconColor: 'text-[#F5B942]',
      borderColor: 'border-[#F5B942]/30',
      hasBar: true,
      barPercent: learningPercentage,
    },
    {
      id: 'quests',
      title: isHindi ? 'पूर्ण किए गए अभियान' : 'Quests Completed',
      value: questsCompleted,
      subtitle: questsCompleted === 0
        ? (isHindi ? '० ऐतिहासिक अभियान पूर्ण' : '0 historical quests solved')
        : (isHindi ? `${questsCompleted} अभियान सफलतापूर्वक पूरे` : `${questsCompleted} quests accomplished`),
      icon: ShieldCheck,
      color: 'from-blue-500/20 to-cyan-500/10',
      iconColor: 'text-cyan-400',
      borderColor: 'border-cyan-500/30',
      hasBar: false,
    },
    {
      id: 'achievements',
      title: isHindi ? 'अर्जित उपलब्धियां' : 'Achievements Earned',
      value: achievementsEarned,
      subtitle: achievementsEarned === 0
        ? (isHindi ? 'अभी कोई बैज अनलॉक नहीं' : 'No badges unlocked yet')
        : (isHindi ? `${achievementsEarned} बैज अनलॉक किए गए` : `${achievementsEarned} badges unlocked`),
      icon: Trophy,
      color: 'from-yellow-500/20 to-amber-500/10',
      iconColor: 'text-yellow-400',
      borderColor: 'border-yellow-500/30',
      hasBar: false,
    },
    {
      id: 'xp',
      title: isHindi ? 'कुल अध्ययन अंक' : 'Total Learning Points',
      value: `${totalXP} XP`,
      subtitle: totalXP === 0
        ? (isHindi ? 'अभियानों और खेलों से XP अर्जित करें' : 'Earn XP through quests & games')
        : (isHindi ? 'संचित ऐतिहासिक अनुभव' : 'Accumulated heritage experience'),
      icon: Zap,
      color: 'from-orange-500/20 to-amber-600/10',
      iconColor: 'text-amber-400',
      borderColor: 'border-amber-500/30',
      hasBar: false,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 select-none">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            className={`relative p-5 rounded-2xl bg-gradient-to-br ${card.color} bg-[#071827]/90 backdrop-blur-xl border ${card.borderColor} shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between group overflow-hidden`}
          >
            {/* Ambient Background Glow */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#F5B942]/5 rounded-full blur-xl pointer-events-none group-hover:scale-150 transition-transform" />

            {/* Header: Title and Icon */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs sm:text-sm font-semibold text-[#D1D5DB] tracking-wide">
                {card.title}
              </span>
              <div className={`w-9 h-9 rounded-xl bg-[#050D18]/90 border border-white/10 flex items-center justify-center shrink-0 shadow ${card.iconColor}`}>
                <Icon className="w-4.5 h-4.5" />
              </div>
            </div>

            {/* Value Display */}
            <div className="my-1">
              <span className="font-serif-title font-bold text-2xl sm:text-3xl text-white tracking-tight drop-shadow-sm">
                {card.value}
              </span>
            </div>

            {/* Progress Bar (For Learning Progress) or Subtitle */}
            {card.hasBar ? (
              <div className="mt-3">
                <div className="w-full bg-[#050D18] h-2 rounded-full overflow-hidden border border-white/10 p-0.5">
                  <div
                    className="bg-gradient-to-r from-[#F5B942] to-[#E9A52D] h-full rounded-full transition-all duration-700 shadow-[0_0_8px_#F5B942]"
                    style={{ width: `${Math.max(card.barPercent, 2)}%` }}
                  />
                </div>
                <p className="text-[11px] text-gray-400 mt-2 truncate font-medium">
                  {card.subtitle}
                </p>
              </div>
            ) : (
              <div className="mt-2 pt-2 border-t border-white/5 flex items-center gap-1.5 text-[11px] text-gray-400">
                <Sparkles className="w-3.5 h-3.5 text-[#F5B942] shrink-0" />
                <span className="truncate font-medium">{card.subtitle}</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StatsCards;
