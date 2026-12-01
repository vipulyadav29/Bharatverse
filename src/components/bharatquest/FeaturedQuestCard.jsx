import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Clock, Compass, Shield, BookOpen, ArrowRight, Award } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslatedQuest, getTranslatedCategory } from '../../utils/dynamicTranslations';

const QUEST_IMAGE_MAP = {
  'the-lost-scroll-of-nalanda': '/assets/topics/indus-valley-civilization.jpg',
  'the-secret-of-konark': '/assets/monument-konark-sun-temple.jpg',
  'escape-from-agra-fort': '/assets/ruler-shivaji.jpg',
  'freedom-fighters-trail': '/assets/leader-mahatma-gandhi.jpg',
};

const getVerifiedFeaturedImage = (quest) => {
  if (quest?.slug && QUEST_IMAGE_MAP[quest.slug]) return QUEST_IMAGE_MAP[quest.slug];
  if (quest?.image && !quest.image.includes('clean.png') && !quest.image.includes('card-')) return quest.image;
  return '/assets/topics/indus-valley-civilization.jpg';
};

const FeaturedQuestCard = ({ quest: rawQuest }) => {
  const navigate = useNavigate();
  const { isHindi } = useLanguage();

  if (!rawQuest) {
    return null;
  }

  const quest = getTranslatedQuest(rawQuest, isHindi);
  const questId = quest.slug || quest._id;

  const handleStart = () => {
    navigate(`/bharatquest/quest/${questId}`);
  };

  const getDifficultyLabel = (diff) => {
    if (!isHindi) return diff || 'Intermediate';
    switch ((diff || '').toLowerCase()) {
      case 'easy':
      case 'beginner':
        return 'प्रारंभिक';
      case 'advanced':
      case 'hard':
        return 'उन्नत';
      case 'intermediate':
      case 'medium':
      default:
        return 'मध्यम';
    }
  };

  return (
    <div className="relative rounded-3xl overflow-hidden border border-[#F5B942]/40 bg-gradient-to-br from-[#091829] via-[#0b1d33] to-[#071322] shadow-[0_8px_32px_rgba(5,13,24,0.6)] hover:border-[#F5B942] hover:shadow-[0_12px_40px_rgba(245,185,66,0.25)] transition-all duration-300 group text-left">
      {/* Background Ruins & Manuscript Imagery with Golden Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity transform group-hover:scale-105 transition-transform duration-700 pointer-events-none"
        style={{
          backgroundImage: `url(${getVerifiedFeaturedImage(quest)})`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050D18]/95 via-[#07172a]/85 to-[#050D18]/70 pointer-events-none" />

      {/* Decorative Golden Light accents */}
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#F5B942]/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Content */}
        <div className="flex-1 space-y-3.5">
          {/* Badges Row */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] text-xs font-bold shadow-sm uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#050D18]" />
              {isHindi ? 'विशेष खोज' : 'Featured Quest'}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 text-gray-300 text-xs font-medium border border-white/10">
              <BookOpen className="w-3 h-3 text-[#F5B942]" />
              {getTranslatedCategory(quest.category || 'Historical', isHindi)}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F5B942]/10 text-[#F5B942] text-xs font-medium border border-[#F5B942]/30">
              <Compass className="w-3 h-3 text-[#F5B942]" />
              {getDifficultyLabel(quest.difficulty)}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 text-gray-300 text-xs font-medium border border-white/10">
              <Clock className="w-3 h-3 text-cyan-400" />
              {isHindi ? '३०–४५ मिनट' : (quest.duration || quest.estimatedDuration || '30–45 minutes')}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 text-xs font-medium border border-amber-500/30">
              <Award className="w-3 h-3 text-amber-400" />
              +{quest.xpReward || 100} XP
            </span>
          </div>

          {/* Title */}
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif tracking-tight leading-tight group-hover:text-[#F5B942] transition-colors">
            {quest.title || 'The Lost Scroll of Nalanda'}
          </h2>

          {/* Description */}
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl">
            {quest.description || 'Help recover the ancient knowledge of Nalanda University before it is lost forever.'}
          </p>

          {/* Objectives Preview */}
          {Array.isArray(quest.objectives) && quest.objectives.length > 0 && (
            <div className="pt-1 flex flex-wrap gap-y-1 gap-x-4 text-xs text-gray-400">
              {quest.objectives.slice(0, 3).map((obj, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  <Shield className="w-3 h-3 text-[#F5B942] shrink-0" />
                  <span className="line-clamp-1">{obj}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Right CTA Area: Manuscript / Scroll Illustration & Golden Start Quest Button */}
        <div className="flex flex-col items-center sm:items-end gap-3 w-full md:w-auto shrink-0">
          <button
            type="button"
            onClick={handleStart}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#F5B942] via-[#FDE047] to-[#E9A52D] text-[#050D18] font-bold text-sm sm:text-base shadow-[0_4px_24px_rgba(245,185,66,0.4)] hover:shadow-[0_8px_32px_rgba(245,185,66,0.6)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 cursor-pointer group/btn"
          >
            <span>{isHindi ? 'खोज आरंभ करें' : 'Start Quest'}</span>
            <ArrowRight className="w-4 h-4 text-[#050D18] group-hover/btn:translate-x-1 transition-transform" />
          </button>
          <span className="text-[11px] text-gray-400 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#F5B942]" />
            {isHindi ? '४ संवादात्मक खेलने योग्य चरण' : '4 Interactive Playable Stages'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default FeaturedQuestCard;
