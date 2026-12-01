import React from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslatedCategory } from '../../utils/dynamicTranslations';

const CATEGORY_IMAGE_MAP = {
  'Ancient India': '/assets/topics/indus-valley-civilization.jpg',
  'Medieval India': '/assets/monument-chittorgarh.jpg',
  'Modern India': '/assets/leader-mahatma-gandhi.jpg',
  'Cultural Heritage': '/assets/topics/indian-culture-traditions.jpg',
  'Mythology': '/assets/monument-badami-caves.jpg',
  'AI Generated': '/assets/topics/ancient-indian-science.jpg',
};

const FALLBACK_CATEGORIES = [
  { name: 'Ancient India', era: 'Ancient India', image: '/assets/topics/indus-valley-civilization.jpg', questCount: 8 },
  { name: 'Medieval India', era: 'Medieval India', image: '/assets/monument-chittorgarh.jpg', questCount: 8 },
  { name: 'Modern India', era: 'Modern India', image: '/assets/leader-mahatma-gandhi.jpg', questCount: 6 },
  { name: 'Cultural Heritage', era: 'Cultural Heritage', image: '/assets/topics/indian-culture-traditions.jpg', questCount: 5 },
  { name: 'Mythology', era: 'Mythology', image: '/assets/monument-badami-caves.jpg', questCount: 3 },
  { name: 'AI Generated', era: 'AI Generated', image: '/assets/topics/ancient-indian-science.jpg', questCount: 2 },
];

const QuestCategoriesGrid = ({ categories = [], activeEra, onSelectCategory }) => {
  const { isHindi } = useLanguage();
  const displayList = categories && categories.length > 0 ? categories : FALLBACK_CATEGORIES;

  return (
    <div className="space-y-3.5 text-left">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#F5B942]" />
          <h3 className="text-lg sm:text-xl font-bold text-white font-serif tracking-tight">
            {isHindi ? 'खोज श्रेणियाँ' : 'Quest Categories'}
          </h3>
        </div>
        <span className="text-xs text-gray-400">
          {isHindi ? 'सभ्यता कालखंड के अनुसार अन्वेषण करें' : 'Explore by Civilizational Era'}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {displayList.map((cat) => {
          const isSelected = activeEra && activeEra.toLowerCase() === (cat.era || cat.name).toLowerCase();
          const count = typeof cat.questCount === 'number' ? cat.questCount : 0;
          const translatedName = getTranslatedCategory(cat.name, isHindi);

          return (
            <div
              key={cat.name}
              onClick={() => onSelectCategory(cat.era || cat.name)}
              className={`group relative rounded-2xl overflow-hidden border p-3 flex flex-col justify-end min-h-[140px] sm:min-h-[155px] cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(245,185,66,0.25)] select-none ${
                isSelected
                  ? 'border-[#F5B942] ring-2 ring-[#F5B942]/40 bg-[#0c1f36]'
                  : 'border-white/10 hover:border-[#F5B942]/50 bg-[#071727]'
              }`}
            >
              {/* Background Image with Zoom on Hover */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110 opacity-45 mix-blend-luminosity"
                style={{
                  backgroundImage: `url(${CATEGORY_IMAGE_MAP[cat.name] || cat.image || '/assets/topics/indus-valley-civilization.jpg'})`,
                }}
              />
              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050D18] via-[#050D18]/70 to-transparent" />

              {/* Top Accent Icon */}
              <div className="relative z-10 flex justify-end mb-auto">
                <span className={`p-1 rounded-lg transition-colors ${
                  isSelected ? 'bg-[#F5B942] text-[#050D18]' : 'bg-black/40 text-gray-400 group-hover:text-[#F5B942]'
                }`}>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>

              {/* Text Info */}
              <div className="relative z-10 space-y-0.5">
                <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#F5B942] transition-colors leading-tight line-clamp-1">
                  {translatedName}
                </h4>
                <p className="text-[11px] text-[#F5B942] font-medium flex items-center gap-1">
                  <span>{count}</span>
                  <span className="text-gray-400 text-[10px]">
                    {isHindi ? 'खोजें' : 'quests'}
                  </span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuestCategoriesGrid;
