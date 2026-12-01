import React from 'react';
import { Crown, Dices, Sparkles, Gamepad2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const CATEGORY_TABS = [
  { id: 'all', label: 'All Games', labelHi: 'सभी खेल', icon: Gamepad2 },
  { id: 'chaturanga', label: 'Chaturanga', labelHi: 'चतुरंग', icon: Crown },
  { id: 'pachisi', label: 'Pachisi', labelHi: 'पचीसी', icon: Dices },
  { id: 'moksha-patam', label: 'Moksha Patam', labelHi: 'मोक्ष पटम', icon: Sparkles },
  { id: 'coming-soon', label: 'Coming Soon', labelHi: 'शीघ्र आ रहे हैं', icon: Gamepad2 },
];

const BharatGamesHero = ({ activeTab, onSelectTab, onOpenTutorial }) => {
  const { isHindi } = useLanguage();

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#F5B942]/30 bg-gradient-to-r from-[#071829] via-[#0A2239] to-[#0D2D4D] shadow-2xl p-6 sm:p-8 md:p-10 text-left">
      {/* Background Indian Temple & Gaming Silhouette */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: `url('/assets/art-bharat-games.png')` }}
      />
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#F5B942]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5B942]/15 border border-[#F5B942]/40 text-[#F5B942] text-xs font-semibold uppercase tracking-wider">
              <Crown className="w-3.5 h-3.5 text-[#F5B942]" />
              <span>{isHindi ? 'प्राचीन भारतीय क्रीड़ा प्रांगण' : 'Ancient Indian Gaming Arena'}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif tracking-tight drop-shadow-md">
              {isHindi ? 'भारत खेल' : 'Bharat Games'}
            </h1>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-sans">
              {isHindi
                ? 'पारंपरिक भारतीय खेल खेलें, उनके इतिहास का अन्वेषण करें और एआई अथवा अन्य खिलाड़ियों को चुनौती दें।'
                : 'Play traditional Indian games, explore their history and challenge AI or other players.'}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <button
              type="button"
              onClick={onOpenTutorial}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-all duration-200 cursor-pointer shadow-sm hover:scale-[1.02]"
            >
              <Sparkles className="w-4 h-4 text-[#F5B942]" />
              <span>{isHindi ? 'खेलने के नियम' : 'How to Play'}</span>
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
          {CATEGORY_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const label = isHindi ? tab.labelHi : tab.label;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#F5B942] to-amber-500 text-black font-bold shadow-lg shadow-[#F5B942]/20 scale-105'
                    : 'bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-black' : 'text-[#F5B942]'}`} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BharatGamesHero;
