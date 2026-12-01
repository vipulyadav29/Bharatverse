import React from 'react';
import { Sparkles, Calendar, Compass } from 'lucide-react';
import { getProfileImageUrl } from '../../utils/imageUrl';
import { useLanguage } from '../../context/LanguageContext';

const WelcomeBanner = ({ user, stats, onEditPhoto }) => {
  const { isHindi } = useLanguage();
  const displayName = user?.fullName || (isHindi ? 'भारत अन्वेषक' : 'Bharat Explorer');
  const profilePhoto = getProfileImageUrl(user?.profileImage);
  const interest = user?.interest || (isHindi ? 'भारतीय धरोहर' : 'Indian Heritage');

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(isHindi ? 'hi-IN' : 'en-US', {
        month: 'short',
        year: 'numeric',
      })
    : '2026';

  return (
    <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-[#F5B942]/35 shadow-[0_12px_40px_rgba(0,0,0,0.6)] select-none group">
      {/* Background Image: Panoramic Temple Sunset Ghats */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/hero-temple-bg.png"
          alt="Ancient Indian Temple and River Ghats at Sunset"
          className="w-full h-full object-cover object-[center_35%] transition-transform duration-1000 ease-out group-hover:scale-105"
        />
        {/* Cinematic Translucent Dark Overlay for maximum contrast & readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050D18]/95 via-[#050D18]/85 to-[#050D18]/70" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 p-5 sm:p-7 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        
        {/* Left: Avatar + Greeting + Tagline */}
        <div className="flex items-center gap-4 sm:gap-5">
          {/* Avatar with Golden Ring */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={onEditPhoto}
              title={isHindi ? 'प्रोफ़ाइल फ़ोटो बदलें' : 'Click to change profile photo'}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#F5B942] p-1 bg-[#050D18]/80 shadow-[0_0_20px_rgba(245,185,66,0.4)] cursor-pointer hover:scale-105 transition-transform group/avatar block"
            >
              <img
                src={profilePhoto}
                alt={displayName}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/assets/user-avatar.png';
                }}
                className="w-full h-full rounded-full object-cover"
              />
            </button>
            <button
              type="button"
              onClick={onEditPhoto}
              title={isHindi ? 'नई फ़ोटो अपलोड करें' : 'Upload new photo'}
              className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#F5B942] hover:bg-[#FDE047] text-[#050D18] flex items-center justify-center font-bold text-xs shadow cursor-pointer transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Welcome Text */}
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs sm:text-sm font-semibold text-[#F5B942] tracking-wide uppercase">
                {isHindi ? 'विद्यार्थी / अन्वेषक पोर्टल' : 'Student / Explorer Portal'}
              </span>
              <span className="hidden sm:inline text-gray-500">•</span>
              <span className="text-[11px] text-gray-300 flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#F5B942]" />
                {isHindi ? `${memberSince} से अन्वेषक` : `Explorer since ${memberSince}`}
              </span>
            </div>

            <h1 className="font-serif-title font-bold text-2xl sm:text-3xl md:text-4xl text-white tracking-wide mt-1 leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              {isHindi ? 'पुनः स्वागत है,' : 'Welcome Back,'}{' '}
              <span className="text-[#F5B942]">{displayName}</span>!
            </h1>

            <p className="text-xs sm:text-sm text-[#D1D5DB] mt-1.5 max-w-xl leading-relaxed drop-shadow-sm font-medium">
              {isHindi
                ? 'भारत के गौरवशाली इतिहास, संस्कृति और कालजयी धरोहर की अपनी यात्रा जारी रखें।'
                : 'Continue your journey through India\'s glorious history, culture and timeless heritage.'}
            </p>
          </div>
        </div>

        {/* Right: Quick Focus Badge / Quote */}
        <div className="hidden lg:flex flex-col items-end text-right shrink-0">
          <div className="p-3.5 rounded-2xl bg-[#071827]/80 backdrop-blur-md border border-[#F5B942]/25 shadow-lg max-w-xs">
            <div className="flex items-center justify-end gap-1.5 text-xs font-bold text-[#F5B942] mb-1">
              <Compass className="w-3.5 h-3.5" />
              <span>{isHindi ? 'प्रमुख सांस्कृतिक रुचि' : 'Primary Cultural Interest'}</span>
            </div>
            <p className="text-sm font-bold text-white tracking-wide">{interest}</p>
            <p className="font-script text-xs text-[#F5B942]/90 mt-1 italic">
              {isHindi ? '“अपनी जड़ों को जानें, एक उज्जवल भविष्य संवारें।”' : '“Explore your roots, shape a brighter future.”'}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default WelcomeBanner;
