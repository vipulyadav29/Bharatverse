import React from 'react';
import { Users, BrainCircuit, Landmark, Gamepad2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const PlatformFeatures = () => {
  const { t } = useLanguage();

  const features = [
    {
      id: 'interactive',
      icon: Users,
      title: t('home.platformFeatures.interactiveLearning', 'Interactive Learning'),
      description: t('home.platformFeatures.interactiveLearningDesc', 'Engaging and fun experiences'),
    },
    {
      id: 'ai-powered',
      icon: BrainCircuit,
      title: t('home.platformFeatures.aiPersonalized', 'AI-Powered'),
      description: t('home.platformFeatures.aiPersonalizedDesc', 'Personalized journeys'),
    },
    {
      id: 'rich-content',
      icon: Landmark,
      title: t('home.platformFeatures.richCulture', 'Rich Cultural Content'),
      description: t('home.platformFeatures.richCultureDesc', 'Authentic and accurate'),
    },
    {
      id: 'play-build',
      icon: Gamepad2,
      title: t('home.platformFeatures.playBuild', 'Play & Build'),
      description: t('home.platformFeatures.playBuildDesc', 'Games and simulations'),
    },
  ];

  return (
    <section className="relative z-20 w-full border-t border-white/10 bg-[#050D18]/95 py-5 sm:py-7 backdrop-blur-md">
      <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {features.map((item, index) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.id}
                className={`flex items-center gap-3.5 ${
                  index === 0
                    ? 'lg:pr-4 xl:pr-8'
                    : index === 3
                    ? 'lg:pl-4 xl:pl-8'
                    : 'lg:px-4 xl:px-8'
                } pt-3.5 sm:pt-0 first:pt-0 group`}
              >
                {/* Golden Heritage Icon */}
                <div className="shrink-0 flex items-center justify-center">
                  <IconComp className="w-8 h-8 sm:w-9 sm:h-9 text-[#F5B942] stroke-[1.6] transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_0_10px_rgba(245,185,66,0.35)]" />
                </div>

                {/* Typography */}
                <div className="flex flex-col text-left">
                  <h4 className="font-serif-title font-bold text-white text-sm sm:text-base xl:text-lg tracking-wide group-hover:text-[#F5B942] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-[#D1D5DB] text-xs sm:text-sm font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PlatformFeatures;
