import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { BookOpen, MapPin, Shield, Landmark, Gamepad2, Trophy } from 'lucide-react';

const RegisterInfoPanel = () => {
  const { isHindi } = useLanguage();

  const infoCards = [
    {
      icon: BookOpen,
      title: isHindi ? 'इतिहास जानें' : 'Learn History',
      desc: isHindi ? 'महान सभ्यताओं की प्रेरक कहानियों का अन्वेषण करें।' : 'Explore stories of great civilizations.',
    },
    {
      icon: MapPin,
      title: isHindi ? 'भारत का अन्वेषण' : 'Explore Bharat',
      desc: isHindi ? 'स्मारकों, नगरों और सांस्कृतिक स्थलों की खोज करें।' : 'Discover monuments, cities and cultural sites.',
    },
    {
      icon: Shield,
      title: isHindi ? 'भारतक्वेस्ट' : 'BharatQuest',
      desc: isHindi ? 'वास्तविक इतिहास पर आधारित रोमांचक मिशन व पहेलियां हल करें।' : 'Solve quests and challenges based on real history.',
    },
    {
      icon: Landmark,
      title: isHindi ? 'कल्चरक्राफ्ट' : 'CultureCraft',
      desc: isHindi ? 'अपनी खुद की ऐतिहासिक सभ्यता का निर्माण व प्रबंधन करें।' : 'Build and manage your own civilization.',
    },
    {
      icon: Gamepad2,
      title: isHindi ? 'भारत खेल' : 'Bharat Games',
      desc: isHindi ? 'आनंददायक और ज्ञानवर्धक पारंपरिक खेल खेलें।' : 'Play fun and educational games.',
    },
    {
      icon: Trophy,
      title: isHindi ? 'उपलब्धियां' : 'Achievements',
      desc: isHindi ? 'विशेष बैज अर्जित करें और अपनी प्रगति ट्रैक करें।' : 'Earn badges and track your progress.',
    },
  ];

  return (
    <div className="relative w-full h-full min-h-[520px] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#F5B942]/35 shadow-2xl flex flex-col justify-between p-4 sm:p-5 lg:p-5 select-none group">
      {/* Background Image: Indian Warrior & Sunset Fort */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src="/assets/login-warrior-bg.png"
          alt="Ancient Indian Warrior with Saffron Flag at Sunset"
          className="w-full h-full object-cover object-[75%_center] transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Ambient Dark Gradient Overlay for Maximum Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050D18]/90 via-[#050D18]/65 to-[#050D18]/95" />
      </div>

      {/* TOP SECTION: Header Quotation */}
      <div className="relative z-10 text-right pt-0.5 pr-1">
        <blockquote className="font-serif-title italic font-bold text-base sm:text-lg lg:text-xl text-white leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
          {isHindi ? (
            <>
              “एक नई यात्रा,<br />
              एक समृद्ध आप”
            </>
          ) : (
            <>
              “A new journey,<br />
              A richer you”
            </>
          )}
        </blockquote>
        {/* Golden decorative underline aligned right */}
        <div className="flex justify-end mt-1.5">
          <div className="w-14 h-1 bg-[#F5B942] rounded-full shadow-[0_0_8px_#F5B942]" />
        </div>
      </div>

      {/* MIDDLE SECTION: 6 Translucent Information Cards */}
      <div className="relative z-10 space-y-2 sm:space-y-2.5 my-3 text-left">
        {infoCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-3 p-2 sm:p-2.5 rounded-xl bg-[#071827]/80 hover:bg-[#071827]/95 border border-[#F5B942]/20 hover:border-[#F5B942]/50 backdrop-blur-md transition-all duration-200 shadow-md group/card"
            >
              {/* Golden Icon Container */}
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#050D18]/90 border border-[#F5B942]/50 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(245,185,66,0.25)] transition-transform group-hover/card:scale-105">
                <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#F5B942]" />
              </div>

              {/* Title & Description */}
              <div className="flex flex-col min-w-0">
                <h4 className="text-xs sm:text-sm font-bold text-white group-hover/card:text-[#F5B942] transition-colors leading-tight drop-shadow-sm truncate">
                  {card.title}
                </h4>
                <p className="text-[11px] sm:text-xs text-[#D1D5DB] leading-snug drop-shadow-sm mt-0.5 line-clamp-1">
                  {card.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* BOTTOM SECTION: Subtle Heritage Golden Accent Line */}
      <div className="relative z-10 flex items-center justify-center gap-2 text-xs text-[#F5B942] opacity-80 pt-1">
        <span>❖</span>
        <div className="w-20 h-0.5 bg-[#F5B942]/40 rounded-full" />
        <span>❖</span>
      </div>
    </div>
  );
};

export default RegisterInfoPanel;