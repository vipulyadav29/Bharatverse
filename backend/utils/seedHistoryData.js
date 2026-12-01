import HistoricalPeriod from '../models/HistoricalPeriod.js';
import HistoryTopic from '../models/HistoryTopic.js';
import HistoryStory from '../models/HistoryStory.js';
import Quiz from '../models/Quiz.js';
import Question from '../models/Question.js';
import { ALL_QUIZ_QUESTIONS } from './quizQuestionBank.js';

export const seedHistoryMasterData = async () => {
  try {
    // 1. Seed / Update 10 Historical Periods with authentic local assets
    const masterHistoricalPeriods = [
      {
        periodId: 'indus-valley',
        order: 1,
        title: 'Indus Valley Civilization',
        dateRange: '3300–1300 BCE',
        shortDescription: 'One of the world\'s earliest urban cultures with advanced town planning and metallurgy.',
        fullDescription: 'The Indus Valley Civilization (Harappan Civilization) flourished around the Indus river basin. Known for grid-planned cities, baked brick houses, elaborate covered drainage systems, dockyards at Lothal, and the famous bronze Dancing Girl.',
        image: '/assets/topics/indus-valley-civilization.jpg',
        capital: 'Harappa & Mohenjo-daro',
        majorRulers: ['Priest-Kings / Civic Assemblies'],
        keyHighlights: ['Grid town planning & drainage', 'Great Bath of Mohenjo-daro', 'Standardized weights and measures', 'Lothal tidal dockyard'],
        significance: 'Pioneered advanced civil engineering, sanitation, and international maritime trade in the ancient world.',
        category: 'Ancient Civilization',
      },
        {
          periodId: 'vedic-period',
          order: 2,
          title: 'Vedic Period',
          dateRange: '1500–600 BCE',
          shortDescription: 'The sacred era of Vedic scriptures, philosophical Upanishads, and tribal kingdoms.',
          fullDescription: 'The Vedic Period laid the spiritual, philosophical, and social foundations of Indian culture. It saw the composition of the four Vedas (Rig, Sama, Yajur, Atharva), early astronomy, geometric fire altars (Sulba Sutras), and the formulation of Vedanta.',
          image: '/assets/topics/indian-culture-traditions.jpg',
          capital: 'Hastinapura / Kuru Realm',
          majorRulers: ['King Sudas', 'Janaka of Videha', 'Parikshit'],
          keyHighlights: ['Composition of the Four Vedas', 'Philosophical dialogue of Upanishads', 'Emergence of early iron metallurgy', 'Foundations of Sanskrit literature'],
          significance: 'Origin of Indian philosophical traditions, classical Sanskrit, and spiritual inquiry.',
          category: 'Spiritual Era',
        },
        {
          periodId: 'mahajanapadas',
          order: 3,
          title: 'Mahajanapadas',
          dateRange: '600–300 BCE',
          shortDescription: 'Sixteen great republics and kingdoms sparking the second urbanization and spiritual reforms.',
          fullDescription: 'During the 6th century BCE, sixteen powerful regional states (Mahajanapadas) emerged across northern India, including Magadha, Kosala, Vatsa, and the republican confederacy of the Vajjis. This vibrant epoch witnessed the teachings of Gautama Buddha and Mahavira.',
          image: '/assets/monument-mahabodhi.jpg',
          capital: 'Rajagriha / Vaishali',
          majorRulers: ['Bimbisara', 'Ajatashatru', 'Mahapadma Nanda'],
          keyHighlights: ['Teachings of Buddha & Mahavira', 'Republican assemblies (Ganasanghas)', 'Punch-marked silver coinage', 'Strategic ascent of Magadha'],
          significance: 'Catalyzed revolutionary ethical philosophies and transformed tribal polities into structured imperial states.',
          category: 'Early Classical',
        },
        {
          periodId: 'maurya-empire',
          order: 4,
          title: 'Maurya Empire',
          dateRange: '322–185 BCE',
          shortDescription: 'India\'s first pan-subcontinental empire renowned for Chanakya\'s Arthashastra and Ashoka\'s Dhamma.',
          fullDescription: 'Founded by Chandragupta Maurya under the mentorship of the master strategist Chanakya, the Maurya Empire unified nearly the entirety of the Indian subcontinent. Emperor Ashoka the Great embraced Buddhism after the Kalinga War, erecting lion pillars and rock edicts across Asia.',
          image: '/assets/topics/famous-indian-rulers.jpg',
          capital: 'Pataliputra (Patna)',
          majorRulers: ['Chandragupta Maurya', 'Bindusara', 'Ashoka the Great'],
          keyHighlights: ['Chanakya\'s Arthashastra on statecraft', 'Ashoka\'s Rock & Pillar Edicts', 'Lion Capital of Sarnath (National Emblem)', 'Grand Trunk Road network predecessor'],
          significance: 'First unified subcontinental administration that disseminated message of non-violence and ethical governance across Asia.',
          category: 'Imperial Pan-India',
        },
        {
          periodId: 'gupta-empire',
          order: 5,
          title: 'Gupta Empire',
          dateRange: '320–550 CE',
          shortDescription: 'The Golden Age of India marked by peak achievements in science, mathematics, literature, and art.',
          fullDescription: 'Often celebrated as India\'s Classical Golden Age, the Gupta Empire fostered peace and tremendous intellectual flourishing. Aryabhata formulated the decimal system and planetary orbits; Kalidasa penned timeless Sanskrit epics; and the rust-resistant Iron Pillar of Delhi was forged.',
          image: '/assets/scientist-aryabhata.jpg',
          capital: 'Pataliputra & Ujjain',
          majorRulers: ['Chandragupta I', 'Samudragupta', 'Chandragupta II (Vikramaditya)'],
          keyHighlights: ['Invention and zero/decimal mathematics', 'Ajanta cave paintings and sculpture', 'Kalidasa\'s classical literary masterpieces', 'Nalanda Mahavihara international university'],
          significance: 'Global pinnacle of scientific innovation, classical Sanskrit literature, and sacred temple architecture.',
          category: 'Golden Age',
        },
        {
          periodId: 'delhi-sultanate',
          order: 6,
          title: 'Delhi Sultanate',
          dateRange: '1206–1526 CE',
          shortDescription: 'Era of five successive dynasties introducing Indo-Islamic architecture, sufism, and new music.',
          fullDescription: 'Spanning five dynasties (Mamluk, Khalji, Tughlaq, Sayyid, and Lodi), the Sultanate introduced syncretic Indo-Islamic architectural forms exemplified by the Qutb Minar, Amir Khusrau\'s musical innovations, and extensive canal irrigation works.',
          image: '/assets/monument-qutb-minar.jpg',
          capital: 'Delhi / Daulatabad',
          majorRulers: ['Qutb-ud-din Aibak', 'Razia Sultana', 'Alauddin Khalji'],
          keyHighlights: ['Construction of Qutb Minar complex', 'Rule of Razia Sultana (first female monarch)', 'Amir Khusrau and development of Hindavi', 'Extensive postal and fortification systems'],
          significance: 'Integrated trans-Eurasian trade routes and initiated Indo-Islamic cultural fusion in music, architecture, and cuisine.',
          category: 'Medieval Era',
        },
        {
          periodId: 'mughal-empire',
          order: 7,
          title: 'Mughal Empire',
          dateRange: '1526–1857 CE',
          shortDescription: 'Renowned for monumental architecture, miniature painting schools, and imperial statecraft.',
          fullDescription: 'Established following Babur\'s victory at Panipat, the Mughal Empire peaked under Akbar the Great who promoted Sulh-i-kul (universal peace). Shah Jahan constructed architectural wonders including the Taj Mahal and Red Fort, while Indian textiles accounted for a quarter of global trade.',
          image: '/assets/monument-taj-mahal.jpg',
          capital: 'Agra / Fatehpur Sikri / Shahjahanabad',
          majorRulers: ['Akbar the Great', 'Jahangir', 'Shah Jahan', 'Aurangzeb'],
          keyHighlights: ['Taj Mahal & Fatehpur Sikri architecture', 'Akbar\'s Navratnas (Nine Jewels)', 'Miniature painting schools of Rajasthan & Mughals', 'Dominance in global spice, silk & cotton trade'],
          significance: 'Created architectural wonders of the world and established unified fiscal administration across North and Central India.',
          category: 'Early Modern Empire',
        },
        {
          periodId: 'maratha-empire',
          order: 8,
          title: 'Maratha Empire',
          dateRange: '1674–1818 CE',
          shortDescription: 'Founded by Chhatrapati Shivaji Maharaj championing Swarajya, hill fort warfare, and navy.',
          fullDescription: 'Chhatrapati Shivaji Maharaj established Hindavi Swarajya through guerrilla tactics (Ganimi Kava), disciplined civil governance, and India\'s first dedicated modern naval fleet. In the 18th century, the Maratha Confederacy under the Peshwas expanded across most of the subcontinent.',
          image: '/assets/ruler-shivaji.jpg',
          capital: 'Raigad / Pune',
          majorRulers: ['Chhatrapati Shivaji Maharaj', 'Chhatrapati Sambhaji', 'Peshwa Baji Rao I'],
          keyHighlights: ['Coronation at Raigad Fort (1674)', 'Creation of modern Maratha Navy by Kanhoji Angre', 'Ashta Pradhan council of governance', 'Expansions reaching Attock under Peshwa rule'],
          significance: 'Resurrected indigenous self-rule, revolutionary hill warfare, and established naval defense of Indian waters.',
          category: 'Indigenous Renaissance',
        },
        {
          periodId: 'freedom-struggle',
          order: 9,
          title: 'Freedom Struggle',
          dateRange: '1857–1947 CE',
          shortDescription: 'Epic national movement combining non-violent resistance and revolutionary martyrdom.',
          fullDescription: 'From the First War of Independence in 1857 to the mass mobilizations led by Mahatma Gandhi, Netaji Subhas Chandra Bose\'s Azad Hind Fauj, Bhagat Singh, Sardar Patel, and Rani Lakshmibai, millions of Indians united across regions and creeds to overthrow British colonial rule.',
          image: '/assets/leader-mahatma-gandhi.jpg',
          capital: 'Calcutta / New Delhi',
          majorRulers: ['Mahatma Gandhi', 'Netaji Subhas Chandra Bose', 'Bhagat Singh', 'Sardar Vallabhbhai Patel'],
          keyHighlights: ['Revolt of 1857 / Rani of Jhansi', 'Satyagraha & Dandi Salt March', 'Azad Hind Fauj (INA) campaigns', 'Independence and Midnight Speech (15 August 1947)'],
          significance: 'World\'s largest anti-colonial liberation struggle, inspiring civil rights movements across the globe.',
          category: 'National Movement',
        },
        {
          periodId: 'modern-india',
          order: 10,
          title: 'Modern India',
          dateRange: '1947–Present',
          shortDescription: 'World\'s largest democracy, space pioneer, technology powerhouse, and cultural beacon.',
          fullDescription: 'Under the visionary leadership of Dr. B.R. Ambedkar, India adopted the world\'s most comprehensive democratic constitution in 1950. In the decades since, India achieved the Green Revolution, founded ISRO (landing Chandrayaan on the Moon\'s south pole), and emerged as the 5th largest economy.',
          image: '/assets/monument-gateway-of-india.jpg',
          capital: 'New Delhi',
          majorRulers: ['Dr. B.R. Ambedkar', 'Jawaharlal Nehru', 'Dr. A.P.J. Abdul Kalam'],
          keyHighlights: ['Enactment of the Indian Constitution (1950)', 'Green & White agricultural revolutions', 'ISRO Chandrayaan & Mangalyaan missions', 'Global IT and digital payments leadership (UPI)'],
          significance: 'Sustains vibrant pluralistic democracy of 1.4 billion people while scaling scientific and cultural frontiers.',
          category: 'Contemporary Bharat',
        },
    ];

    for (const p of masterHistoricalPeriods) {
      await HistoricalPeriod.findOneAndUpdate(
        { periodId: p.periodId },
        { $set: p },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }
    console.log('[Seed] 10 Historical Periods verified with authentic local images.');

    // 2. Seed / Update 6 Topics (Explore by Topics)
    const masterTopics = [
      {
        topicId: 'ancient-civilizations',
        order: 1,
        title: 'Ancient History',
        shortDescription: 'Journey through the Indus Valley Civilization, Harappa, Mohenjo-daro excavations and bronze-age urbanism.',
        fullDescription: 'Delve into the sophisticated urbanism of Harappa, Rakhigarhi, and Dholavira. Uncover standardized brick construction, complex water harvesting reservoirs, enigmatic pictographic seals, and peaceful trade networks that spanned Mesopotamia and the Persian Gulf.',
        image: '/assets/topics/indus-valley-civilization.jpg',
        category: 'Archaeology & Origins',
        readTime: '6 min read',
        keyPoints: ['Planned cities with baked bricks', 'Advanced underground drainage', 'Standardized weights and measures', 'Ancient marine dockyard at Lothal'],
      },
      {
        topicId: 'famous-rulers',
        order: 2,
        title: 'Famous Rulers',
        shortDescription: 'Explore the vision, strategies, and legacies of Ashoka, Chandragupta, Shivaji, and Akbar.',
        fullDescription: 'Analyze the leadership philosophies that shaped the subcontinent: Chandragupta Maurya\'s unyielding discipline, Emperor Ashoka\'s ethical edicts of Dhamma, Raja Raja Chola\'s naval ambitions, and Chhatrapati Shivaji Maharaj\'s chivalrous guerrilla code.',
        image: '/assets/topics/famous-indian-rulers.jpg',
        category: 'Leadership & Statecraft',
        readTime: '7 min read',
        keyPoints: ['Ashoka\'s pillars and peace decrees', 'Shivaji\'s innovative hill warfare', 'Raja Raja Chola\'s maritime expeditions', 'Samudragupta\'s military campaigns'],
      },
      {
        topicId: 'battles-events',
        order: 3,
        title: 'Battles & Events',
        shortDescription: 'Momentous military clashes and turning points: Kalinga, Panipat, Plassey, and 1857.',
        fullDescription: 'Examine momentous military clashes and political turning points: The Battle of the Hydaspes against Alexander, the devastating Kalinga conflict that catalyzed Ashoka\'s pacifism, the three Battles of Panipat, and the historic 1857 Uprising.',
        image: '/assets/topics/ancient-indian-battles.jpg',
        category: 'Military History',
        readTime: '8 min read',
        keyPoints: ['261 BCE: Battle of Kalinga transformation', '1526, 1556, 1761: Battles of Panipat', '1857: First War of Independence', 'Naval battles of Kanhoji Angre'],
      },
      {
        topicId: 'art-architecture',
        order: 4,
        title: 'Art & Architecture',
        shortDescription: 'Rock-cut caves of Ellora, towering Dravidian Gopurams, stepwells, and monumental palaces.',
        fullDescription: 'Marvel at India\'s architectural and artistic brilliance: the monolithic Kailash Temple carved top-down from a single basalt cliff at Ellora, the cosmic geometry of Brihadisvara Temple, the geometric marvel of Chand Baori, and delicate Mughal and Rajasthani frescoes.',
        image: '/assets/topics/indian-temple-architecture.jpg',
        category: 'Sacred Monuments',
        readTime: '7 min read',
        keyPoints: ['Kailash Temple: 200,000 tons carved rock', 'Brihadisvara: 80-ton granite vimana dome', 'Ajanta: 2,000-year-old natural dye murals', 'Hampi stone chariot and musical pillars'],
      },
      {
        topicId: 'science-innovation',
        order: 5,
        title: 'Science & Technology',
        shortDescription: 'Pioneering contributions to mathematics, metallurgy, astronomy, and Ayurvedic medicine.',
        fullDescription: 'Discover ancient India\'s world-changing innovations: Aryabhata\'s calculation of Pi and Earth\'s axial rotation, Sushruta\'s surgical procedures (father of plastic surgery), Brahmagupta\'s rules for zero, and the rust-resistant 1,600-year-old Delhi Iron Pillar.',
        image: '/assets/topics/ancient-indian-science.jpg',
        category: 'Science & Discovery',
        readTime: '6 min read',
        keyPoints: ['Zero and decimal place-value system', 'Sushruta Samhita: early rhinoplasty & cataract', 'Wootz crucible steel technology', 'Astronomical observatories of Jantar Mantar'],
      },
      {
        topicId: 'culture-society',
        order: 6,
        title: 'Culture & Society',
        shortDescription: 'Classical dance forms, sacred traditions, literature, culinary traditions, and music.',
        fullDescription: 'Immerse yourself in India\'s living cultural heritage: the eight classical dance forms codifying Bharata Muni\'s Natyashastra, timeless ragas in Carnatic and Hindustani classical music, silk-weaving traditions of Varanasi and Kanchipuram, and sacred festival traditions.',
        image: '/assets/topics/indian-culture-traditions.jpg',
        category: 'Living Traditions',
        readTime: '5 min read',
        keyPoints: ['Natyashastra and 8 classical dances', 'Hindustani and Carnatic musical systems', 'Ancient handloom silk craftsmanship', 'Philosophy of Vasudhaiva Kutumbakam'],
      },
    ];

    const topicsCount = await HistoryTopic.countDocuments();
    if (topicsCount === 0) {
      console.log('[Seed] Seeding 6 History Topics with authentic imagery...');
      await HistoryTopic.insertMany(masterTopics);
    } else {
      // Ensure existing topics are updated with authentic topic images
      for (const t of masterTopics) {
        await HistoryTopic.updateOne(
          { topicId: t.topicId },
          { $set: { image: t.image, title: t.title, shortDescription: t.shortDescription } }
        );
      }
    }

    // 3. Seed / Update 3 Featured Stories
    const masterStories = [
      {
        storyId: 'rise-of-the-maurya-empire',
        order: 1,
        title: 'The Rise of the Maurya Empire',
        description: 'How an abandoned boy and an exiled scholar outsmarted the Nanda dynasty and repelled Alexander\'s generals.',
        category: 'Empire Building',
        readDuration: '6 min read',
        coverImage: '/assets/ruler-chandragupta-maurya.jpg',
        fullText: [
          'In the 4th century BCE, northern India was dominated by the wealthy but oppressive Nanda Empire in Pataliputra, while Alexander the Great\'s Macedonian legions had recently swept through the Indus borderlands.',
          'Chanakya (Vishnugupta), a scholar and master of statecraft from the university city of Taxila, was publicly insulted by the tyrannical King Dhana Nanda. Vowing to dismantle the corrupt dynasty and build a united shield for the subcontinent, Chanakya discovered young Chandragupta Maurya, a youth of extraordinary courage and leadership.',
          'For years, Chanakya tutored Chandragupta in military tactics, administration, intelligence networks, and diplomatic statecraft. Together, they forged alliances with Himalayan mountain chieftains, raised a disciplined army, and systematically outmaneuvered the Nandas.',
          'In 322 BCE, Chandragupta captured Pataliputra and was crowned emperor, establishing the Maurya Dynasty. When Alexander\'s general Seleucus Nicator attempted to reconquer the northwestern territories in 305 BCE, Chandragupta defeated him, securing peace, diplomatic marriages, and 500 war elephants for the empire.'
        ],
        timelineEvents: [
          { year: '326 BCE', event: 'Alexander\'s invasion reaches the Beas river before mutiny forces retreat.' },
          { year: '324 BCE', event: 'Chanakya trains Chandragupta in Taxila and rallies regional allies.' },
          { year: '322 BCE', event: 'Chandragupta captures Pataliputra, inaugurating the Maurya Empire.' },
          { year: '305 BCE', event: 'Treaty with Seleucus Nicator, expanding frontiers into Gandhara.' }
        ],
        importantPersonalities: [
          { name: 'Chandragupta Maurya', role: 'Founder & Emperor', bio: 'United India under its first centralized imperial state through grit and tactical mastery.' },
          { name: 'Chanakya (Kautilya)', role: 'Prime Minister & Mentor', bio: 'Author of the legendary Arthashastra, the world\'s earliest comprehensive manual on politics and statecraft.' },
          { name: 'Megasthenes', role: 'Greek Ambassador', bio: 'Chronicled the glory, peace, and administrative wonders of Pataliputra in his work Indika.' }
        ]
      },
      {
        storyId: 'ashokas-transformation',
        order: 2,
        title: 'Ashoka\'s Transformation',
        description: 'From ruthless conqueror known as Chandashoka to enlightened patron of non-violence and Dhamma.',
        category: 'Spiritual Evolution',
        readDuration: '5 min read',
        coverImage: '/assets/topics/famous-indian-rulers.jpg',
        fullText: [
          'Emperor Ashoka ascended the Maurya throne in 268 BCE, initially known as Chandashoka (Ashoka the Fierce) for his ruthless suppression of rebellions and relentless military expansion.',
          'In the eighth year of his reign (261 BCE), Ashoka launched a brutal campaign against the independent maritime kingdom of Kalinga (modern Odisha). The resulting war was devastating: over 100,000 soldiers perished on the battlefield, 150,000 were driven into exile, and the Daya river ran red with blood.',
          'Walking among the smoking ruins and weeping families, Ashoka was overcome by profound remorse and sorrow. Looking upon the misery his ambition had wrought, he renounced war forever: "What have I done? Victory gained by violence is no victory at all."',
          'Ashoka embraced the compassionate teachings of Buddhism under the monk Upagupta. He transformed into Dharmashoka (Ashoka the Righteous), replacing military conquest with conquest by moral virtue (Dhammavijaya). He erected polished sandstone pillars inscribed with edicts advocating religious tolerance, animal welfare, free hospitals for humans and beasts, and respect for all life.'
        ],
        timelineEvents: [
          { year: '268 BCE', event: 'Ashoka crowned Emperor of the Maurya realm at Pataliputra.' },
          { year: '261 BCE', event: 'The catastrophic Kalinga War leads to Ashoka\'s spiritual awakening.' },
          { year: '258 BCE', event: 'Rock and pillar edicts are commissioned in Brahmi, Kharosthi, and Greek.' },
          { year: '250 BCE', event: 'Convenes the Third Buddhist Council at Pataliputra to foster harmony.' }
        ],
        importantPersonalities: [
          { name: 'Ashoka the Great', role: 'Third Maurya Emperor', bio: 'Pioneered welfare-state governance and spread messages of non-violence across Asia.' },
          { name: 'Upagupta', role: 'Buddhist Sage', bio: 'The spiritual preceptor who guided Ashoka through remorse to Buddhist ethics.' },
          { name: 'Mahendra & Sanghamitra', role: 'Children of Ashoka', bio: 'Travelled to Sri Lanka carrying a sapling of the sacred Bodhi Tree, seeding Dhamma internationally.' }
        ]
      },
      {
        storyId: 'the-golden-age-of-gupta-empire',
        order: 3,
        title: 'The Golden Age of Gupta Empire',
        description: 'A classical renaissance of decimal mathematics, astronomical revelations, Sanskrit poetry, and rock temples.',
        category: 'Art & Golden Era',
        readDuration: '7 min read',
        coverImage: '/assets/scientist-aryabhata.jpg',
        fullText: [
          'Under rulers like Samudragupta and Chandragupta II (Vikramaditya), the Gupta Empire between 320 and 550 CE created unprecedented peace, economic prosperity, and cultural patronage.',
          'This stability unleashed an unprecedented intellectual explosion. At the legendary Nalanda Mahavihara, thousands of scholars from China, Korea, Persia, and Tibet gathered to study astronomy, philosophy, logic, and medicine in vast nine-story libraries.',
          'In mathematics and astronomy, Aryabhata authored the Aryabhatiya at just 23 years of age, proposing that the Earth is spherical, rotates on its axis, and calculates the solar year with astonishing precision. Meanwhile, zero was elevated from a placeholder to an arithmetic entity, sparking the numeral system that powers modern computation.',
          'In the visual arts, the rock-cut monasteries of Ajanta reached their aesthetic zenith with natural mineral frescoes, while the poet Kalidasa authored masterpieces like Abhijnanashakuntalam and Meghaduta.'
        ],
        timelineEvents: [
          { year: '320 CE', event: 'Chandragupta I establishes the Gupta Era and expands realm across the Gangetic plain.' },
          { year: '375 CE', event: 'Chandragupta II (Vikramaditya) patronizes the Navratnas (Nine Jewels), including Kalidasa.' },
          { year: '476 CE', event: 'Birth of Aryabhata in Kusumapura (Pataliputra), penning the Aryabhatiya in 499 CE.' },
          { year: '550 CE', event: 'Nalanda Mahavihara reaches peak as Asia\'s premier residential university.' }
        ],
        importantPersonalities: [
          { name: 'Aryabhata', role: 'Astronomer & Mathematician', bio: 'Pioneered trigonometry, calculated Pi to 4 decimal places, and formulated that Earth rotates on its axis.' },
          { name: 'Kalidasa', role: 'Classical Sanskrit Dramatist', bio: 'Author of timeless masterpieces including Shakuntala and Meghaduta.' },
          { name: 'Samudragupta', role: 'Emperor & Patron of Arts', bio: 'Celebrated on gold coins as an accomplished musician playing the veena.' }
        ]
      }
    ];

    const storiesCount = await HistoryStory.countDocuments();
    if (storiesCount === 0) {
      console.log('[Seed] Seeding 3 Featured Stories...');
      await HistoryStory.insertMany(masterStories);
    } else {
      for (const s of masterStories) {
        await HistoryStory.updateOne(
          { storyId: s.storyId },
          { $set: { coverImage: s.coverImage } }
        );
      }
    }

    // 4. Seed Question Master Bank (320 distinct bilingual historical questions)
    const questionCount = await Question.countDocuments();
    if (questionCount < ALL_QUIZ_QUESTIONS.length) {
      console.log(`[Seed] Seeding/Updating ${ALL_QUIZ_QUESTIONS.length} master historical quiz questions...`);
      const bulkOps = ALL_QUIZ_QUESTIONS.map((q) => ({
        updateOne: {
          filter: { questionId: q.questionId },
          update: { $set: q },
          upsert: true,
        },
      }));
      await Question.bulkWrite(bulkOps);
      console.log(`[Seed] Successfully seeded ${ALL_QUIZ_QUESTIONS.length} historical questions into Question collection.`);
    }

    // 5. Seed / Sync History Quick Quiz questions inside Quiz collection
    let historyQuiz = await Quiz.findOne({ slug: 'history-quick-quiz' });
    const quickQuestionsSample = ALL_QUIZ_QUESTIONS.slice(0, 10).map((q) => ({
      questionText: q.questionText,
      options: q.options,
      correctOptionIndex: q.correctOptionIndex,
      explanation: q.explanation,
    }));

    if (!historyQuiz) {
      console.log('[Seed] Creating BharatVerse History Quick Quiz in Quiz collection...');
      historyQuiz = await Quiz.create({
        slug: 'history-quick-quiz',
        title: 'BharatVerse History Quick Quiz',
        category: 'Ancient & Classical History',
        thumbnail: '/assets/card-learn-history.png',
        questionsCount: quickQuestionsSample.length,
        durationMinutes: 10,
        difficulty: 'Intermediate',
        questions: quickQuestionsSample,
      });
    } else if (!historyQuiz.questions || historyQuiz.questions.length === 0) {
      historyQuiz.questions = quickQuestionsSample;
      historyQuiz.questionsCount = quickQuestionsSample.length;
      await historyQuiz.save();
    }

    console.log('[Seed] Learn History master data ready.');
  } catch (err) {
    console.error('[Seed Error in History]:', err.message);
  }
};
