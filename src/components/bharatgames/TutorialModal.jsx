import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, BookMarked, Sparkles, Crown, Swords, Shield, Trophy, Dices } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const TUTORIAL_DATA = {
  chaturanga: {
    titleEn: 'Chaturanga Masterclass',
    titleHi: 'चतुरंग मास्टरक्लास',
    slidesEn: [
      {
        step: 1,
        title: '1. The Ashtapada 8x8 Battlefield',
        subtitle: 'The sacred 64-square arena of ancient commanders',
        icon: Crown,
        content:
          'Chaturanga is played on an 8×8 grid known as the Ashtapada. Both opposing armies arrange their forces across the opposite back ranks. White commands ranks 1 & 2; Black commands ranks 7 & 8.',
        details: [
          'Back Rank: Chariot, Horse, Elephant, Minister, King, Elephant, Horse, Chariot.',
          'Front Rank: Eight Foot Soldiers (Padati) forming the defensive line.',
          'Unlike modern chess, the Ashtapada was historically uncheckered.',
        ],
        tip: 'Controlling the central four squares gives your horses and chariot lines immense striking range.',
      },
      {
        step: 2,
        title: '2. The Royal Court: Raja & Mantri',
        subtitle: 'The Sovereign Monarch and Chief Tactical Counselor',
        icon: Shield,
        content:
          'The Raja (King) is the heart of your realm. He can move 1 step in any direction (orthogonal or diagonal). The Mantri (Counselor/Minister) moves exactly 1 square diagonally.',
        details: [
          'Raja: 1 square in all 8 directions. If captured, the match immediately ends!',
          'Mantri: 1 square diagonally. An agile defensive bodyguard.',
          'Coordinate your pieces so the Mantri protects the Raja against flanking strikes.',
        ],
        tip: 'Keep your Mantri close to the center to defend the Raja against enemy Elephants.',
      },
      {
        step: 3,
        title: '3. War Chariots, Elephants & Cavalry',
        subtitle: 'Ratha, Gaja and Ashva in tactical coordination',
        icon: Swords,
        content:
          'The heavy armored forces of ancient India possess distinctive movements that reward tactical planning:',
        details: [
          'Ratha (War Chariot): Moves straight along open horizontal or vertical lines any distance.',
          'Gaja (War Elephant): Leaps exactly 2 squares diagonally, jumping over any piece in between!',
          'Ashva (Warhorse): Leaps in an agile L-shape (2 squares in one direction, 1 perpendicular).',
        ],
        tip: 'Because the Gaja leaps two squares, it can jump over friendly soldiers to surprise enemy cavalry.',
      },
      {
        step: 4,
        title: '4. Foot Soldiers, Promotion & Victory',
        subtitle: 'Vanguard infantry advancement and sovereign checkmate',
        icon: Trophy,
        content:
          'Padati (Foot Soldiers) march 1 square straight forward without capturing, and strike 1 square diagonally forward. Upon reaching the opposing back rank, a Padati promotes to a Mantri!',
        details: [
          'Promotion: Reaching the 8th rank transforms the soldier into a Minister.',
          'Check (Shah): When the enemy Raja is threatened, guard or evacuate him immediately.',
          'Checkmate / Capture: Capturing or trapping the enemy Raja achieves glorious victory!',
        ],
        tip: 'Promoting a Padati into a Mantri in the endgame can quickly trap the enemy monarch.',
      },
    ],
    slidesHi: [
      {
        step: 1,
        title: '१. अष्टपद ८x८ रणभूमि',
        subtitle: 'प्राचीन सेनापतियों का ६४-वर्गों का पवित्र क्रीड़ा पट',
        icon: Crown,
        content:
          'चतुरंग ८×८ के अष्टपद पट पर खेला जाता है। दोनों विरोधी सेनाएं आमने-सामने की पंक्तियों में अपनी सेनाएं तैनात करती हैं। श्वेत सेना १ और २ पंक्ति की कमान संभालती है, जबकि श्याम सेना ७ और ८ पंक्ति संभालती है।',
        details: [
          'पिछली पंक्ति: रथ, अश्व, गज, मन्त्री, राजा, गज, अश्व, रथ।',
          'अग्रिम पंक्ति: आठ पदाति (पैदल सैनिक) जो रक्षात्मक मोर्चा बनाते हैं।',
          'आधुनिक शतरंज के विपरीत, अष्टपद ऐतिहासिक रूप से एकरंगी (बिना चेकर्ड) होता था।',
        ],
        tip: 'चार केंद्रीय वर्गों पर नियंत्रण आपके अश्वों और रथों को अत्यधिक गतिशीलता देता है।',
      },
      {
        step: 2,
        title: '२. राजदरबार: राजा एवं मन्त्री',
        subtitle: 'संप्रभु सम्राट और प्रधान रणनीतिक सलाहकार',
        icon: Shield,
        content:
          'राजा आपके साम्राज्य का हृदय है। वह किसी भी दिशा में १ कदम (सीधा या तिरछा) चल सकता है। मन्त्री (आधुनिक वज़ीर का पूर्वज) ठीक १ घर तिरछा (कर्णवत) चलता है।',
        details: [
          'राजा: सभी ८ दिशाओं में १ घर। यदि राजा बंदी बन गया, तो मैच तत्काल समाप्त होता है!',
          'मन्त्री: तिरछे १ घर। एक चपल अंगरक्षक जो राजा की रक्षा करता है।',
          'अपनी मोहरों को इस प्रकार व्यवस्थित करें कि मन्त्री राजा को पार्श्व हमलों से बचा सके।',
        ],
        tip: 'राजा को सुरक्षित रखने के लिए मन्त्री को हमेशा राजा के निकट रखें।',
      },
      {
        step: 3,
        title: '३. युद्ध रथ, गज सेना एवं अश्व',
        subtitle: 'रथ, गज और अश्व का रणनीतिक समन्वय',
        icon: Swords,
        content:
          'प्राचीन भारत के भारी सैन्य दलों की विशिष्ट चालें होती हैं जो योजनाबद्ध रणनीति को पुरस्कृत करती हैं:',
        details: [
          'रथ: सीधी क्षैतिज या लंबवत रेखाओं में किसी भी दूरी तक सीधे चलता है।',
          'गज: तिरछे ठीक २ घर छलांग लगाता है, बीच की किसी भी मोहर को फांदकर!',
          'अश्व: चपलता से L-आकार में छलांग लगाता है (२ घर एक दिशा में, १ घर लंबवत)।',
        ],
        tip: 'गज अपने आगे खड़े सैनिकों को फांदकर शत्रु की अग्रिम पंक्ति पर सीधे प्रहार कर सकता है।',
      },
      {
        step: 4,
        title: '४. पदाति, पदोन्नति एवं विजय',
        subtitle: 'अग्रगामी पैदल सेना की प्रगति और राजा की मात',
        icon: Trophy,
        content:
          'पदाति (पैदल सैनिक) बिना काटे १ घर सीधा आगे बढ़ते हैं, और १ घर तिरछा आगे काटकर आक्रमण करते हैं। शत्रु की अंतिम पंक्ति तक पहुँचने पर पदाति मन्त्री के पद पर पदोन्नत हो जाता है!',
        details: [
          'पदोन्नति: आठवीं पंक्ति तक पहुँचने पर सैनिक मन्त्री बन जाता है।',
          'शह (Shah): जब शत्रु का राजा खतरे में हो, तो तत्काल रक्षा करें या राजा को हटाएँ।',
          'मात / बंदी: शत्रु के राजा को घेरकर बंदी बनाना ही गौरवशाली विजय दिलाता है!',
        ],
        tip: 'अंतिम खेल में एक पदाति को मन्त्री बनाने से शत्रु राजा को तुरंत घेरा जा सकता है।',
      },
    ],
  },
  pachisi: {
    titleEn: 'Pachisi Masterclass',
    titleHi: 'पचीसी मास्टरक्लास',
    slidesEn: [
      {
        step: 1,
        title: '1. The Cruciform Board & Char Koni',
        subtitle: 'The 4-arm cross representing cosmic directions',
        icon: Dices,
        content:
          'Pachisi is played on a cloth cross with four arms radiating from the central sanctuary (Char Koni). Each arm has 3 columns of 8 squares. Pawns start inside the Char Koni and travel around the 68-square outer track.',
        details: [
          'Each player commands 4 Gotis (Pawns).',
          'Outer perimeter circuit consists of 68 steps.',
          'Goal: Journey around all four arms and return to the center Char Koni.',
        ],
        tip: 'Deploying multiple pawns early gives you flexibility when deciding which piece to advance.',
      },
      {
        step: 2,
        title: '2. Grace Rolls & Track Entry',
        subtitle: 'Summoning pawns from base onto the battlefield',
        icon: Sparkles,
        content:
          'Rolling a 1 or a 6 on your turn constitutes a "grace roll". This allows you to summon a pawn from your Char Koni base onto your arm\'s starting square.',
        details: [
          'Rolls of 2, 3, 4, 5 advance already deployed pawns.',
          'Grace rolls (1 or 6) can either spawn a new pawn or advance an active pawn.',
          'Safe castle squares marked with an "X" offer immediate protection on entry.',
        ],
        tip: 'Always prioritize spawning a second pawn when you roll a grace roll of 1 or 6.',
      },
      {
        step: 3,
        title: '3. Safe Castles & Capturing',
        subtitle: 'Navigating safe havens and banishing opponents',
        icon: Shield,
        content:
          'Squares marked with an "X" (squares 0, 11, 17, 28, 34, 45, 51, 62) are safe castles. No pawn can be captured while resting on a castle square.',
        details: [
          'Landing on an opponent pawn on an unsafe square captures it, sending it back to base.',
          'Castle squares allow multiple friendly and enemy pawns to coexist safely.',
        ],
        tip: 'If an enemy pawn is 1–6 squares behind you, seek immediate sanctuary on the nearest castle square.',
      },
      {
        step: 4,
        title: '4. The Home Column Victory',
        subtitle: 'Ascending the home lane into the Char Koni',
        icon: Trophy,
        content:
          'After traversing all 68 steps of the outer track, your pawn turns into its colored middle column (home lane) and journeys to the central Char Koni at step 73.',
        details: [
          'The first player to guide all 4 pawns home into the Char Koni wins the game!',
          'Bonus mastery points and achievements are awarded upon match completion.',
        ],
        tip: 'Carefully calculate your dice roll so your pawns enter the home column without lingering on the outer track.',
      },
    ],
    slidesHi: [
      {
        step: 1,
        title: '१. क्रूसाकार पट एवं चार कोणी',
        subtitle: 'चार दिशाओं में फैली भुजाओं वाला पवित्र पट',
        icon: Dices,
        content:
          'पचीसी क्रूसाकार कपड़े के पट पर खेली जाती है जिसके केंद्र में "चार कोणी" होती है। प्रत्येक भुजा में ३ पंक्तियाँ और ८ वर्ग होते हैं। सभी गोटियाँ केंद्र से यात्रा आरंभ कर ६८ बाहरी वर्गों की परिक्रमा करती हैं।',
        details: [
          'प्रत्येक खिलाड़ी ४ गोटियों का संचालन करता है।',
          'बाहरी परिक्रमा ६८ चरणों की होती है।',
          'लक्ष्य: चारों भुजाओं की परिक्रमा कर वापस केंद्र चार कोणी पहुँचना।',
        ],
        tip: 'शुरुआत में एकाधिक गोटियों को बाहर निकालने से चाल चुनने में आसानी होती है।',
      },
      {
        step: 2,
        title: '२. अनुग्रह अंक एवं पट प्रवेश',
        subtitle: 'आधार से गोटियों को रणभूमि में उतारना',
        icon: Sparkles,
        content:
          'पासे पर १ या ६ का अंक "अनुग्रह अंक" कहलाता है। यह आपको अपनी गोटी को चार कोणी आधार से अपनी भुजा के प्रारंभिक वर्ग पर लाने की अनुमति देता है।',
        details: [
          '२, ३, ४, ५ के अंक पहले से सक्रिय गोटियों को आगे बढ़ाते हैं।',
          '१ या ६ आने पर आप नई गोटी निकाल सकते हैं या पुरानी को आगे बढ़ा सकते हैं।',
        ],
        tip: '१ या ६ आने पर नई गोटी निकालना हमेशा रणनीतिक रूप से लाभकारी होता है।',
      },
      {
        step: 3,
        title: '३. सुरक्षित दुर्ग वर्ग एवं कटाई',
        subtitle: 'दुर्गों का संरक्षण एवं शत्रु गोटियों को बंदी बनाना',
        icon: Shield,
        content:
          '"X" अंकित वर्ग (०, ११, १७, २८, ३४, ४५, ५१, ६२) सुरक्षित दुर्ग हैं। इन पर स्थित गोटियों को कोई काट नहीं सकता।',
        details: [
          'असुरक्षित वर्ग पर शत्रु की गोटी पर उतरने से वह कटकर पुनः आधार चली जाती है।',
          'दुर्ग वर्गों पर आपकी और शत्रु की गोटियाँ सुरक्षित रह सकती हैं।',
        ],
        tip: 'यदि शत्रु की गोटी आपके पीछे हो, तो तुरंत निकटतम दुर्ग वर्ग पर शरण लें।',
      },
      {
        step: 4,
        title: '४. गृह चार कोणी विजय',
        subtitle: 'रंगीन मध्य पंक्ति से गृह में प्रवेश',
        icon: Trophy,
        content:
          '६८ वर्गों की परिक्रमा पूरी करने के बाद गोटी अपनी रंगीन मध्य पंक्ति में मुड़ती है और ७३वें कदम पर केंद्र चार कोणी पहुँचती है।',
        details: [
          'जो खिलाड़ी अपनी सभी ४ गोटियों को पहले घर पहुँचाता है, वह विजयी होता है!',
          'मैच समाप्त होने पर धरोहर प्रोफ़ाइल में अनुभव अंक (XP) जुड़ते हैं।',
        ],
        tip: 'अंतिम समय में सटीक अंक का ध्यान रखें ताकि गोटी सुरक्षित गृह में प्रवेश कर सके।',
      },
    ],
  },
  'moksha-patam': {
    titleEn: 'Moksha Patam Masterclass',
    titleHi: 'मोक्ष पटम मास्टरक्लास',
    slidesEn: [
      {
        step: 1,
        title: '1. The 100-Square Cosmic Ladder',
        subtitle: 'The soul’s progression through planes of existence',
        icon: Sparkles,
        content:
          'Moksha Patam is played on a 10×10 grid of 100 squares, numbering from 1 at the bottom-left zigzagging up to 100 at the top. The squares represent planes of consciousness.',
        details: [
          'Bottom levels correspond to basic desires and physical existence.',
          'Upper levels represent contemplative devotion and spiritual purity.',
          'Square 100 represents Moksha—liberation from the cycle of rebirth.',
        ],
        tip: 'Every roll is an unfolding of karma—adapt your mindset to both ascents and descents.',
      },
      {
        step: 2,
        title: '2. Ladders of Virtue (Daivi Sampat)',
        subtitle: 'Righteous conduct elevating the human spirit',
        icon: Swords,
        content:
          'Landing on a Ladder immediately propels your seeker upward to its summit. Each ladder represents a divine virtue:',
        details: [
          '12 Bhakti (Devotion) -> 31',
          '28 Vidya (True Knowledge) -> 84 (Massive leap!)',
          '36 Dana (Charity) -> 44',
          '51 Daya (Compassion) -> 67',
          '71 Tapas (Austerity) -> 91',
          '80 Moksha Ascent -> 100',
        ],
        tip: 'Square 28 (Vidya) is one of the most powerful virtues, skipping over half the board!',
      },
      {
        step: 3,
        title: '3. Snakes of Vice (Asuri Sampat)',
        subtitle: 'Karmic pitfalls dragging the seeker down',
        icon: Shield,
        content:
          'Landing on the head of a Snake swallows your seeker and drops you down to its tail. Each snake represents a dangerous vice:',
        details: [
          '47 Moha (Delusion) -> 26',
          '56 Lobha (Greed) -> 53',
          '62 Mada (Vanity / Pride) -> 19',
          '87 Krodha (Anger) -> 24',
          '95 Ahankara (Egotism) -> 75',
          '98 Maya (Cosmic Illusion) -> 78',
        ],
        tip: 'Near square 100, beware Ahankara (95) and Maya (98)—pride before liberation brings the steepest fall.',
      },
      {
        step: 4,
        title: '4. Reaching Moksha (Square 100)',
        subtitle: 'Attaining spiritual liberation and victory',
        icon: Trophy,
        content:
          'To attain Moksha, your seeker must reach square 100. If your roll overshoots 100, the piece bounces backwards by the surplus steps.',
        details: [
          'First player to reach square 100 wins the match!',
          'Earn 150 mastery XP upon reaching liberation.',
        ],
        tip: 'Patience and humility are the true virtues in the final stretch towards square 100.',
      },
    ],
    slidesHi: [
      {
        step: 1,
        title: '१. १००-वर्गों का ब्रह्मांडीय पट',
        subtitle: 'चेतना के विभिन्न स्तरों में आत्मा की यात्रा',
        icon: Sparkles,
        content:
          'मोक्ष पटम १०×१० के १००-वर्गों के पट पर खेला जाता है। यह नीचे बाईं ओर १ से शुरू होकर ऊपर १०० पर समाप्त होता है। प्रत्येक वर्ग चेतना के एक स्तर को दर्शाता है।',
        details: [
          'निचले स्तर सांसारिक प्रवृत्तियों और भौतिक चेतना को दर्शाते हैं।',
          'उच्च स्तर भक्ति, ज्ञान और आध्यात्मिक पवित्रता के प्रतीक हैं।',
          '१००वां वर्ग "मोक्ष" है—पुनर्जन्म के चक्र से मुक्ति।',
        ],
        tip: 'प्रत्येक पासा कर्म का प्रकटीकरण है—उत्थान और पतन दोनों में समभाव रखें।',
      },
      {
        step: 2,
        title: '२. सद्गुणों की सीढ़ियाँ (दैवी सम्पद)',
        subtitle: 'सत्कर्म जो आत्मा को ऊपर उठाते हैं',
        icon: Swords,
        content:
          'सीढ़ी के तल पर उतरने से साधक तुरंत उसके शिखर पर पहुँच जाता है। प्रत्येक सीढ़ी एक दैवी गुण है:',
        details: [
          '१२ भक्ति -> ३१',
          '२८ विद्या -> ८४ (विशाल छलांग!)',
          '३६ दान -> ४४',
          '५१ दया -> ६७',
          '७१ तपस् -> ९१',
          '८० मोक्ष आरोहण -> १००',
        ],
        tip: '२८वां वर्ग (विद्या) आधा बोर्ड पार करा देने वाली अत्यंत शक्तिशाली सीढ़ी है।',
      },
      {
        step: 3,
        title: '३. दुर्गुणों के सर्प (आसुरी सम्पद)',
        subtitle: 'कर्म के गड्ढे जो साधक को नीचे गिराते हैं',
        icon: Shield,
        content:
          'सर्प के मुख पर उतरने से साधक उसकी पूंछ तक नीचे गिर जाता है। प्रत्येक सर्प एक विनाशकारी दुर्गुण है:',
        details: [
          '४७ मोह -> २६',
          '५६ लोभ -> ५३',
          '६२ मद -> १९',
          '८७ क्रोध -> २४',
          '९५ अहङ्कार -> ७५',
          '९८ माया -> ७८',
        ],
        tip: '१००वें वर्ग के पास अहङ्कार (९५) और माया (९८) से सावधान रहें—मुक्ति से पूर्व का अहंकार सबसे गहरा पतन लाता है।',
      },
      {
        step: 4,
        title: '४. मोक्ष प्राप्ति (वर्ग १००)',
        subtitle: 'आध्यात्मिक मुक्ति एवं विजय',
        icon: Trophy,
        content:
          'मोक्ष प्राप्त करने के लिए आपको वर्ग १०० पर पहुँचना होगा। यदि आपका पासा १०० से अधिक आता है, तो गोटी बचे हुए कदमों से पीछे उछलती है।',
        details: [
          'वर्ग १०० पर पहले पहुँचने वाला साधक विजयी होता है!',
          'विजयी होने पर १५० अनुभव अंक (XP) प्राप्त होते हैं।',
        ],
        tip: '१००वें वर्ग की ओर अंतिम कदमों में धैर्य और विनम्रता ही सच्ची पूंजी है।',
      },
    ],
  },
};

