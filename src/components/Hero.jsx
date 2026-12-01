import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const Hero = ({ onOpenVideo }) => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <section 
      className="hero-section relative w-full min-h-[480px] md:min-h-[520px] lg:min-h-[560px] xl:min-h-[600px] flex items-center overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(5, 13, 24, 0.48) 0%, rgba(5, 13, 24, 0.25) 40%, rgba(5, 13, 24, 0.03) 100%), url('/assets/hero-temple-bg.png')`,
      }}
    >
      {/* Soft bottom vignette to cleanly merge into cards section */}
      <div className="hero-vignette absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#050D18]/80 to-transparent pointer-events-none" />

      {/* Main Content Container - Full Width with Balanced Horizontal Padding */}
      <div className="relative z-10 w-full px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 py-10 sm:py-14 lg:py-16 xl:py-20 flex items-center justify-between">
        {/* LEFT COLUMN: Hero Text & Call to Actions */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-2xl w-full text-left"
        >
          {/* Small Category Badges Bar */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 mb-4 sm:mb-5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#050D18]/70 border border-[#F5B942]/60 text-[#F5B942] text-xs sm:text-sm font-semibold tracking-wide shadow-[0_0_15px_rgba(245,185,66,0.3)] backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#F5B942]" />
              <span>{t('home.aiPowered', 'AI-Powered')}</span>
            </span>

            <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-[#D1D5DB] font-medium pl-1 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
              <span onClick={() => navigate('/learn-history')} className="hover:text-white transition-colors cursor-pointer">{t('home.history', 'History')}</span>
              <span onClick={() => navigate('/culturecraft')} className="hover:text-white transition-colors cursor-pointer">{t('home.culture', 'Culture')}</span>
              <span onClick={() => navigate('/bharat-games')} className="hover:text-white transition-colors cursor-pointer">{t('home.games', 'Games')}</span>
              <span onClick={() => navigate('/explore-bharat')} className="hover:text-white transition-colors cursor-pointer">{t('home.exploration', 'Exploration')}</span>
            </div>
          </div>

          {/* MAIN HEADING: BharatVerse */}
          <h1 className="font-serif-title font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[76px] tracking-tight leading-[1.08] mb-3 select-none">
            <span className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">Bharat</span>
            <span className="text-[#F5B942] ml-1 drop-shadow-[0_4px_16px_rgba(245,185,66,0.5)]">
              Verse
            </span>
          </h1>

          {/* SUBHEADING */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-wide mb-3 sm:mb-4 font-body drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
            {t('home.heroSubheading', 'Discover. Learn. Play. Build.')}
          </h2>

          {/* DESCRIPTION */}
          <p className="text-[#E2E8F0] text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mb-7 sm:mb-9 font-normal drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
            {t('home.heroDescription', 'An AI-powered interactive platform to explore Indian civilization, history, culture and traditional games.')}
          </p>

          {/* ACTION BUTTONS */}
          <div className="flex flex-wrap items-center gap-4">
            {/* 1. Start Your Journey Button */}
            <button
              onClick={() => navigate('/register')}
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] font-bold text-sm sm:text-base tracking-wide shadow-[0_4px_20px_rgba(245,185,66,0.4)] hover:shadow-[0_6px_28px_rgba(245,185,66,0.6)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 group cursor-pointer"
            >
              <span>{t('home.startYourJourney', 'Start Your Journey')}</span>
              <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* 2. Watch Video Button */}
            <button
              onClick={onOpenVideo}
              className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl border border-[#F5B942]/70 hover:border-[#F5B942] bg-[#050D18]/70 hover:bg-[#F5B942]/15 backdrop-blur-md text-white font-semibold text-sm sm:text-base tracking-wide transition-all duration-200 group cursor-pointer shadow-lg"
            >
              <div className="w-6 h-6 rounded-full border border-[#F5B942] flex items-center justify-center group-hover:bg-[#F5B942] group-hover:text-[#050D18] text-[#F5B942] transition-colors">
                <Play className="w-3 h-3 fill-current ml-0.5" />
              </div>
              <span>{t('home.watchVideo', 'Watch Video')}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
