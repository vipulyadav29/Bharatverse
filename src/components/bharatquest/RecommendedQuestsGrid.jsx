import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Shield, ArrowRight, Award, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getTranslatedQuest, getTranslatedCategory } from '../../utils/dynamicTranslations';

const QUEST_IMAGE_MAP = {
  'the-lost-scroll-of-nalanda': '/assets/monument-nalanda.jpg',
  'the-secret-of-konark': '/assets/monument-konark-sun-temple.jpg',
  'escape-from-agra-fort': '/assets/ruler-shivaji.jpg',
  'freedom-fighters-trail': '/assets/leader-mahatma-gandhi.jpg',
  'mysteries-of-indus-valley': '/assets/topics/indus-valley-civilization.jpg',
  'the-chola-maritime-armada': '/assets/monument-brihadeeswarar.jpg',
  'secrets-of-ajanta-and-ellora': '/assets/monument-ajanta-caves.jpg',
  'the-golden-age-of-guptas': '/assets/scientist-aryabhata.jpg',
  'vijayanagara-the-forgotten-empire': '/assets/monument-hampi.jpg',
  'the-riddle-of-the-iron-pillar': '/assets/monument-qutb-minar.jpg',
  'rani-of-jhansi-battle-of-gwalior': '/assets/topics/ancient-indian-battles.jpg',
  'subhas-chandra-bose-the-ina-code': '/assets/leader-subhas-chandra-bose.jpg',
  'the-dandi-salt-march-expedition': '/assets/leader-mahatma-gandhi.jpg',
  'takshashila-the-first-university': '/assets/topics/famous-indian-rulers.jpg',
  'stepwells-of-adalaj-the-water-labyrinth': '/assets/monument-rani-ki-vav.jpg',
  'nataraja-the-cosmic-dance-of-chidambaram': '/assets/topics/indian-culture-traditions.jpg',
  'jantar-mantar-astronomical-secrets': '/assets/topics/ancient-indian-science.jpg',
  'the-lost-city-of-dwaraka': '/assets/monument-somnath-temple.jpg',
  'kurukshetra-the-strategic-dilemmas': '/assets/topics/ancient-indian-battles.jpg',
  'samudra-manthan-churning-of-the-ocean': '/assets/monument-elephanta-caves.jpg',
  'brihadeeswarar-temple-the-shadowless-vimana': '/assets/monument-brihadeeswarar.jpg',
  'golconda-diamonds-and-whispering-acoustics': '/assets/monument-golconda-fort.jpg',
  'the-harappan-trade-route-across-arabian-sea': '/assets/monument-dholavira.jpg',
  'sanchi-stupa-the-enigmatic-torana-carvings': '/assets/monument-sanchi-stupa.jpg',
  'kathakali-and-classical-mudra-codes': '/assets/topics/indian-culture-traditions.jpg',
  'battle-of-panipat-tactical-simulator': '/assets/topics/ancient-indian-battles.jpg',
  'ai-enigma-deciphering-the-indus-script': '/assets/monument-harappa.jpg',
  'the-grand-trunk-road-from-pataliputra-to-taxila': '/assets/ruler-chandragupta-maurya.jpg',
};

const getVerifiedQuestImage = (quest) => {
  if (quest?.slug && QUEST_IMAGE_MAP[quest.slug]) {
    return QUEST_IMAGE_MAP[quest.slug];
  }
  if (quest?.image && !quest.image.includes('clean.png') && !quest.image.includes('card-')) {
    return quest.image;
  }
  return '/assets/topics/indus-valley-civilization.jpg';
};

const getDifficultyColor = (diff) => {
  switch ((diff || '').toLowerCase()) {
    case 'easy':
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    case 'advanced':
      return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
    case 'intermediate':
    default:
      return 'bg-[#F5B942]/10 text-[#F5B942] border-[#F5B942]/30';
  }
};

const RecommendedQuestsGrid = ({ quests = [], title = 'Recommended Quests', subtitle }) => {
  const navigate = useNavigate();
  const { isHindi } = useLanguage();

  const handleStart = (quest) => {
    navigate(`/bharatquest/quest/${quest.slug || quest._id}`);
  };

  const getDifficultyLabel = (diff) => {
    if (!isHindi) return diff || 'Intermediate';
    switch ((diff || '').toLowerCase()) {
      case 'easy':
      case 'beginner':
        return 'प्रारंभिक';
      case 'advanced':
      case 'hard':
        return 'उन्नत';
      case 'intermediate':
      case 'medium':
      default:
        return 'मध्यम';
    }
  };

  return (
    <div className="space-y-4 text-left">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#F5B942]" />
          <h3 className="text-lg sm:text-xl font-bold text-white font-serif tracking-tight">
            {title}
          </h3>
        </div>
        <span className="text-xs text-gray-400">
          {subtitle || (isHindi ? `${quests.length} संवादात्मक खोजें उपलब्ध` : `${quests.length} interactive quests available`)}
        </span>
      </div>

      {quests.length === 0 ? (
        <div className="p-8 rounded-2xl bg-[#071727]/60 border border-white/10 text-center space-y-2">
          <Shield className="w-8 h-8 text-gray-500 mx-auto" />
          <p className="text-gray-300 text-sm font-semibold">
            {isHindi ? 'आपके चयनित फ़िल्टर से मेल खाती कोई खोज नहीं मिली।' : 'No quests found matching your selected filter.'}
          </p>
          <p className="text-gray-500 text-xs">
            {isHindi ? 'कृपया कोई अन्य श्रेणी चुनें या खोज शब्द बदलें।' : 'Try selecting another category or clear your search terms.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
          {quests.map((rawQuest) => {
            const quest = getTranslatedQuest(rawQuest, isHindi);
            const diffClass = getDifficultyColor(quest.difficulty);
            const duration = quest.duration || quest.estimatedDuration || (isHindi ? '२० मिनट' : '20 mins');

            return (
              <div
                key={quest._id || quest.slug}
                className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-[#F5B942]/50 bg-[#071829] shadow-md hover:shadow-[0_8px_24px_rgba(245,185,66,0.18)] transition-all duration-300 flex flex-col justify-between"
              >
                {/* Top Image Banner */}
                <div className="relative h-40 w-full overflow-hidden bg-black/40">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105 opacity-65 mix-blend-luminosity"
                    style={{
                      backgroundImage: `url(${getVerifiedQuestImage(quest)})`,
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071829] via-[#071829]/40 to-transparent" />

                  {/* Badges Overlay */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-semibold text-gray-200 border border-white/10">
                      {getTranslatedCategory(quest.category || 'Historical', isHindi)}
                    </span>
                    <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 backdrop-blur-md text-[11px] font-bold text-[#F5B942] border border-[#F5B942]/30">
                      <Award className="w-3 h-3 text-[#F5B942]" />
                      +{quest.xpReward || 100} XP
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-[#F5B942] transition-colors leading-snug line-clamp-1">
                      {quest.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed line-clamp-2">
                      {quest.description}
                    </p>
                  </div>

                  {/* Footer Stats & Start Button */}
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${diffClass}`}>
                        {getDifficultyLabel(quest.difficulty)}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] text-gray-400">
                        <Clock className="w-3 h-3 text-cyan-400" />
                        {duration}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleStart(quest)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] font-bold text-xs shadow-sm hover:shadow-[0_2px_12px_rgba(245,185,66,0.35)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                    >
                      <span>{isHindi ? 'खोज आरंभ करें' : 'Start Quest'}</span>
                      <ArrowRight className="w-3 h-3 text-[#050D18]" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default RecommendedQuestsGrid;
