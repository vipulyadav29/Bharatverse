import React, { useState } from 'react';
import { ArrowRight, Sparkles, CheckCircle2, Clock } from 'lucide-react';
import TopicDetailModal from './TopicDetailModal';
import { useLanguage } from '../../context/LanguageContext';

export const TOPIC_IMAGE_MAP = {
  'ancient-civilizations': '/assets/topics/indus-valley-civilization.jpg',
  'famous-rulers': '/assets/topics/famous-indian-rulers.jpg',
  'battles-events': '/assets/topics/ancient-indian-battles.jpg',
  'art-architecture': '/assets/topics/indian-temple-architecture.jpg',
  'science-innovation': '/assets/topics/ancient-indian-science.jpg',
  'culture-society': '/assets/topics/indian-culture-traditions.jpg',
};

export const TOPIC_DEFAULT_LIST = [
  {
    topicId: 'ancient-civilizations',
    order: 1,
    title: 'Ancient History',
    shortDescription: 'Journey through the Indus Valley Civilization, Harappa, Mohenjo-daro excavations and bronze-age urbanism.',
    fullDescription: 'Delve into the sophisticated urbanism of Harappa, Mohenjo-daro, Rakhigarhi, and Dholavira. Uncover standardized brick construction, complex water harvesting reservoirs, enigmatic pictographic seals, and peaceful trade networks that spanned Mesopotamia and the Persian Gulf.',
    image: '/assets/topics/indus-valley-civilization.jpg',
    category: 'Archaeology & Origins',
    readTime: '6 min read',
    keyPoints: ['Planned cities with baked bricks', 'Advanced underground drainage', 'Standardized weights and measures', 'Ancient marine dockyard at Lothal'],
  },
  {
    topicId: 'famous-rulers',
    order: 2,
    title: 'Famous Rulers',
    shortDescription: 'Explore the vision, statecraft, and legacies of Chandragupta Maurya, Emperor Ashoka, Akbar, and Shivaji.',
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
    shortDescription: 'Momentous military turning points: Kalinga War, the Battles of Panipat, and the 1857 Freedom Struggle.',
    fullDescription: 'Examine momentous military clashes and political turning points: The Battle of the Hydaspes against Alexander, the devastating Kalinga conflict that catalyzed Ashoka\'s pacifism, the three historic Battles of Panipat, and the historic 1857 Uprising.',
    image: '/assets/topics/ancient-indian-battles.jpg',
    category: 'Military History',
    readTime: '8 min read',
    keyPoints: ['261 BCE: Battle of Kalinga transformation', '1526, 1556, 1761: Battles of Panipat', '1857: First War of Independence', 'Naval battles of Kanhoji Angre'],
  },
  {
    topicId: 'art-architecture',
    order: 4,
    title: 'Art & Architecture',
    shortDescription: 'The Taj Mahal, Khajuraho temples, rock-cut Ajanta-Ellora caves, and cosmic Dravidian Gopurams.',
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
    shortDescription: 'Ancient observatories, Jantar Mantar instruments, Aryabhata mathematics, and traditional metallurgy.',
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
    shortDescription: 'Classical Indian dance, traditional festivals, folk arts, silk weaving traditions, and community celebrations.',
    fullDescription: 'Immerse yourself in India\'s living cultural heritage: the eight classical dance forms codifying Bharata Muni\'s Natyashastra, timeless ragas in Carnatic and Hindustani classical music, silk-weaving traditions of Varanasi and Kanchipuram, and sacred festival traditions.',
    image: '/assets/topics/indian-culture-traditions.jpg',
    category: 'Living Traditions',
    readTime: '5 min read',
    keyPoints: ['Natyashastra and 8 classical dances', 'Hindustani and Carnatic musical systems', 'Ancient handloom silk craftsmanship', 'Philosophy of Vasudhaiva Kutumbakam'],
  },
];

