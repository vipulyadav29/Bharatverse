import React from 'react';
import { Award, Compass, Landmark, Trophy, Globe, Flame } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const ProfileStatsCards = ({ statistics }) => {
  const { isHindi } = useLanguage();

  const statsList = [
    {
      title: isHindi ? 'वर्तमान स्तर' : 'Current Level',
      value: isHindi ? `स्तर ${statistics?.level || 1}` : `Level ${statistics?.level || 1}`,
      subtitle: isHindi ? 'इतिहास अन्वेषक' : (statistics?.levelTitle || 'History Explorer'),
      icon: Award,
      color: 'text-amber-400',
      bgColor: 'bg-amber-400/10',
      borderColor: 'border-amber-400/30',
    },
    {
      title: isHindi ? 'पूर्ण किए गए अभियान' : 'Quests Completed',
      value: statistics?.questsCompleted ?? 0,
      subtitle: isHindi ? 'नालंदा एवं अन्य' : 'Nalanda & Beyond',
      icon: Compass,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-400/10',
      borderColor: 'border-emerald-400/30',
    },
    {
      title: isHindi ? 'अन्वेषित स्मारक' : 'Monuments Explored',
      value: statistics?.monumentsExplored ?? 0,
      subtitle: isHindi ? '3D विरासत स्थल' : '3D Heritage Sites',
      icon: Landmark,
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/10',
      borderColor: 'border-blue-400/30',
    },
    {
      title: isHindi ? 'अर्जित बैज' : 'Badges Earned',
      value: statistics?.badgesEarned ?? 0,
      subtitle: isHindi ? 'सत्यापित प्रवीणता' : 'Verified Mastery',
      icon: Trophy,
      color: 'text-[#F5B942]',
      bgColor: 'bg-[#F5B942]/10',
      borderColor: 'border-[#F5B942]/30',
    },
    {
      title: isHindi ? 'वैश्विक रैंक' : 'Global Rank',
      value: `#${statistics?.globalRank ?? 1}`,
      subtitle: isHindi ? `${statistics?.totalXP || 0} कुल अंक` : `${statistics?.totalXP || 0} Total XP`,
      icon: Globe,
      color: 'text-purple-400',
      bgColor: 'bg-purple-400/10',
      borderColor: 'border-purple-400/30',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-left">
      {statsList.map((st, idx) => {
        const Icon = st.icon;

        return (
          <div
            key={idx}
            className={`p-4 rounded-2xl border ${st.borderColor} bg-[#071829] shadow-lg flex flex-col justify-between space-y-3 transition-transform hover:scale-[1.02]`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400 font-medium">
                {st.title}
              </span>
              <div className={`p-2 rounded-xl ${st.bgColor} ${st.color}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div>
              <div className={`text-xl sm:text-2xl font-black ${st.color} font-serif`}>
                {st.value}
              </div>
              <div className="text-[11px] text-gray-400 truncate mt-0.5">
                {st.subtitle}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProfileStatsCards;
