import React from 'react';
import { BookOpen, Landmark, Compass, Crown, Gamepad2, TrendingUp } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const CATEGORY_ICONS = {
  BookOpen,
  Landmark,
  Compass,
  Crown,
  Gamepad2,
};

const CATEGORY_MAP = {
  'Ancient History': 'प्राचीन इतिहास',
  'Ancient Indian History': 'प्राचीन भारतीय इतिहास',
  'Indian Monuments': 'भारतीय स्मारक',
  'BharatQuest Adventures': 'भारतक्वेस्ट रोमांच',
  'CultureCraft Empires': 'संस्कृति शिल्प साम्राज्य',
  'Traditional Games Mastery': 'पारंपरिक खेलों में महारत',
  'Medieval Indian History': 'मध्यकालीन भारतीय इतिहास',
  'Modern Indian History': 'आधुनिक भारतीय इतिहास',
  'Art & Cultural Architecture': 'कला एवं सांस्कृतिक स्थापत्य',
  'Ancient Warfare & Strategy': 'प्राचीन युद्धकला एवं रणनीति',
  'Learning': 'अध्ययन',
  'Exploration': 'अन्वेषण',
  'Quests': 'अभियान',
  'Games': 'खेल',
  'Civilization': 'सभ्यता',
};

const formatDetails = (details, isHindi) => {
  if (!details) return '';
  if (!isHindi) return details;

  if (details.includes('topics studied')) {
    const num = details.replace(/\D/g, '');
    return `${num || 0} अध्ययन किए गए विषय`;
  }
  if (details.includes('architectural immersion')) {
    const num = details.replace(/\D/g, '');
    return `${num || 0}% स्थापत्य कला अनुभव`;
  }
  if (details.includes('historical quests completed')) {
    const num = details.replace(/\D/g, '');
    return `${num || 0} पूर्ण किए गए ऐतिहासिक अभियान`;
  }
  if (details.includes('victories recorded')) {
    const num = details.replace(/\D/g, '');
    return `${num || 0} दर्ज की गई जीत`;
  }
  if (details.includes('Empire awaiting founding')) {
    return 'साम्राज्य स्थापना प्रतीक्षारत';
  }
  if (details.includes('active')) {
    return details.replace('active', 'सक्रिय');
  }
  return details;
};

const MyLearningJourneyCard = ({ modules = [] }) => {
  const { isHindi } = useLanguage();

  return (
    <div className="rounded-3xl border border-white/10 bg-[#071829] shadow-lg p-6 text-left space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <TrendingUp className="w-5 h-5 text-[#F5B942]" />
          <h3 className="text-lg font-bold text-white font-serif tracking-tight">
            {isHindi ? 'मेरी अध्ययन यात्रा' : 'My Learning Journey'}
          </h3>
        </div>
        <span className="text-xs text-gray-400">
          {isHindi ? 'मॉड्यूल प्रवीणता' : 'Module Mastery'}
        </span>
      </div>

      {/* Progress Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {modules.map((mod) => {
          const IconComponent = CATEGORY_ICONS[mod.icon] || BookOpen;
          const pct = Math.max(0, Math.min(100, mod.percentage || 0));
          const catTitle = isHindi ? (CATEGORY_MAP[mod.category] || mod.category) : mod.category;
          const detailText = formatDetails(mod.details, isHindi);

          return (
            <div
              key={mod.id || mod.category}
              className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-3 transition-transform hover:scale-[1.01]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border border-white/10"
                    style={{ backgroundColor: `${mod.color || '#F5B942'}20`, color: mod.color || '#F5B942' }}
                  >
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                      {catTitle}
                    </h4>
                    <span className="text-[10px] text-gray-400 truncate block">
                      {detailText}
                    </span>
                  </div>
                </div>

                <div className="text-sm font-black text-amber-300 font-mono">
                  {pct}%
                </div>
              </div>

              {/* Progress Bar Track */}
              <div className="h-2 w-full rounded-full bg-black/40 overflow-hidden border border-white/5">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: mod.color || '#F5B942',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyLearningJourneyCard;
