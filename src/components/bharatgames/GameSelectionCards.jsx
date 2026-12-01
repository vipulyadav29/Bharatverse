import React, { useState } from 'react';
import { Crown, Dices, Gamepad2, Play, BookOpen, Clock, Users, Sparkles, Coins, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const GameSelectionCards = ({
  onPlayChaturanga,
  onPlayPachisi,
  onPlayMokshaPatam,
  onOpenHistory,
  activeGame,
}) => {
  const { isHindi } = useLanguage();
  const [filterCategory, setFilterCategory] = useState('all');

  const games = [
    {
      id: 'chaturanga',
      title: 'Chaturanga',
      titleHi: 'चतुरंग',
      category: 'strategy',
      categoryLabel: 'Strategy & War',
      categoryLabelHi: 'रणनीति एवं युद्ध',
      period: '6th Century CE',
      periodHi: '६ठी शताब्दी ईस्वी',
      players: '2 Players / AI',
      playersHi: '२ खिलाड़ी / एआई',
      desc: 'The ancient Indian game that inspired modern chess. Command Raja, Mantri, War Elephants and Chariotry across the Ashtapada.',
      descHi: 'शतरंज का प्राचीन भारतीय मूल पूर्वज। अष्टपद पट पर राजा, मंत्री, गज और रथ सेना का संचालन करें।',
      image: '/assets/game-chaturanga.jpg',
      icon: Crown,
      isPlayable: true,
      onPlay: onPlayChaturanga,
    },
    {
      id: 'pachisi',
      title: 'Pachisi',
      titleHi: 'पचीसी',
      category: 'race',
      categoryLabel: 'Race & Tactics',
      categoryLabelHi: 'दौड़ एवं रणनीति',
      period: 'Ancient India',
      periodHi: 'प्राचीन भारत',
      players: '2-4 Players / AI',
      playersHi: '२-४ खिलाड़ी / एआई',
      desc: 'The national board game of India. Cast cowrie shells, navigate the cross-shaped board, and guide your pawns home.',
      descHi: 'भारत का प्रसिद्ध राष्ट्रीय खेल। कौड़ियाँ फेंकें, क्रूसाकार पट पर चलें और अपनी गोटियों को केंद्र (चार कोणी) तक पहुंचाएं।',
      image: '/assets/game-pachisi.jpg',
      icon: Dices,
      isPlayable: true,
      onPlay: onPlayPachisi,
    },
    {
      id: 'moksha-patam',
      title: 'Moksha Patam',
      titleHi: 'मोक्ष पटम',
      category: 'philosophical',
      categoryLabel: 'Philosophical Race',
      categoryLabelHi: 'आध्यात्मिक यात्रा',
      period: '13th Century CE',
      periodHi: '१३वीं शताब्दी ईस्वी',
      players: '2 Players / AI',
      playersHi: '२ खिलाड़ी / एआई',
      desc: 'The authentic Vedic predecessor to Snakes and Ladders. Climb virtues (Bhakti, Vidya, Dana) and avoid vices (Moha, Krodha, Maya) to reach Moksha.',
      descHi: 'सांप-सीढ़ी का मूल वैदिक पूर्वज। सद्गुणों की सीढ़ियाँ चढ़ें और दुर्गुणों से बचते हुए १००वें वर्ग पर मोक्ष प्राप्त करें।',
      image: '/assets/game-traditional-games.jpg',
      icon: Sparkles,
      isPlayable: true,
      onPlay: onPlayMokshaPatam,
    },
    {
      id: 'chaupar',
      title: 'Chaupar',
      titleHi: 'चौपड़',
      category: 'race',
      categoryLabel: 'Royal Cross Game',
      categoryLabelHi: 'शाही पासा खेल',
      period: 'Mahabharata Era',
      periodHi: 'महाभारत काल',
      players: '4 Players',
      playersHi: '४ खिलाड़ी',
      desc: 'The royal board game played in the Mahabharata court, featuring three four-sided long pasas and pairable pawns.',
      descHi: 'महाभारत काल का शाही खेल, जिसमें तीन लम्बे पासे और जोड़ीदार गोटियों का प्रयोग होता है।',
      image: '/assets/game-traditional-games.jpg',
      icon: Gamepad2,
      isPlayable: false,
    },
    {
      id: 'alquerque',
      title: 'Alquerque',
      titleHi: 'अलकर्क',
      category: 'strategy',
      categoryLabel: 'Ancient Strategy',
      categoryLabelHi: 'प्राचीन रणनीति',
      period: '1400 BCE',
      periodHi: '१४०० ईसा पूर्व',
      players: '2 Players',
      playersHi: '२ खिलाड़ी',
      desc: 'The 1400 BCE board game carved at Kurna temple that laid the historical jumping foundations for modern Checkers.',
      descHi: '१४०० ईसा पूर्व का ऐतिहासिक खेल जिसने आधुनिक चेकर्स के कूदने के नियमों की नींव रखी।',
      image: '/assets/game-traditional-games.jpg',
      icon: Crown,
      isPlayable: false,
    },
    {
      id: 'pallanguzhi',
      title: 'Pallanguzhi',
      titleHi: 'पल्लांगुझि',
      category: 'heritage',
      categoryLabel: 'Traditional Mancala',
      categoryLabelHi: 'पारंपरिक मनकला',
      period: 'Sangam Era',
      periodHi: 'संगम काल',
      players: '2 Players',
      playersHi: '२ खिलाड़ी',
      desc: 'Celebrated South Indian 14-pit mancala game played with cowrie shells and tamarind seeds to cultivate rapid mental arithmetic.',
      descHi: 'दक्षिण भारत का प्रसिद्ध १४-गर्त मनकला खेल, जो इमली के बीजों और कौड़ियों से खेला जाता है।',
      image: '/assets/game-traditional-games.jpg',
      icon: Coins,
      isPlayable: false,
    },
  ];

  const filteredGames = games.filter((g) => {
    if (filterCategory === 'all') return true;
    if (filterCategory === 'playable') return g.isPlayable;
    if (filterCategory === 'strategy') return g.category === 'strategy';
    if (filterCategory === 'race') return g.category === 'race' || g.category === 'philosophical';
    return true;
  });

  return (
    <div className="space-y-4 text-left">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white font-serif tracking-tight">
            {isHindi ? 'पारंपरिक भारतीय खेल' : 'Traditional Indian Games'}
          </h2>
          <p className="text-xs sm:text-sm text-gray-400">
            {isHindi
              ? 'रणनीतिक युद्ध, पासा-पट दौड़ अथवा आध्यात्मिक मोक्ष यात्रा के लिए किसी भी खेल का चयन करें।'
              : 'Select an authentic game to enter tactical combat, cross-board race, or karma odyssey.'}
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-xl border border-white/10 text-xs">
          {[
            { id: 'all', label: 'All Games', labelHi: 'सभी खेल' },
            { id: 'playable', label: 'Playable Now', labelHi: 'सक्रिय खेल' },
            { id: 'strategy', label: 'Strategy', labelHi: 'रणनीति' },
            { id: 'race', label: 'Race & Karma', labelHi: 'दौड़ एवं कर्म' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterCategory(tab.id)}
              className={`px-3 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                filterCategory === tab.id
                  ? 'bg-[#F5B942] text-black font-bold shadow'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {isHindi ? tab.labelHi : tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredGames.map((game) => {
          const Icon = game.icon;
          const isActive = activeGame === game.id;

          return (
            <div
              key={game.id}
              className={`group relative rounded-3xl border transition-all duration-300 overflow-hidden flex flex-col justify-between ${
                isActive
                  ? 'border-[#F5B942] bg-[#0A2239] shadow-xl shadow-[#F5B942]/10 ring-1 ring-[#F5B942]'
                  : game.isPlayable
                  ? 'border-white/10 bg-[#071829] hover:border-[#F5B942]/60 hover:shadow-lg hover:shadow-black/40'
                  : 'border-white/5 bg-[#061423]/70 opacity-80 hover:opacity-95'
              }`}
            >
              {/* Card Image Banner */}
              <div className="relative h-44 w-full overflow-hidden bg-black/40">
                <img
                  src={game.image}
                  alt={game.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = '/assets/card-bharat-games-clean.png';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071829] via-[#071829]/40 to-transparent" />

                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-[#F5B942]/40 text-[#F5B942] text-xs font-semibold">
                  <Icon className="w-3.5 h-3.5 text-[#F5B942]" />
                  <span>{isHindi ? game.categoryLabelHi : game.categoryLabel}</span>
                </div>

                {!game.isPlayable && (
                  <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-bold">
                    <span>{isHindi ? 'शीघ्र आ रहा है' : 'Coming Soon'}</span>
                  </div>
                )}

                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-gray-300">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#F5B942]" />
                    {isHindi ? game.periodHi : game.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-blue-400" />
                    {isHindi ? game.playersHi : game.players}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white font-serif group-hover:text-[#F5B942] transition-colors">
                    {isHindi ? game.titleHi : game.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed line-clamp-3">
                    {isHindi ? game.descHi : game.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center gap-3">
                  {game.isPlayable ? (
                    <>
                      <button
                        type="button"
                        onClick={game.onPlay}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#F5B942] to-amber-500 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-xs sm:text-sm shadow-md transition-all duration-200 cursor-pointer hover:scale-[1.02]"
                      >
                        <Play className="w-4 h-4 fill-black" />
                        <span>{isHindi ? 'अभी खेलें' : 'Play Now'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenHistory(game.id)}
                        title={`View ${game.title} History`}
                        className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4 text-[#F5B942]" />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        disabled
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/5 text-gray-400 text-xs font-semibold border border-white/5 cursor-not-allowed"
                      >
                        <span>{isHindi ? 'शीघ्र उपलब्ध' : 'Coming Soon'}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-gray-400" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenHistory(game.id)}
                        title={`View ${game.title} History & Archaeological Notes`}
                        className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4 text-[#F5B942]" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GameSelectionCards;
