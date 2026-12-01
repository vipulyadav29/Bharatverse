import React from 'react';
import { Crown, BookOpen, Clock, MapPin, Award, ExternalLink } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const AboutChaturangaPanel = ({ onOpenHistory }) => {
  const { isHindi } = useLanguage();

  return (
    <div className="rounded-3xl border border-white/10 bg-[#071829] shadow-lg p-5 sm:p-6 text-left space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Crown className="w-5 h-5 text-[#F5B942]" />
          <h3 className="text-lg font-bold text-white font-serif tracking-tight">
            {isHindi ? 'चतुरंग के बारे में' : 'About Chaturanga'}
          </h3>
        </div>
        <span className="text-[11px] font-semibold text-[#F5B942] bg-[#F5B942]/10 px-2 py-0.5 rounded-full border border-[#F5B942]/30">
          {isHindi ? 'शतरंज का मूल पूर्वज' : 'Ancestor of Chess'}
        </span>
      </div>

      {/* Historical Illustration Banner */}
      <div className="relative h-36 w-full rounded-2xl overflow-hidden bg-black/40 border border-white/10">
        <img
          src="/assets/art-bharat-games.png"
          alt="Chaturanga Historical Miniature"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071829] via-transparent to-transparent" />
        <div className="absolute bottom-2 left-3 text-xs text-white/90 font-medium font-serif drop-shadow">
          {isHindi ? 'गुप्त साम्राज्य सैन्य व्यूह रचना' : 'Gupta Empire Military Formation (Vyuha)'}
        </div>
      </div>

      {/* Historical Description */}
      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
        {isHindi
          ? 'चतुरंग एक प्राचीन भारतीय युद्ध-रणनीति खेल है जिसका विकास उत्तरी भारत में गुप्त साम्राज्य के दौरान लगभग ६ठी शताब्दी ईस्वी में हुआ था। यह प्राचीन भारतीय चतुरंगिणी सेना के चार अंगों का प्रतिनिधित्व करता है: पदाति (पैदल सैनिक), अश्व (घुड़सवार), गज (हाथी), और रथ।'
          : 'Chaturanga is an ancient Indian strategy game that developed in northern India during the Gupta Empire around the 6th century CE. It represents the four divisions of the ancient Indian army: infantry, cavalry, war elephants, and chariotry.'}
      </p>

      {/* Fact Grid */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
          <span className="text-gray-400 text-[11px] flex items-center gap-1">
            <MapPin className="w-3 h-3 text-[#F5B942]" /> {isHindi ? 'उत्पत्ति' : 'Origin'}
          </span>
          <span className="font-bold text-white">{isHindi ? 'प्राचीन भारत' : 'Ancient India'}</span>
        </div>

        <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
          <span className="text-gray-400 text-[11px] flex items-center gap-1">
            <Clock className="w-3 h-3 text-[#F5B942]" /> {isHindi ? 'कालखंड' : 'Period'}
          </span>
          <span className="font-bold text-white">{isHindi ? '६ठी शताब्दी ईस्वी' : '6th Century CE'}</span>
        </div>

        <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
          <span className="text-gray-400 text-[11px] flex items-center gap-1">
            <Award className="w-3 h-3 text-[#F5B942]" /> {isHindi ? 'प्रकार' : 'Type'}
          </span>
          <span className="font-bold text-white">{isHindi ? 'रणनीतिक युद्ध खेल' : 'Strategic War Game'}</span>
        </div>

        <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
          <span className="text-gray-400 text-[11px] flex items-center gap-1">
            <Crown className="w-3.5 h-3.5 text-[#F5B942]" /> {isHindi ? 'धरोहर' : 'Heritage'}
          </span>
          <span className="font-bold text-white">{isHindi ? 'वैश्विक शतरंज का मूल' : 'Global Chess Origin'}</span>
        </div>
      </div>

      {/* See Full History Link Button */}
      <button
        type="button"
        onClick={() => onOpenHistory('chaturanga')}
        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[#F5B942] hover:text-amber-300 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer shadow-sm hover:scale-[1.01]"
      >
        <BookOpen className="w-4 h-4" />
        <span>{isHindi ? 'सम्पूर्ण ऐतिहासिक विवरण देखें' : 'See Full History'}</span>
        <ExternalLink className="w-3.5 h-3.5 opacity-70" />
      </button>
    </div>
  );
};

export default AboutChaturangaPanel;