const TOPIC_HINDI_MAP = {
  'ancient-civilizations': {
    title: 'प्राचीन इतिहास एवं सभ्यताएँ',
    shortDescription: 'सिंधु घाटी, हड़प्पा, मोहनजोदड़ो के पुरातात्विक अवशेष एवं प्रारंभिक नगरीय सभ्यताएँ।',
  },
  'famous-rulers': {
    title: 'प्रसिद्ध सम्राट एवं शासक',
    shortDescription: 'चंद्रगुप्त मौर्य, सम्राट अशोक, अकबर और छत्रपति शिवाजी महाराज के ऐतिहासिक चित्रण।',
  },
  'battles-events': {
    title: 'ऐतिहासिक युद्ध एवं घटनाएँ',
    shortDescription: 'कलिंग युद्ध, पानीपत के महासंग्राम और १८५७ का स्वतंत्रता संग्राम।',
  },
  'art-architecture': {
    title: 'कला एवं स्थापत्य',
    shortDescription: 'ताजमहल, खजुराहो के मंदिर, अजंता-एलोरा की गुफाएँ एवं भव्य भारतीय मंदिर स्थापत्य।',
  },
  'science-innovation': {
    title: 'विज्ञान एवं प्रौद्योगिकी',
    shortDescription: 'प्राचीन वेधशालाएँ, जंतर-मंतर के खगोलीय यंत्र, आर्यभट्ट का गणितीय ज्ञान एवं धातु विज्ञान।',
  },
  'culture-society': {
    title: 'संस्कृति एवं समाज',
    shortDescription: 'शास्त्रीय भारतीय नृत्य (भरतनाट्यम), पारंपरिक उत्सव, लोककला और सामुदायिक सांस्कृतिक परंपराएँ।',
  },
};

const BORDER_ACCENTS = {
  'ancient-civilizations': 'border-amber-500/30 hover:border-amber-400',
  'famous-rulers': 'border-yellow-500/30 hover:border-yellow-400',
  'battles-events': 'border-rose-500/30 hover:border-rose-400',
  'art-architecture': 'border-orange-500/30 hover:border-orange-400',
  'science-innovation': 'border-cyan-500/30 hover:border-cyan-400',
  'culture-society': 'border-purple-500/30 hover:border-purple-400',
};

