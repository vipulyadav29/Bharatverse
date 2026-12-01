import React from 'react';
import { User, Mail, MapPin, Calendar, Heart, Edit2, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const AboutMeCard = ({ user, onEdit }) => {
  const { isHindi } = useLanguage();
  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(isHindi ? 'hi-IN' : 'en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : (isHindi ? 'प्राचीन काल' : 'Ancient Era');

  const interestsList = user?.interests && user.interests.length
    ? user.interests
    : [
        isHindi ? 'भारतीय इतिहास' : (user?.interest || 'Indian History'),
        isHindi ? 'प्राचीन सभ्यताएं' : 'Ancient Civilizations',
      ];

  return (
    <div className="rounded-3xl border border-white/10 bg-[#071829] shadow-lg p-6 text-left space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <User className="w-5 h-5 text-[#F5B942]" />
          <h3 className="text-lg font-bold text-white font-serif tracking-tight">
            {isHindi ? 'मेरे बारे में' : 'About Me'}
          </h3>
        </div>
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[#F5B942] text-xs font-semibold transition-colors cursor-pointer"
        >
          <Edit2 className="w-3.5 h-3.5" />
          <span>{isHindi ? 'परिचय संपादित करें' : 'Edit Bio'}</span>
        </button>
      </div>

      {/* Biography text */}
      <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
        <span className="text-xs text-amber-300 font-semibold uppercase tracking-wider">
          {isHindi ? 'अन्वेषक का ध्येय एवं दर्शन' : "Explorer's Mission & Philosophy"}
        </span>
        <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-sans">
          &quot;{user?.bio || (isHindi ? 'सांस्कृतिक रूप से समृद्ध भविष्य के निर्माण हेतु भारत के प्राचीन वैभव, स्थापत्य चमत्कारों एवं रणनीतियों का अन्वेषण।' : 'Exploring the ancient corridors, architectural wonders, and strategy of Bharat to build a culturally rich tomorrow.')}&quot;
        </p>
      </div>

      {/* Profile Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
          <User className="w-4 h-4 text-[#F5B942] shrink-0" />
          <div>
            <div className="text-[10px] text-gray-400 uppercase">{isHindi ? 'पूरा नाम' : 'Full Name'}</div>
            <div className="font-bold text-white text-sm">{user?.fullName || (isHindi ? 'भारत अन्वेषक' : 'Bharat Explorer')}</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
          <Mail className="w-4 h-4 text-[#F5B942] shrink-0" />
          <div>
            <div className="text-[10px] text-gray-400 uppercase">{isHindi ? 'ईमेल पता' : 'Email Address'}</div>
            <div className="font-bold text-white text-sm">{user?.email || 'user@bharatverse.in'}</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
          <MapPin className="w-4 h-4 text-[#F5B942] shrink-0" />
          <div>
            <div className="text-[10px] text-gray-400 uppercase">{isHindi ? 'भौगोलिक स्थान' : 'Geographical Location'}</div>
            <div className="font-bold text-white text-sm">{user?.location || (isHindi ? 'भारत' : 'India')}</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
          <Calendar className="w-4 h-4 text-[#F5B942] shrink-0" />
          <div>
            <div className="text-[10px] text-gray-400 uppercase">{isHindi ? 'सदस्यता तिथि' : 'Member Since'}</div>
            <div className="font-bold text-white text-sm">{memberSince}</div>
          </div>
        </div>
      </div>

      {/* Heritage Interests Tags */}
      <div className="space-y-2 pt-2 border-t border-white/10">
        <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider flex items-center gap-1.5">
          <Heart className="w-3.5 h-3.5 text-red-400" />
          {isHindi ? 'विरासत अभिरुचि एवं प्रमुख क्षेत्र' : 'Heritage Passions & Focus Areas'}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {interestsList.map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5B942]/10 border border-[#F5B942]/30 text-[#F5B942] text-xs font-medium"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F5B942]" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutMeCard;