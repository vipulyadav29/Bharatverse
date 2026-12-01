import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Menu, X, Sun, Moon, LogOut } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getProfileImageUrl } from '../utils/imageUrl';

const Navbar = ({ onOpenSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { toggleTheme, isDark } = useTheme();
  const { user, isAuthenticated, loading, logout } = useAuth();
  const { t, language, setLanguage, isHindi } = useLanguage();

  // Desktop and mobile navigation links in exact required order
  const navLinks = [
    { name: t('nav.home', 'Home'), path: '/' },
    { name: t('nav.learn', 'Learn'), path: '/learn-history' },
    { name: t('nav.explore', 'Explore'), path: '/explore-bharat' },
    { name: t('nav.quest', 'Quest'), path: '/bharatquest' },
    { name: t('nav.cultureCraft', 'CultureCraft'), path: '/culturecraft' },
    { name: t('nav.games', 'Games'), path: '/bharat-games' },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const displayName = user?.fullName || user?.username || user?.name || (isHindi ? 'शोधार्थी' : 'Explorer');
  const profilePhoto = getProfileImageUrl(user?.profileImage);

  return (
    <nav className="w-full sticky top-0 z-40 bg-[#050D18]/95 dark:bg-[#050D18]/95 light:bg-white/95 backdrop-blur-md border-b border-white/10 dark:border-white/10 light:border-slate-200 transition-all duration-300">
      <div className="w-full max-w-full px-3 sm:px-4 md:px-5 lg:px-4 xl:px-6 2xl:px-8 h-16 lg:h-18 flex items-center justify-between gap-2 lg:gap-3 xl:gap-5 min-w-0">
        
        {/* LEFT & NAV LINKS CONTAINER */}
        <div className="flex items-center gap-2 lg:gap-3 xl:gap-5 min-w-0">
          {/* 1. BharatVerse logo and brand name */}
          <Link 
            to="/" 
            className="flex items-center gap-2.5 sm:gap-3 group shrink-0 mr-1 lg:mr-2 xl:mr-4 select-none"
          >
            <div className="relative w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-lg bg-[#F5B942]/10 border border-[#F5B942]/30 shrink-0 transition-transform group-hover:scale-105 shadow-[0_0_10px_rgba(245,185,66,0.25)]">
              <img
                src="/assets/temple-logo.png"
                alt="BharatVerse Mandir Logo"
                className="w-5 h-5 object-contain filter drop-shadow-[0_0_8px_rgba(245,185,66,0.6)]"
              />
            </div>
            <span className="font-display font-extrabold text-lg sm:text-xl xl:text-2xl tracking-wide whitespace-nowrap flex items-baseline">
              <span className="text-white dark:text-white light:text-slate-900">Bharat</span>
              <span className="text-[#F5B942] ml-0.5">Verse</span>
            </span>
          </Link>

          {/* 2-7. Home, Learn, Explore, Quest, CultureCraft, Games (Desktop) */}
          <div className="hidden lg:flex items-center gap-1.5 xl:gap-3 2xl:gap-4 text-xs xl:text-sm font-semibold shrink-0">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative py-2 px-1.5 xl:px-2 text-[#D1D5DB] dark:text-[#D1D5DB] light:text-slate-700 hover:text-[#F5B942] transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <span className={isActive ? 'text-white dark:text-white light:text-slate-900 font-bold' : ''}>
                    {link.name}
                  </span>

                  {/* Active Indicator Underline */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#F5B942] rounded-full shadow-[0_0_10px_#F5B942]" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        {/* RIGHT UTILITIES & AUTH CONTAINER (Desktop) */}
        <div className="hidden lg:flex items-center gap-1.5 xl:gap-2.5 2xl:gap-3.5 shrink-0 ml-auto">
          {/* 8. Language selector (EN / हिन्दी) */}
          <div className="flex items-center bg-white/5 dark:bg-white/5 light:bg-slate-100 border border-white/10 dark:border-white/10 light:border-slate-300 rounded-full p-0.5 shrink-0 shadow-sm">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all cursor-pointer whitespace-nowrap ${
                language === 'en'
                  ? 'bg-[#F5B942] text-[#050D18] shadow-sm'
                  : 'text-gray-300 dark:text-gray-300 light:text-slate-600 hover:text-white dark:hover:text-white light:hover:text-black'
              }`}
              title="English"
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('hi')}
              className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all cursor-pointer whitespace-nowrap ${
                language === 'hi'
                  ? 'bg-[#F5B942] text-[#050D18] shadow-sm'
                  : 'text-gray-300 dark:text-gray-300 light:text-slate-600 hover:text-white dark:hover:text-white light:hover:text-black'
              }`}
              title="हिन्दी"
            >
              हिन्दी
            </button>
          </div>

          {/* 9. Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-1.5 xl:p-2 text-[#D1D5DB] dark:text-[#D1D5DB] light:text-slate-700 hover:text-[#F5B942] hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-slate-100 rounded-full transition-colors cursor-pointer shrink-0"
            title={isDark ? (isHindi ? "लाइट मोड में बदलें" : "Switch to Light Mode") : (isHindi ? "डार्क मोड में बदलें" : "Switch to Deep Indian Night Mode")}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-4.5 h-4.5 xl:w-5 xl:h-5 text-[#F5B942]" /> : <Moon className="w-4.5 h-4.5 xl:w-5 xl:h-5 text-slate-800" />}
          </button>

          {/* 10. Search icon */}
          <button
            type="button"
            onClick={onOpenSearch}
            className="p-1.5 xl:p-2 text-[#D1D5DB] dark:text-[#D1D5DB] light:text-slate-700 hover:text-[#F5B942] hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-slate-100 rounded-full transition-colors cursor-pointer shrink-0"
            title={t('nav.search', 'खोजें')}
            aria-label="Search"
          >
            <Search className="w-4.5 h-4.5 xl:w-5 xl:h-5 stroke-[2]" />
          </button>

          {/* 11 & 12. Dynamic Auth Section (Profile & Logout) */}
          {loading ? (
            <div className="w-24 h-8 animate-pulse bg-white/5 rounded-lg shrink-0" />
          ) : isAuthenticated && user ? (
            <div className="flex items-center gap-1.5 xl:gap-2.5 shrink-0">
              {/* 11. User profile picture and username */}
              <Link
                to="/dashboard"
                className="flex items-center gap-2 py-1 px-1.5 xl:px-2 rounded-xl hover:bg-white/5 dark:hover:bg-white/5 light:hover:bg-slate-100 border border-transparent hover:border-white/10 transition-all group shrink-0"
                title={isHindi ? "डैशबोर्ड पर जाएँ" : "Go to BharatVerse Dashboard"}
              >
                <div className="w-7 h-7 xl:w-8 xl:h-8 rounded-full border border-[#F5B942]/60 overflow-hidden bg-[#071827] shrink-0 shadow-[0_0_8px_rgba(245,185,66,0.3)]">
                  <img
                    src={profilePhoto}
                    alt={displayName}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/assets/user-avatar.png';
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-xs xl:text-sm font-bold text-white dark:text-white light:text-slate-900 group-hover:text-[#F5B942] transition-colors truncate max-w-[85px] xl:max-w-[125px] whitespace-nowrap">
                  {displayName}
                </span>
              </Link>

              {/* 12. Logout button */}
              <button
                type="button"
                onClick={handleLogout}
                className="px-2.5 xl:px-3.5 py-1.5 rounded-lg border border-red-500/30 hover:border-red-500/60 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 light:text-red-600 light:hover:text-red-700 text-xs xl:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center gap-1.5 shrink-0 whitespace-nowrap"
                title={t('nav.logout', 'लॉग आउट')}
              >
                <LogOut className="w-3.5 h-3.5 shrink-0" />
                <span>{t('nav.logout', 'लॉग आउट')}</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 shrink-0">
              {/* Login Button */}
              <Link
                to="/login"
                className="px-3 xl:px-4 py-1.5 rounded-lg border border-white/20 hover:border-[#F5B942]/70 bg-white/5 hover:bg-white/10 text-white dark:text-white light:text-slate-900 text-xs xl:text-sm font-semibold transition-all duration-200 shrink-0 whitespace-nowrap"
              >
                {t('common.login', 'Login')}
              </Link>

              {/* Sign Up Button */}
              <Link
                to="/register"
                className="px-3 xl:px-4 py-1.5 rounded-lg bg-[#F5B942] hover:bg-[#E9A52D] text-[#050D18] text-xs xl:text-sm font-bold shadow-md hover:shadow-[#F5B942]/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shrink-0 whitespace-nowrap"
              >
                {t('common.register', 'Sign Up')}
              </Link>
            </div>
          )}
        </div>

        {/* TABLET & MOBILE CONTROLS (< 1024px: 768px, 390px, 320px) */}
        <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Mobile Language Button */}
          <button
            type="button"
            onClick={() => setLanguage(language === 'hi' ? 'en' : 'hi')}
            className="px-2.5 py-1 text-xs font-bold rounded-full bg-[#F5B942]/10 border border-[#F5B942]/40 text-[#F5B942] hover:bg-[#F5B942]/20 transition-all cursor-pointer shadow-sm shrink-0 whitespace-nowrap"
            title={language === 'hi' ? 'Switch to English' : 'हिन्दी में बदलें'}
          >
            {language === 'hi' ? 'EN' : 'हिन्दी'}
          </button>

          {/* Mobile Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-1.5 text-[#D1D5DB] dark:text-[#D1D5DB] light:text-slate-700 hover:text-[#F5B942] rounded-full shrink-0"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-5 h-5 text-[#F5B942]" /> : <Moon className="w-5 h-5 text-slate-800" />}
          </button>

          {/* Mobile Search Trigger */}
          <button
            type="button"
            onClick={onOpenSearch}
            className="p-1.5 text-[#D1D5DB] dark:text-[#D1D5DB] light:text-slate-700 hover:text-[#F5B942] rounded-full shrink-0"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#D1D5DB] dark:text-[#D1D5DB] light:text-slate-700 hover:text-[#F5B942] rounded-lg border border-white/10 shrink-0 cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* TABLET & MOBILE RESPONSIVE DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B1725] dark:bg-[#0B1725] light:bg-white border-b border-[#F5B942]/20 px-4 sm:px-6 py-5 space-y-4 animate-in slide-in-from-top duration-200 max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm sm:text-base font-semibold py-2 px-3 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-[#F5B942]/15 text-[#F5B942] font-bold border border-[#F5B942]/30'
                      : 'text-gray-300 dark:text-gray-300 light:text-slate-700 hover:text-[#F5B942] hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-white/10 dark:border-white/10 light:border-slate-200 flex flex-col gap-2.5">
            {isAuthenticated && user ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full border border-[#F5B942] overflow-hidden shrink-0">
                      <img
                        src={profilePhoto}
                        alt={displayName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="truncate max-w-[180px]">{displayName}</span>
                  </div>
                  <span className="text-xs text-[#F5B942] font-mono">{t('nav.dashboard', 'डैशबोर्ड')}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-center py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{t('nav.logout', 'लॉग आउट')}</span>
                </button>
              </>
            ) : (
              <div className="flex items-center gap-3 pt-1">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center py-2.5 rounded-lg border border-white/20 bg-white/5 text-white font-semibold text-sm"
                >
                  {t('common.login', 'Login')}
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center py-2.5 rounded-lg bg-[#F5B942] text-[#050D18] font-bold text-sm"
                >
                  {t('common.register', 'Sign Up')}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
