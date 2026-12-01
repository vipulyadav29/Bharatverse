import React, { useState } from 'react';
import { X, CheckCircle2, BookOpen, Clock, Sparkles, Loader2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const TopicDetailModal = ({ topic, isOpen, onClose, isCompleted, onComplete }) => {
  const [loading, setLoading] = useState(false);
  const { isHindi } = useLanguage();

  if (!isOpen || !topic) return null;

  const handleCompleteClick = async () => {
    if (isCompleted) return;
    setLoading(true);
    try {
      await onComplete(topic.topicId);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-[95%] sm:w-[92%] md:w-[90%] lg:max-w-[850px] max-h-[85vh] h-full sm:h-auto bg-[#071322]/98 backdrop-blur-xl border border-[#F5B942]/40 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Image Header */}
        <div className="relative shrink-0 w-full overflow-hidden bg-black/60 border-b border-white/10 h-44 sm:h-48 md:h-[200px]">
          <img
            src={topic.image || '/assets/topics/indus-valley-civilization.jpg'}
            alt={topic.title}
            className="w-full h-full object-cover object-center filter brightness-95"
            onError={(e) => {
              e.currentTarget.src = '/assets/topics/indus-valley-civilization.jpg';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071322] via-[#071322]/40 to-transparent pointer-events-none" />

          {/* Close button in top-right */}
          <button
            onClick={onClose}
            className="absolute top-3.5 right-3.5 p-1.5 sm:p-2 rounded-full bg-[#050D18]/80 hover:bg-[#050D18] text-gray-300 hover:text-white border border-white/15 transition-all z-20 cursor-pointer shadow-lg"
            aria-label={isHindi ? "संवाद बंद करें" : "Close topic dialog"}
          >
            <X className="w-4 h-4" />
          </button>

          {/* Badges in top-left */}
          <div className="absolute top-3.5 left-4 sm:left-6 flex flex-wrap items-center gap-2 z-10">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#F5B942] text-[#050D18] shadow-sm">
              {topic.category || (isHindi ? 'अकादमिक मॉड्यूल' : 'Academic Module')}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#050D18]/80 backdrop-blur-md text-amber-200 border border-white/15 flex items-center gap-1 shadow-sm">
              <Clock className="w-3 h-3 text-[#F5B942]" />
              <span>{topic.readTime || (isHindi ? '६ मिनट अध्ययन' : '6 min read')}</span>
            </span>
          </div>

          {/* Title inside header */}
          <div className="absolute bottom-3 sm:bottom-4 left-4 sm:left-6 right-4 sm:right-6">
            <h2 className="text-xl sm:text-2xl md:text-[28px] lg:text-[32px] font-bold text-white font-serif tracking-tight drop-shadow-md leading-tight">
              {topic.title}
            </h2>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-6 md:p-7 overflow-y-auto space-y-6 text-gray-200 flex-1">
          {/* Overview */}
          <div className="space-y-2">
            <h3 className="text-lg sm:text-[20px] font-bold text-white font-serif flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#F5B942]" />
              <span>{isHindi ? 'विस्तृत ऐतिहासिक विवरण' : 'Comprehensive Historical Inquiry'}</span>
            </h3>
            <p className="text-gray-200 text-[15px] sm:text-base leading-[1.7]">
              {topic.fullDescription || topic.shortDescription}
            </p>
          </div>

          {/* Key Points */}
          {topic.keyPoints && topic.keyPoints.length > 0 && (
            <div className="pt-2 border-t border-white/10 space-y-3">
              <h3 className="text-lg sm:text-[20px] font-bold text-white font-serif flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#F5B942]" />
                <span>{isHindi ? 'प्रमुख विषय एवं ऐतिहासिक पड़ाव' : 'Key Themes & Milestones'}</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {topic.keyPoints.map((pt, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs sm:text-sm text-gray-300 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#F5B942] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Fixed Footer */}
        <div className="px-4 sm:px-6 py-3 sm:py-3.5 border-t border-white/10 bg-[#050D18]/98 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0 z-20">
          <div className="flex items-center gap-2 text-xs text-gray-400 w-full sm:w-auto">
            {isCompleted ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                {isHindi ? 'विषय पूर्ण एवं पाठ्यक्रम में समन्वित (+५० XP)' : 'Completed & Synced to Curriculum (+50 XP)'}
              </span>
            ) : (
              <span>{isHindi ? '+५० XP अर्जित करने और उपलब्धियाँ अनलॉक करने हेतु पूर्ण चिह्नित करें' : 'Mark as completed to earn +50 XP and unlock heritage achievements'}</span>
            )}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
            >
              {isHindi ? 'बंद करें' : 'Close'}
            </button>
            <button
              type="button"
              onClick={handleCompleteClick}
              disabled={isCompleted || loading}
              className={`w-full sm:w-auto px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 cursor-default'
                  : 'bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] hover:shadow-[0_0_20px_rgba(245,185,66,0.4)]'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{isHindi ? 'सुरक्षित हो रहा है...' : 'Saving...'}</span>
                </>
              ) : isCompleted ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isHindi ? 'विषय पूर्ण हुआ' : 'Topic Completed'}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>{isHindi ? 'विषय पूर्ण करें (+५० XP)' : 'Complete Topic (+50 XP)'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopicDetailModal;
