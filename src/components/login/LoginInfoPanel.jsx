import React from 'react';
import { ShieldCheck, Users, Star, Award } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const LoginInfoPanel = () => {
  const { isHindi } = useLanguage();

  const benefits = [
    {
      icon: ShieldCheck,
      title: isHindi ? 'सुरक्षित एवं संरक्षित' : 'Safe & Secure',
      desc: isHindi ? 'आपका व्यक्तिगत डेटा पूर्णतः सुरक्षित है।' : 'Your data is protected.',
    },
    {
      icon: Users,
      title: isHindi ? 'बढ़ते समुदाय से जुड़ें' : 'Join a Growing Community',
      desc: isHindi ? 'हजारों इतिहास एवं संस्कृति प्रेमी।' : 'Thousands of history enthusiasts.',
    },
    {
      icon: Star,
      title: isHindi ? 'उपलब्धियां अनलॉक करें' : 'Unlock Achievements',
      desc: isHindi ? 'अपनी ऐतिहासिक अध्ययन यात्रा को ट्रैक करें।' : 'Track your learning journey.',
    },
  ];

  return (
    <div className="relative w-full h-full min-h-[480px] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#F5B942]/35 shadow-2xl flex flex-col justify-between p-6 sm:p-7 select-none group">
      {/* Background Image: Ancient Indian Warrior at Fort Sunset */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src="/assets/login-warrior-bg.png"
          alt={isHindi ? "सूर्यास्त के समय किले पर भगवा ध्वज लिए प्राचीन भारतीय योद्धा" : "Ancient Indian Warrior with Saffron Flag at Fort Sunset"}
          className="w-full h-full object-cover object-[70%_center] transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Cinematic Dark Gradient Overlay for Maximum Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050D18]/85 via-[#050D18]/50 to-[#050D18]/90" />
      </div>

      {/* TOP SECTION: Heritage Quotation */}
      <div className="relative z-10 text-left pt-2">
        <blockquote className="font-serif-title italic font-medium text-base sm:text-lg lg:text-xl text-white leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
          {isHindi
            ? '“ भारत को जानने का सर्वश्रेष्ठ मार्ग इसे अनुभव करना है। ”'
            : '“ The best way to learn about India is to experience it. ”'}
        </blockquote>
        {/* Golden decorative underline */}
        <div className="w-12 h-0.5 bg-[#F5B942] rounded-full mt-3 shadow-[0_0_8px_#F5B942]" />
      </div>

      {/* MIDDLE SECTION: 3 Benefits */}
      <div className="relative z-10 space-y-4 my-6 text-left">
        {benefits.map((b, idx) => {
          const Icon = b.icon;
          return (
            <div key={idx} className="flex items-center gap-3.5 group/item">
              {/* Golden circular or square badge */}
              <div className="w-9 h-9 rounded-xl bg-[#050D18]/80 border border-[#F5B942]/60 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(245,185,66,0.25)] transition-transform group-hover/item:scale-105">
                <Icon className="w-4.5 h-4.5 text-[#F5B942]" />
              </div>
              <div className="flex flex-col">
                <h4 className="text-xs sm:text-sm font-bold text-white group-hover/item:text-[#F5B942] transition-colors leading-tight drop-shadow-md">
                  {b.title}
                </h4>
                <p className="text-[11px] sm:text-xs text-[#D1D5DB] leading-relaxed drop-shadow-sm mt-0.5">
                  {b.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* BOTTOM SECTION: Decorative Quote Box */}
      <div className="relative z-10 pt-2">
        <div className="p-3.5 sm:p-4 rounded-xl bg-[#050D18]/80 border border-[#F5B942]/45 backdrop-blur-md text-center shadow-lg">
          <p className="font-serif-title italic font-semibold text-xs sm:text-sm text-[#F5B942] leading-relaxed tracking-wide drop-shadow-md">
            {isHindi ? (
              <>
                “अतीत को जानें<br />
                वर्तमान को समझें<br />
                भविष्य को आकार दें”
              </>
            ) : (
              <>
                “Discover the Past<br />
                Understand the Present<br />
                Shape the Future”
              </>
            )}
          </p>
          {/* Subtle Golden Diamond Motif */}
          <div className="flex items-center justify-center gap-1.5 mt-2 text-[#F5B942] opacity-80 text-xs">
            <span>❖</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginInfoPanel;
