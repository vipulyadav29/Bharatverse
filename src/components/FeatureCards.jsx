import React from 'react';
import { BookOpen, MapPin, Shield, Landmark, Gamepad2 } from 'lucide-react';
import FeatureCard from './FeatureCard';
import { useLanguage } from '../context/LanguageContext';

const FeatureCards = () => {
  const { t } = useLanguage();

  const cardsData = [
    {
      id: 'learn-history',
      title: t('home.cards.learnHistoryTitle', 'Learn History'),
      description: t('home.cards.learnHistoryDesc', 'Interactive timelines, stories, quizzes and challenges.'),
      icon: BookOpen,
      accentColor: '#F5B942',
      borderColor: 'rgba(245, 185, 66, 0.35)',
      hoverBorderColor: '#F5B942',
      glowColor: 'rgba(245, 185, 66, 0.4)',
      bgImage: '/assets/card-learn-history-clean.png',
      route: '/learn-history',
    },
    {
      id: 'explore-bharat',
      title: t('home.cards.exploreBharatTitle', 'Explore Bharat'),
      description: t('home.cards.exploreBharatDesc', 'Map-based exploration of historical places, monuments and cultures.'),
      icon: MapPin,
      accentColor: '#38BDF8',
      borderColor: 'rgba(56, 189, 248, 0.35)',
      hoverBorderColor: '#38BDF8',
      glowColor: 'rgba(56, 189, 248, 0.4)',
      bgImage: '/assets/card-explore-bharat-clean.png',
      route: '/explore-bharat',
    },
    {
      id: 'bharatquest',
      title: t('home.cards.bharatQuestTitle', 'BharatQuest'),
      description: t('home.cards.bharatQuestDesc', 'AI-powered historical missions with choices and consequences.'),
      icon: Shield,
      accentColor: '#C084FC',
      borderColor: 'rgba(192, 132, 252, 0.35)',
      hoverBorderColor: '#C084FC',
      glowColor: 'rgba(192, 132, 252, 0.4)',
      bgImage: '/assets/card-bharatquest-clean.png',
      route: '/bharatquest',
    },
    {
      id: 'culturecraft',
      title: t('home.cards.cultureCraftTitle', 'CultureCraft'),
      description: t('home.cards.cultureCraftDesc', 'Build and manage your own ancient civilization.'),
      icon: Landmark,
      accentColor: '#34D399',
      borderColor: 'rgba(52, 211, 153, 0.35)',
      hoverBorderColor: '#34D399',
      glowColor: 'rgba(52, 211, 153, 0.4)',
      bgImage: '/assets/card-culturecraft-clean.png',
      route: '/culturecraft',
    },
    {
      id: 'bharat-games',
      title: t('home.cards.bharatGamesTitle', 'Bharat Games'),
      description: t('home.cards.bharatGamesDesc', 'Play traditional Indian games like Chaturanga and Pachisi.'),
      icon: Gamepad2,
      accentColor: '#FB7185',
      borderColor: 'rgba(251, 113, 133, 0.35)',
      hoverBorderColor: '#FB7185',
      glowColor: 'rgba(251, 113, 133, 0.4)',
      bgImage: '/assets/card-bharat-games-clean.png',
      route: '/bharat-games',
    },
  ];

  return (
    <section className="relative z-20 w-full px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 -mt-8 sm:-mt-10 lg:-mt-12 xl:-mt-14 mb-10 sm:mb-14">
      {/* 5-Column Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-4 xl:gap-5 w-full">
        {cardsData.map((card) => (
          <FeatureCard key={card.id} {...card} />
        ))}
      </div>
    </section>
  );
};

export default FeatureCards;