const TutorialModal = ({ isOpen, onClose }) => {
  const [selectedGame, setSelectedGame] = useState('chaturanga');
  const [currentSlide, setCurrentSlide] = useState(0);
  const { isHindi } = useLanguage();

  if (!isOpen) return null;

  const gameData = TUTORIAL_DATA[selectedGame] || TUTORIAL_DATA.chaturanga;
  const slides = isHindi ? gameData.slidesHi : gameData.slidesEn;
  const slide = slides[currentSlide] || slides[0];
  const Icon = slide.icon;

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200 text-left"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl bg-gradient-to-b from-[#091e36] to-[#071829] border border-[#F5B942]/40 shadow-2xl p-6 sm:p-8 space-y-5 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <BookMarked className="w-6 h-6 text-[#F5B942]" />
            <h3 className="text-xl font-bold text-white font-serif">
              {isHindi ? 'पारंपरिक खेल मास्टरक्लास' : 'Traditional Games Masterclass'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Game Switcher Tabs */}
        <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
          {[
            { id: 'chaturanga', label: 'Chaturanga', labelHi: 'चतुरंग' },
            { id: 'pachisi', label: 'Pachisi', labelHi: 'पचीसी' },
            { id: 'moksha-patam', label: 'Moksha Patam', labelHi: 'मोक्ष पटम' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setSelectedGame(tab.id);
                setCurrentSlide(0);
              }}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedGame === tab.id
                  ? 'bg-[#F5B942] text-black shadow'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {isHindi ? tab.labelHi : tab.label}
            </button>
          ))}
        </div>

        {/* Progress Dots */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#F5B942]">
            {isHindi ? `चरण ${slide.step} / ${slides.length}` : `Step ${slide.step} of ${slides.length}`}
          </span>
          <div className="flex items-center gap-1.5">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  currentSlide === idx ? 'w-6 bg-[#F5B942]' : 'w-2 bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Slide Content Card */}
        <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-[#F5B942] shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white font-serif">{slide.title}</h4>
              <p className="text-xs text-[#F5B942]">{slide.subtitle}</p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{slide.content}</p>

          <div className="space-y-1.5 pt-1">
            {slide.details.map((detail, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                <span className="text-[#F5B942] font-bold mt-0.5">•</span>
                <span>{detail}</span>
              </div>
            ))}
          </div>

          {slide.tip && (
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-300">
              <strong>{isHindi ? 'सुझाव: ' : 'Tactical Tip: '}</strong>
              {slide.tip}
            </div>
          )}
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="flex items-center gap-1 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 disabled:opacity-40 text-xs font-semibold cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{isHindi ? 'पिछला' : 'Previous'}</span>
          </button>

          {currentSlide < slides.length - 1 ? (
            <button
              type="button"
              onClick={nextSlide}
              className="flex items-center gap-1 px-5 py-2 rounded-xl bg-[#F5B942] hover:bg-amber-400 text-black text-xs font-bold shadow-md cursor-pointer"
            >
              <span>{isHindi ? 'अगला' : 'Next'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 rounded-xl bg-[#F5B942] hover:bg-amber-400 text-black text-xs font-bold shadow-md cursor-pointer"
            >
              <span>{isHindi ? 'खेल आरंभ करें' : 'Start Playing'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TutorialModal;
