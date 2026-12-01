import React from 'react';
import { Camera, CheckCircle2, MapPin, Calendar, Mail, Edit3, Shield } from 'lucide-react';
import { getProfileImageUrl } from '../../utils/imageUrl';
import { useLanguage } from '../../context/LanguageContext';

const ProfileHero = ({ user, onEditPhoto, onEditProfile }) => {
  const { isHindi } = useLanguage();
  const joinDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(isHindi ? 'hi-IN' : 'en-US', {
        month: 'long',
        year: 'numeric',
      })
    : (isHindi ? 'धरोहर अन्वेषक' : 'Heritage Explorer');

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#F5B942]/30 bg-gradient-to-r from-[#071829] via-[#0A2239] to-[#0D2D4D] shadow-2xl p-6 sm:p-8 md:p-10 text-left">
      {/* Background Indian Architecture Silhouette */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: `url('/assets/hero-temple-bg.png')` }}
      />
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#F5B942]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Left: Avatar + Primary Bio Details */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {/* Avatar with Camera Overlay */}
          <div className="relative group shrink-0">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl overflow-hidden border-2 border-[#F5B942] shadow-xl bg-black/40 ring-4 ring-[#F5B942]/20">
              {user?.profilePhoto || user?.profileImage ? (
                <img
                  src={getProfileImageUrl(user.profilePhoto || user.profileImage)}
                  alt={user?.fullName || 'User Profile'}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/assets/user-avatar.png';
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-3xl sm:text-4xl font-extrabold text-[#F5B942] bg-gradient-to-br from-[#0A2239] to-[#071829]">
                  {user?.fullName?.charAt(0) || 'B'}
                </div>
              )}
            </div>

            {/* Quick Upload Button Overlay */}
            <button
              type="button"
              onClick={onEditPhoto}
              title={isHindi ? 'प्रोफ़ाइल फ़ोटो बदलें' : 'Change Profile Photo'}
              className="absolute -bottom-2 -right-2 p-2.5 rounded-2xl bg-[#F5B942] text-black shadow-lg hover:bg-amber-400 transition-transform duration-200 hover:scale-110 cursor-pointer border-2 border-[#071829]"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>

          {/* User Details */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-semibold text-[#F5B942] tracking-wider uppercase">
                {isHindi ? 'भारतवर्ष में आपका स्वागत है' : 'Welcome to BharatVerse'}
              </span>
              {user?.isVerified && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] font-bold">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  {isHindi ? 'सत्यापित विद्वान' : 'Verified Scholar'}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white font-serif tracking-tight drop-shadow-md">
              {user?.fullName || (isHindi ? 'भारत अन्वेषक' : 'Bharat Explorer')}
            </h1>

            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-amber-300 font-medium">
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-200">
                {user?.interest || (isHindi ? 'इतिहास प्रेमी' : 'History Enthusiast')}
              </span>
              <span>•</span>
              <span className="italic text-gray-300">
                &quot;{user?.bio || (isHindi ? 'उज्जवल भविष्य के निर्माण हेतु अतीत का अन्वेषण।' : 'Exploring the past to build a better tomorrow.')}&quot;
              </span>
            </div>

            {/* Metadata Pills */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-300 pt-1">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#F5B942]" />
                {user?.location || (isHindi ? 'भारत' : 'India')}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#F5B942]" />
                {isHindi ? `शामिल हुए: ${joinDate}` : `Joined ${joinDate}`}
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-[#F5B942]" />
                {user?.email || 'explorer@bharatverse.in'}
              </span>
              <span className="flex items-center gap-1">
                <Shield className="w-3.5 h-3.5 text-blue-400" />
                <span className="capitalize">{user?.role ? (isHindi && user.role === 'student' ? 'विद्यार्थी' : user.role) : (isHindi ? 'विद्यार्थी' : 'Student')}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Right: Edit Profile Button */}
        <div className="self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={onEditProfile}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F5B942] to-amber-500 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-xs sm:text-sm shadow-md transition-transform duration-200 hover:scale-105 cursor-pointer"
          >
            <Edit3 className="w-4 h-4" />
            <span>{isHindi ? 'प्रोफ़ाइल संपादित करें' : 'Edit Profile'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileHero;