const TopicsGrid = ({ topics = [], completedTopics = [], onCompleteTopic }) => {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const { isHindi } = useLanguage();

  // Merge provided topics with master default list to guarantee all 6 topic cards render with accurate data
  const effectiveTopics = TOPIC_DEFAULT_LIST.map((defaultTopic) => {
    const provided = topics.find((t) => t.topicId === defaultTopic.topicId);
    if (!provided) return defaultTopic;

    // Sanitize image: override if erroneous modern lab stock photo or generic card placeholder
    const rawImg = provided.image;
    const isErroneous = !rawImg || rawImg.includes('photo-1532094349884') || rawImg.includes('card-culturecraft') || rawImg.includes('card-learn-history');
    return {
      ...defaultTopic,
      ...provided,
      image: isErroneous ? defaultTopic.image : (TOPIC_IMAGE_MAP[provided.topicId] || rawImg),
    };
  });

  return (
    <section id="topics-section" className="space-y-4 text-left">
      <div className="pb-1 border-b border-white/10">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#F5B942] font-bold mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isHindi ? 'विशिष्ट पाठ्यक्रम' : 'Curated Curriculum'}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white font-serif tracking-tight">
          {isHindi ? 'विषयों के अनुसार अन्वेषण करें' : 'Explore by Topics'}
        </h2>
        <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
          {isHindi
            ? 'युगांतरकारी ऐतिहासिक घटनाओं, सांस्कृतिक शिल्पकला और पथप्रदर्शक महापुरुषों का अध्ययन करें।'
            : 'Select a domain to uncover foundational turning points, cultural masterpieces, and visionary leaders.'}
        </p>
      </div>

      {/* 6 Image-Based Cards in ONE Horizontal Row on Desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5">
        {effectiveTopics.map((topic) => {
          const isCompleted = completedTopics.includes(topic.topicId);
          const borderClass = BORDER_ACCENTS[topic.topicId] || 'border-white/10 hover:border-[#F5B942]';
          const hiData = TOPIC_HINDI_MAP[topic.topicId];
          const displayTitle = isHindi && hiData ? hiData.title : topic.title;
          const displayDesc = isHindi && hiData ? hiData.shortDescription : topic.shortDescription;
          const verifiedImage = TOPIC_IMAGE_MAP[topic.topicId] || topic.image;

          return (
            <div
              key={topic.topicId}
              onClick={() => setSelectedTopic({ ...topic, title: displayTitle, shortDescription: displayDesc, image: verifiedImage })}
              className={`group relative rounded-2xl bg-gradient-to-b from-[#0a1829] to-[#050D18] border ${borderClass} p-3.5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_28px_rgba(245,185,66,0.18)] flex flex-col justify-between cursor-pointer overflow-hidden`}
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#F5B942]/5 rounded-full blur-xl group-hover:bg-[#F5B942]/10 transition-colors pointer-events-none" />

              <div>
                {/* Image Banner */}
                <div className="relative h-32 w-full rounded-xl overflow-hidden mb-3 bg-black/40">
                  <img
                    src={verifiedImage}
                    alt={displayTitle}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500 filter brightness-90"
                    onError={(e) => {
                      e.currentTarget.src = TOPIC_IMAGE_MAP[topic.topicId] || '/assets/topics/indus-valley-civilization.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1829] via-transparent to-black/30" />

                  {/* Completed Badge */}
                  {isCompleted && (
                    <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded-full bg-emerald-500/90 backdrop-blur-md text-white text-[9px] font-bold flex items-center gap-1 shadow">
                      <CheckCircle2 className="w-3 h-3 text-emerald-200" />
                      <span>{isHindi ? 'पूर्ण' : 'Done'}</span>
                    </div>
                  )}

                  {/* Read Time */}
                  <div className="absolute bottom-1.5 left-2 px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-md text-gray-300 text-[9px] flex items-center gap-1 font-mono">
                    <Clock className="w-2.5 h-2.5 text-[#F5B942]" />
                    <span>{topic.readTime || (isHindi ? '६ मिनट' : '6 min')}</span>
                  </div>
                </div>

                {/* Title & Short Description */}
                <h3 className="text-sm font-bold text-white font-serif group-hover:text-[#F5B942] transition-colors leading-snug line-clamp-1">
                  {displayTitle}
                </h3>
                <p className="text-[11px] text-gray-300 mt-1 line-clamp-2 leading-relaxed">
                  {displayDesc}
                </p>
              </div>

              {/* Action Footer: Golden Circular Arrow */}
              <div className="pt-2.5 mt-2.5 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-semibold text-gray-400 group-hover:text-white transition-colors">
                  {isCompleted ? (isHindi ? 'अध्ययन किया' : 'Reviewed') : (isHindi ? 'अन्वेषण करें' : 'Explore')}
                </span>
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#F5B942] to-[#E9A52D] text-[#050D18] flex items-center justify-center transition-all duration-200 group-hover:scale-110 shadow-[0_0_10px_rgba(245,185,66,0.4)]">
                  <ArrowRight className="w-3 h-3 stroke-[2.5]" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Topic Detail Modal */}
      <TopicDetailModal
        topic={selectedTopic}
        isOpen={Boolean(selectedTopic)}
        onClose={() => setSelectedTopic(null)}
        isCompleted={selectedTopic && completedTopics.includes(selectedTopic.topicId)}
        onComplete={async (topicId) => {
          await onCompleteTopic(topicId);
        }}
      />
    </section>
  );
};

export default TopicsGrid;
