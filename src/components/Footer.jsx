import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="w-full bg-[#030810] border-t border-white/5 py-10 px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 text-[#9CA3AF] text-sm font-body">
      <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand & Mission */}
        <div className="flex items-center gap-3">
          <img
            src="/assets/temple-logo.png"
            alt="BharatVerse Mandir Logo"
            className="w-7 h-7 object-contain opacity-90"
          />
          <span className="font-display font-bold text-lg text-white tracking-wider">
            <span>Bharat</span>
            <span className="text-[#F5B942]">Verse</span>
          </span>
          <span className="text-xs text-[#9CA3AF] pl-2 border-l border-white/10 hidden sm:inline">
            {t('home.footer.mission', "Preserving & Celebrating India's Timeless Heritage")}
          </span>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#D1D5DB]">
          <Link to="/learn-history" className="hover:text-[#F5B942] transition-colors">{t('home.history', 'History')}</Link>
          <Link to="/explore-bharat" className="hover:text-[#F5B942] transition-colors">{t('home.footer.monuments', 'Monuments')}</Link>
          <Link to="/bharatquest" className="hover:text-[#F5B942] transition-colors">{t('home.footer.quests', 'Quests')}</Link>
          <Link to="/culturecraft" className="hover:text-[#F5B942] transition-colors">{t('nav.cultureCraft', 'CultureCraft')}</Link>
          <Link to="/bharat-games" className="hover:text-[#F5B942] transition-colors">{t('home.footer.traditionalGames', 'Traditional Games')}</Link>
        </div>

        {/* Academic / Semester Project Credits */}
        <div className="text-xs text-center md:text-right text-[#9CA3AF]">
          <p>{t('home.footer.credits', 'MCA Semester Project • BharatVerse Platform')}</p>
          <p className="mt-0.5 text-gray-500">{t('home.footer.techStack', 'Built with React, Vite & Tailwind CSS')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
