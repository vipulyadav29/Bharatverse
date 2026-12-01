import React from 'react';
import { BookOpen, Compass, Award, BarChart3, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const CATEGORY_NAMES = {
  'Ancient History': 'प्राचीन इतिहास',
  'Medieval History': 'मध्यकालीन इतिहास',
  'Modern India': 'आधुनिक भारत',
  'Art & Culture': 'कला एवं संस्कृति',
  'Forts & Monuments': 'किले एवं स्मारक',
};

const CategoryProgress = ({ progress }) => {
  const { isHindi } = useLanguage();
  const categories = progress?.categories || [
    { category: 'Ancient History', percentage: 0, completed: 0, total: 20, color: '#14B8A6' },
    { category: 'Medieval History', percentage: 0, completed: 0, total: 10, color: '#06B6D4' },
    { category: 'Modern India', percentage: 0, completed: 0, total: 10, color: '#F59E0B' },
    { category: 'Art & Culture', percentage: 0, completed: 0, total: 10, color: '#F43F5E' },
    { category: 'Forts & Monuments', percentage: 0, completed: 0, total: 10, color: '#A855F7' },
  ];

  const overall = progress?.overallProgress || {
    percentage: 0,
    completedTopics: 0,
    totalTopics: 60,
  };

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-[#071827]/90 backdrop-blur-xl border border-white/10 shadow-lg flex flex-col justify-between select-none text-left h-full">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-teal-500/15 border border-teal-500/40 flex items-center justify-center text-teal-400">
              <BarChart3 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif-title font-bold text-base sm:text-lg text-white">
                {isHindi ? 'श्रेणीवार प्रगति' : 'Category Progress'}
              </h3>
              <p className="text-[11px] text-gray-400">
                {isHindi ? 'भारत के ऐतिहासिक कालखंडों में विस्तृत प्रवीणता' : 'Detailed mastery across India\'s historical epochs'}
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-[#F5B942] px-2.5 py-1 rounded-full bg-[#F5B942]/10 border border-[#F5B942]/20">
            {overall.percentage}% {isHindi ? 'कुल प्रवीण' : 'Total Mastered'}
          </span>
        </div>

        {/* Categories Progress Bars */}
        <div className="space-y-3.5">
          {categories.map((cat) => {
            const catName = isHindi ? (CATEGORY_NAMES[cat.category] || cat.category) : cat.category;

            return (
              <div key={cat.category} className="group">
                <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
                  <span className="text-gray-200 group-hover:text-white transition-colors flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full inline-block shrink-0 shadow-sm"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span>{catName}</span>
                  </span>
                  <span className="text-gray-300 font-semibold font-mono">
                    {cat.percentage}%{' '}
                    <span className="text-gray-500 text-[10px]">
                      ({cat.completed}/{cat.total} {isHindi ? 'विषय' : 'topics'})
                    </span>
                  </span>
                </div>

                {/* Progress track */}
                <div className="w-full bg-[#050D18] h-2 rounded-full overflow-hidden border border-white/10 p-0.5">
                  <div
                    className="h-full rounded-full transition-all duration-700 shadow-sm"
                    style={{
                      width: `${Math.max(cat.percentage, 2)}%`,
                      backgroundColor: cat.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary Footer */}
      <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-400">
        <span className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#F5B942]" />
          <span>
            {isHindi
              ? `${overall.totalTopics} में से ${overall.completedTopics} कुल विषय पूर्ण`
              : `${overall.completedTopics} of ${overall.totalTopics} total topics completed`}
          </span>
        </span>
        <span className="text-[#F5B942] font-semibold">
          {isHindi ? 'डेटाबेस सिंक्रनाइज़्ड' : 'MongoDB Synchronized'}
        </span>
      </div>
    </div>
  );
};

export default CategoryProgress;
