import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, MapPin, Shield, Landmark, Gamepad2, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const getModules = (isHindi) => [
  {
    id: 'learn-history',
    title: isHindi ? 'इतिहास सीखें' : 'Learn History',
    desc: isHindi
      ? 'संवादात्मक समयरेखाओं के साथ प्राचीन, मध्यकालीन और आधुनिक भारतीय इतिहास का अन्वेषण करें।'
      : 'Explore ancient, medieval, and modern Indian history with interactive timelines.',
    path: '/learn-history',
    buttonText: isHindi ? 'अध्ययन शुरू करें' : 'Start Learning',
    icon: BookOpen,
    image: '/assets/card-learn-history-clean.png',
    accentColor: 'text-[#F5B942]',
    borderGlow: 'hover:border-[#F5B942]/60 hover:shadow-[0_8px_30px_rgba(245,185,66,0.25)]',
  },
  {
    id: 'explore-bharat',
    title: isHindi ? 'भारत अन्वेषण' : 'Explore Bharat',
    desc: isHindi
      ? 'स्मारकों, ऐतिहासिक धरोहर स्थलों, स्थापत्य चमत्कारों और सांस्कृतिक केंद्रों की खोज करें।'
      : 'Discover monuments, historical places, architectural wonders, and cultural sites.',
    path: '/explore-bharat',
    buttonText: isHindi ? 'अन्वेषण शुरू करें' : 'Start Exploring',
    icon: MapPin,
    image: '/assets/card-explore-bharat-clean.png',
    accentColor: 'text-amber-400',
    borderGlow: 'hover:border-amber-400/60 hover:shadow-[0_8px_30px_rgba(251,191,36,0.25)]',
  },
  {
    id: 'bharatquest',
    title: isHindi ? 'भारतक्वेस्ट' : 'BharatQuest',
    desc: isHindi
      ? 'ऐतिहासिक साहसिक अभियानों, कूटनीतिक दुविधाओं और रोल-प्लेइंग चुनौतियों में भाग लें।'
      : 'Participate in historical missions, strategic dilemmas, and roleplaying challenges.',
    path: '/bharatquest',
    buttonText: isHindi ? 'अभियान खेलें' : 'Play Quest',
    icon: Shield,
    image: '/assets/card-bharatquest-clean.png',
    accentColor: 'text-cyan-400',
    borderGlow: 'hover:border-cyan-400/60 hover:shadow-[0_8px_30px_rgba(34,211,238,0.25)]',
  },
  {
    id: 'culturecraft',
    title: isHindi ? 'कल्चरक्राफ्ट' : 'CultureCraft',
    desc: isHindi
      ? 'प्राचीन भारतीय सभ्यताओं, नगरों, और व्यापार मार्गों का निर्माण और कुशल प्रबंधन करें।'
      : 'Build, architect, and manage ancient Indian civilizations and trade networks.',
    path: '/culturecraft',
    buttonText: isHindi ? 'निर्माण शुरू करें' : 'Start Building',
    icon: Landmark,
    image: '/assets/card-culturecraft-clean.png',
    accentColor: 'text-emerald-400',
    borderGlow: 'hover:border-emerald-400/60 hover:shadow-[0_8px_30px_rgba(52,211,153,0.25)]',
  },
  {
    id: 'bharat-games',
    title: isHindi ? 'भारत गेम्स' : 'Bharat Games',
    desc: isHindi
      ? 'पारंपरिक भारतीय खेल खेलें, जिनमें प्राचीन चतुरंग, पचीसी, और मोक्ष पटम शामिल हैं।'
      : 'Play traditional Indian games, including ancient Chaturanga, Pachisi, and Moksha Patam.',
    path: '/bharat-games',
    buttonText: isHindi ? 'खेल खेलें' : 'Play Games',
    icon: Gamepad2,
    image: '/assets/card-bharat-games-clean.png',
    accentColor: 'text-purple-400',
    borderGlow: 'hover:border-purple-400/60 hover:shadow-[0_8px_30px_rgba(192,132,252,0.25)]',
  },
];

const LearningModules = () => {
  const { isHindi } = useLanguage();
  const modules = getModules(isHindi);

  return (
    <section className="space-y-4 select-none">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif-title font-bold text-xl sm:text-2xl text-white tracking-wide flex items-center gap-2">
            {isHindi ? 'अध्ययन मॉड्यूल खोजें' : 'Explore Learning Modules'}
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            {isHindi
              ? 'भारत की महान सभ्यता के विविध आयामों में डूब जाएं'
              : 'Immerse yourself into distinct dimensions of India\'s civilization'}
          </p>
        </div>
      </div>

      {/* Grid of 5 Module Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {modules.map((m) => {
          const Icon = m.icon;
          return (
            <div
              key={m.id}
              className={`relative rounded-2xl overflow-hidden bg-[#071827]/90 border border-white/10 ${m.borderGlow} transition-all duration-300 flex flex-col justify-between group shadow-lg hover:-translate-y-1`}
            >
              {/* Card Image Header */}
              <div className="relative h-36 w-full overflow-hidden">
                <img
                  src={m.image}
                  alt={m.title}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/assets/hero-temple-bg.png';
                  }}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071827] via-[#071827]/40 to-transparent" />
                
                {/* Icon Badge */}
                <div className={`absolute top-3 left-3 w-8 h-8 rounded-xl bg-[#050D18]/90 border border-white/20 flex items-center justify-center shadow backdrop-blur-md ${m.accentColor}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 flex-1 flex flex-col justify-between text-left">
                <div>
                  <h3 className="font-serif-title font-bold text-base text-white group-hover:text-[#F5B942] transition-colors leading-tight">
                    {m.title}
                  </h3>
                  <p className="text-xs text-[#D1D5DB] mt-2 line-clamp-3 leading-relaxed">
                    {m.desc}
                  </p>
                </div>

                {/* Action CTA Button */}
                <div className="mt-4 pt-3 border-t border-white/10">
                  <Link
                    to={m.path}
                    className="w-full py-2 px-3 rounded-xl bg-[#F5B942]/15 hover:bg-[#F5B942] border border-[#F5B942]/40 text-[#F5B942] hover:text-[#050D18] text-xs font-bold transition-all duration-200 flex items-center justify-center gap-1.5 shadow-sm group/btn"
                  >
                    <span>{m.buttonText}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default LearningModules;

