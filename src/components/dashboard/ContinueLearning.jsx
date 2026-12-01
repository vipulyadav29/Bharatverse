import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, BookOpen, Clock, ArrowRight, Play, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PERIOD_TRANSLATIONS } from '../../utils/dynamicTranslations';

const ContinueLearning = ({ modules = [], courses = [], onLessonCompleted }) => {
  const { isHindi } = useLanguage();
  // Normalize items from either courses or modules prop
  const items = (courses && courses.length > 0 ? courses : modules) || [];
  const inProgressItems = items.filter((item) => (item.completedLessons || item.progressPercent || 0) > 0);
  const displayItems = inProgressItems.length > 0 ? inProgressItems : items.slice(0, 3);
  const isAllZero = items.every((i) => (i.completedLessons || 0) === 0);

  return (
    <section className="space-y-4 select-none text-left">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif-title font-bold text-xl sm:text-2xl text-white tracking-wide">
            {isHindi ? 'अपनी यात्रा जारी रखें' : 'Continue Your Journey'}
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            {isHindi
              ? 'अपने ऐतिहासिक अध्ययन में वहीं से शुरू करें जहाँ आपने छोड़ा था'
              : 'Pick up right where you left off in your historical studies'}
          </p>
        </div>
      </div>

      {isAllZero && inProgressItems.length === 0 ? (
        /* Empty State for New Students */
        <div className="p-6 sm:p-8 rounded-2xl bg-[#071827]/80 backdrop-blur-xl border border-[#F5B942]/25 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F5B942]/15 border border-[#F5B942]/40 flex items-center justify-center text-[#F5B942] shrink-0 shadow-[0_0_15px_rgba(245,185,66,0.3)]">
              <Compass className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="font-serif-title font-bold text-lg text-white">
                {isHindi ? 'आपकी अध्ययन यात्रा यहीं से शुरू होती है!' : 'Your learning journey begins here!'}
              </h3>
              <p className="text-xs sm:text-sm text-[#D1D5DB] mt-1 max-w-lg leading-relaxed">
                {isHindi
                  ? 'आपने अभी तक कोई मॉड्यूल शुरू नहीं किया है। प्राचीन समयरेखाओं, ऐतिहासिक अभियानों या पारंपरिक खेलों के साथ रोमांच शुरू करें।'
                  : 'You haven\'t started any learning modules yet. Embark on your adventure by exploring ancient timelines, solving historical quests, or playing traditional Indian games.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/learn-history"
              className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] hover:from-[#FDE047] hover:to-[#F5B942] text-[#050D18] font-bold text-xs sm:text-sm shadow-md hover:scale-105 transition-all flex items-center gap-2"
            >
              <span>{isHindi ? 'इतिहास का अन्वेषण करें' : 'Explore History'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        /* List of In-Progress Modules */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayItems.map((m) => {
            const progress = m.percentage ?? m.progressPercent ?? 0;
            const completedLessons = m.completedLessons || 0;
            const totalLessons = m.totalLessons || 10;
            const slug = m.slug || m.moduleId || 'the-maurya-empire';
            const transPeriod = PERIOD_TRANSLATIONS[slug];
            const title = isHindi && transPeriod ? transPeriod.title : m.title;

            return (
              <div
                key={m.id || m.slug || m.moduleId}
                className="p-5 rounded-2xl bg-[#071827]/90 border border-white/10 hover:border-[#F5B942]/50 shadow-lg hover:shadow-xl transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold text-[#F5B942] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F5B942]/10 border border-[#F5B942]/20">
                      {isHindi ? 'इतिहास' : (m.category || 'History')}
                    </span>
                    <span className="text-[11px] text-gray-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {isHindi ? 'मध्यम' : (m.difficulty || 'Intermediate')}
                    </span>
                  </div>

                  <h3 className="font-serif-title font-bold text-base text-white group-hover:text-[#F5B942] transition-colors">
                    {title}
                  </h3>

                  {/* Progress Bar */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs text-gray-300 mb-1.5 font-medium">
                      <span>{isHindi ? 'प्रगति' : 'Progress'}</span>
                      <span className="text-[#F5B942] font-bold">{progress}%</span>
                    </div>
                    <div className="w-full bg-[#050D18] h-2 rounded-full overflow-hidden border border-white/10">
                      <div
                        className="bg-[#F5B942] h-full rounded-full transition-all duration-500 shadow-[0_0_8px_#F5B942]"
                        style={{ width: `${Math.max(progress, 2)}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-medium">
                    {completedLessons} / {totalLessons} {isHindi ? 'अध्याय' : 'Chapters'}
                  </span>
                  <div className="flex items-center gap-2">
                    {onLessonCompleted && (
                      <button
                        type="button"
                        onClick={() => onLessonCompleted(slug)}
                        title={isHindi ? 'इस पाठ्यक्रम का अगला अध्याय पूरा करें' : 'Complete next chapter in this course'}
                        className="py-1 px-2.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/30 text-emerald-300 text-[11px] font-bold transition-all flex items-center gap-1"
                      >
                        <span>{isHindi ? '+ पाठ' : '+ Lesson'}</span>
                      </button>
                    )}
                    <Link
                      to={`/learn-history?course=${slug}`}
                      className="py-1.5 px-3 rounded-lg bg-[#F5B942]/15 hover:bg-[#F5B942] text-[#F5B942] hover:text-[#050D18] text-xs font-bold transition-all flex items-center gap-1.5"
                    >
                      <span>{isHindi ? 'जारी रखें' : 'Continue'}</span>
                      <Play className="w-3 h-3 fill-current" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default ContinueLearning;

