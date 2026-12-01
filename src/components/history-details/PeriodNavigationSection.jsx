import React from 'react';
import { ArrowLeft, ArrowRight, Compass, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslatedPeriod } from '../../utils/dynamicTranslations';

const PeriodNavigationSection = ({ previousPeriod, nextPeriod }) => {
  const navigate = useNavigate();
  const { isHindi } = useLanguage();

  const prev = previousPeriod ? getTranslatedPeriod(previousPeriod, isHindi) : null;
  const next = nextPeriod ? getTranslatedPeriod(nextPeriod, isHindi) : null;

  return (
    <section className="pt-8 pb-12 border-t border-white/10 space-y-6 text-left">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Previous Period */}
        <div className="w-full sm:w-1/2">
          {prev ? (
            <button
              type="button"
              onClick={() => {
                navigate(`/history/${prev.slug || prev.periodId}`);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group w-full p-4 sm:p-5 rounded-2xl bg-[#071322] border border-white/10 hover:border-[#F5B942]/40 transition-all text-left flex items-center gap-4 cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-[#F5B942] group-hover:bg-[#F5B942]/10 transition-all shrink-0">
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400 font-bold block">
                  {isHindi ? '← पिछला युग' : '← Previous Epoch'}
                </span>
                <h4 className="text-sm sm:text-base font-serif font-bold text-white group-hover:text-[#F5B942] transition-colors">
                  {prev.title}
                </h4>
                <span className="text-xs text-gray-400 font-mono">
                  {prev.dateRange}
                </span>
              </div>
            </button>
          ) : (
            <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/5 text-gray-500 text-xs font-mono flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#F5B942]/50" />
              <span>{isHindi ? 'आप भारतीय नगरीय इतिहास के प्रारंभिक युग का अवलोकन कर रहे हैं।' : 'You are viewing the inaugural epoch of urban Indian history.'}</span>
            </div>
          )}
        </div>

        {/* Next Period */}
        <div className="w-full sm:w-1/2">
          {next ? (
            <button
              type="button"
              onClick={() => {
                navigate(`/history/${next.slug || next.periodId}`);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group w-full p-4 sm:p-5 rounded-2xl bg-[#071322] border border-white/10 hover:border-[#F5B942]/40 transition-all text-right flex items-center justify-end gap-4 cursor-pointer"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#F5B942] font-bold block">
                  {isHindi ? 'अगला युग →' : 'Next Epoch →'}
                </span>
                <h4 className="text-sm sm:text-base font-serif font-bold text-white group-hover:text-[#F5B942] transition-colors">
                  {next.title}
                </h4>
                <span className="text-xs text-gray-400 font-mono">
                  {next.dateRange}
                </span>
              </div>
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-[#F5B942] group-hover:bg-[#F5B942]/10 transition-all shrink-0">
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          ) : (
            <div className="p-4 rounded-2xl bg-white/[0.01] border border-white/5 text-gray-500 text-xs font-mono flex items-center justify-end gap-2 text-right">
              <span>{isHindi ? 'अंतिम कालानुक्रमिक ऐतिहासिक पड़ाव।' : 'Final chronological milestone.'}</span>
            </div>
          )}
        </div>
      </div>

      {/* Return to Timeline Button */}
      <div className="flex justify-center pt-4">
        <button
          type="button"
          onClick={() => navigate('/learn-history')}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#F5B942]/40 text-gray-300 hover:text-[#F5B942] transition-all text-xs sm:text-sm font-semibold cursor-pointer"
        >
          <Compass className="w-4 h-4" />
          <span>{isHindi ? 'सम्पूर्ण भारतीय इतिहास समयरेखा पर वापस जाएं' : 'Return to Complete Indian History Timeline'}</span>
        </button>
      </div>
    </section>
  );
};

export default PeriodNavigationSection;
