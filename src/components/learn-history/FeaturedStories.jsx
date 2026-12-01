import React, { useState } from 'react';
import { BookOpen, Sparkles, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import StoryReaderModal from './StoryReaderModal';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslatedStory } from '../../utils/dynamicTranslations';

const FeaturedStories = ({ stories = [], completedStories = [], onCompleteStory }) => {
  const [activeStoryIndex, setActiveStoryIndex] = useState(null);
  const { isHindi } = useLanguage();

  const handleOpenStory = (index) => {
    setActiveStoryIndex(index);
  };

  return (
    <section id="stories-section" className="space-y-4 text-left">
      <div className="pb-1 border-b border-white/10">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#F5B942] font-bold mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isHindi ? 'ऐतिहासिक गाथाएँ' : 'Historical Narratives'}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-serif tracking-tight">
          {isHindi ? 'प्रमुख ऐतिहासिक कथाएँ' : 'Featured Stories'}
        </h2>
        <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
          {isHindi
            ? 'साम्राज्यों के उत्थान, युगांतरकारी परिवर्तनों और स्वर्णिम कालखंडों की प्रेरक कथाओं में तल्लीन हों।'
            : 'Immerse yourself in turning-point epics of empires, profound transformations, and classical golden eras.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {stories.map((rawStory, index) => {
          const story = getTranslatedStory(rawStory, isHindi);
          const isCompleted = completedStories.includes(story.storyId);
          return (
            <div
              key={story.storyId || index}
              onClick={() => handleOpenStory(index)}
              className="group relative rounded-2xl bg-gradient-to-b from-[#0a1829] to-[#050D18] border border-white/10 hover:border-[#F5B942]/60 p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_32px_rgba(245,185,66,0.18)] flex flex-col justify-between cursor-pointer overflow-hidden"
            >
              {/* Cover Image */}
              <div>
                <div className="relative h-48 w-full rounded-xl overflow-hidden mb-4 bg-black/40">
                  <img
                    src={story.coverImage}
                    alt={story.title}
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500 filter brightness-90"
                    onError={(e) => {
                      e.currentTarget.src = '/assets/card-learn-history-clean.png';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1829] via-transparent to-black/30" />

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#050D18]/85 backdrop-blur-md border border-[#F5B942]/30 text-[#F5B942] text-[10px] font-bold">
                    {story.category || (isHindi ? 'ऐतिहासिक कथा' : 'Historical Story')}
                  </div>

                  {/* Read Duration */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-gray-300 text-[10px] flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#F5B942]" />
                    <span>{story.readDuration || (isHindi ? '५ मिनट अध्ययन' : '5 min read')}</span>
                  </div>

                  {/* Completed Badge */}
                  {isCompleted && (
                    <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-full bg-emerald-500/90 text-white text-[10px] font-bold flex items-center gap-1 shadow">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{isHindi ? 'पढ़ी गई' : 'Completed'}</span>
                    </div>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-base sm:text-lg font-bold text-white font-serif group-hover:text-[#F5B942] transition-colors leading-snug mb-2 line-clamp-2">
                  {story.title}
                </h3>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed line-clamp-3 mb-4">
                  {story.summary || story.description}
                </p>
              </div>

              {/* Card Footer Button */}
              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-[#F5B942]">
                <span className="flex items-center gap-1.5 group-hover:underline">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{isHindi ? 'पूरी कथा पढ़ें' : 'Read Full Epic'}</span>
                </span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Story Reader Modal */}
      <StoryReaderModal
        stories={stories.map(s => getTranslatedStory(s, isHindi))}
        currentIndex={activeStoryIndex ?? 0}
        isOpen={activeStoryIndex !== null}
        onClose={() => setActiveStoryIndex(null)}
        completedStories={completedStories}
        onCompleteStory={onCompleteStory}
        onNavigateStory={(newIdx) => setActiveStoryIndex(newIdx)}
      />
    </section>
  );
};

export default FeaturedStories;
