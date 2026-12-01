import Course from '../models/Course.js';
import Quiz from '../models/Quiz.js';
import Mission from '../models/Mission.js';
import Event from '../models/Event.js';

export const seedMasterData = async () => {
  try {
    // 1. Seed Courses
    const coursesCount = await Course.countDocuments();
    if (coursesCount === 0) {
      console.log('[Seed] Seeding master courses...');
      await Course.insertMany([
        {
          slug: 'the-maurya-empire',
          title: 'The Maurya Empire',
          description: 'Explore the rise of Chandragupta, Chanakya and the golden age of Ashoka.',
          category: 'Ancient History',
          thumbnail: '/assets/card-learn-history.png',
          totalLessons: 10,
          difficulty: 'Intermediate',
          order: 1,
        },
        {
          slug: 'the-gupta-empire',
          title: 'The Gupta Empire',
          description: 'Discover the Classical Golden Age of Indian science, mathematics, and arts.',
          category: 'Ancient History',
          thumbnail: '/assets/card-learn-history-clean.png',
          totalLessons: 10,
          difficulty: 'Intermediate',
          order: 2,
        },
        {
          slug: 'chola-dynasty',
          title: 'Chola Dynasty',
          description: 'Maritime supremacy, grand living temples and administrative genius.',
          category: 'Medieval History',
          thumbnail: '/assets/card-explore-bharat.png',
          totalLessons: 10,
          difficulty: 'Intermediate',
          order: 3,
        },
        {
          slug: 'ancient-indian-architecture',
          title: 'Ancient Indian Architecture',
          description: 'Marvel at rock-cut temples, stepwells, stupas, and cosmic geometric mandapas.',
          category: 'Art & Culture',
          thumbnail: '/assets/card-culturecraft.png',
          totalLessons: 12,
          difficulty: 'Intermediate',
          isRecommended: true,
          order: 4,
        },
        {
          slug: 'indian-art-and-culture',
          title: 'Indian Art & Culture',
          description: 'Dive into classical dance forms, traditional painting, and vibrant folklore.',
          category: 'Art & Culture',
          thumbnail: '/assets/card-culturecraft-clean.png',
          totalLessons: 8,
          difficulty: 'Beginner',
          isRecommended: true,
          order: 5,
        },
        {
          slug: 'forts-of-rajasthan',
          title: 'Forts of Rajasthan',
          description: 'The hill fortresses, bastions, and royal tales of Mewar, Marwar, and Amber.',
          category: 'Forts & Monuments',
          thumbnail: '/assets/card-explore-bharat-clean.png',
          totalLessons: 10,
          difficulty: 'Intermediate',
          isRecommended: true,
          order: 6,
        },
      ]);
    }

    // 2. Seed Quizzes
    const quizCount = await Quiz.countDocuments();
    if (quizCount === 0) {
      console.log('[Seed] Seeding master quizzes...');
      await Quiz.insertMany([
        {
          slug: 'maurya-empire-quiz',
          title: 'Maurya Empire Quiz',
          category: 'Ancient History',
          thumbnail: '/assets/card-learn-history.png',
          questionsCount: 10,
          durationMinutes: 15,
          difficulty: 'Intermediate',
          order: 1,
        },
        {
          slug: 'gupta-empire-quiz',
          title: 'Gupta Empire Quiz',
          category: 'Ancient History',
          thumbnail: '/assets/card-learn-history-clean.png',
          questionsCount: 10,
          durationMinutes: 15,
          difficulty: 'Intermediate',
          order: 2,
        },
        {
          slug: 'indian-freedom-struggle',
          title: 'Indian Freedom Struggle',
          category: 'Modern India',
          thumbnail: '/assets/card-explore-bharat.png',
          questionsCount: 10,
          durationMinutes: 15,
          difficulty: 'Intermediate',
          order: 3,
        },
      ]);
    }

    // 3. Seed Missions
    const missionCount = await Mission.countDocuments();
    if (missionCount === 0) {
      console.log('[Seed] Seeding master BharatQuest missions...');
      await Mission.insertMany([
        {
          slug: 'bharatquest-main',
          title: 'BharatQuest: Path of the Emperors',
          description: 'Complete new missions, solve challenges and earn rewards.',
          thumbnail: '/assets/art-warrior.png',
          rewardXP: 500,
          badgeReward: 'Quest Champion',
          category: 'BharatQuest',
          active: true,
        },
      ]);
    }

    // 4. Seed Events
    const eventsCount = await Event.countDocuments();
    if (eventsCount === 0) {
      console.log('[Seed] Seeding upcoming events...');
      await Event.insertMany([
        {
          slug: 'ancient-indian-universities',
          day: '15',
          month: 'Nov',
          title: 'Live Session: Ancient Indian Universities',
          description: 'Interactive talk with renowned archaeology historians',
          actionType: 'join',
          actionLabel: 'Join Live →',
          order: 1,
        },
        {
          slug: 'quiz-competition-nov',
          day: '22',
          month: 'Nov',
          title: 'Quiz Competition',
          description: 'Win exciting rewards!',
          actionType: 'register',
          actionLabel: 'Register →',
          order: 2,
        },
        {
          slug: 'virtual-tour-hampi',
          day: '01',
          month: 'Dec',
          title: 'Virtual Tour: Hampi',
          description: 'Explore UNESCO site',
          actionType: 'remind',
          actionLabel: 'Remind Me →',
          order: 3,
        },
      ]);
    }
  } catch (err) {
    console.error('[Seed Error]:', err.message);
  }
};
