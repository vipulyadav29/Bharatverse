import React from 'react';
import { Compass, Scroll, Brain, MapPin, Sparkles, Users } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslatedCategory } from '../../utils/dynamicTranslations';

const FILTERS = [
  { id: 'All Quests', label: 'All Quests', icon: Compass },
  { id: 'Historical', label: 'Historical', icon: Scroll },
  { id: 'Puzzle', label: 'Puzzle', icon: Brain },
  { id: 'Adventure', label: 'Adventure', icon: MapPin },
  { id: 'AI Generated', label: 'AI Generated', icon: Sparkles },
  { id: 'Multiplayer', label: 'Multiplayer', icon: Users },
];

const QuestFilters = ({ activeFilter, onSelectFilter }) => {
  const { isHindi } = useLanguage();

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-1 scrollbar-none">
        {FILTERS.map((f) => {
          const Icon = f.icon;
          const isSelected = activeFilter.toLowerCase() === f.id.toLowerCase();
          const translatedLabel = getTranslatedCategory(f.label, isHindi);

          return (
            <button
              key={f.id}
              type="button"
              onClick={() => onSelectFilter(f.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer shrink-0 ${
                isSelected
                  ? 'bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] shadow-[0_4px_16px_rgba(245,185,66,0.35)] font-bold scale-[1.02]'
                  : 'bg-[#071827]/80 text-gray-300 hover:text-white hover:bg-white/10 border border-white/10 hover:border-[#F5B942]/40'
              }`}
            >
              <Icon className={`w-4 h-4 ${isSelected ? 'text-[#050D18]' : 'text-[#F5B942]'}`} />
              <span>{translatedLabel}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuestFilters;
