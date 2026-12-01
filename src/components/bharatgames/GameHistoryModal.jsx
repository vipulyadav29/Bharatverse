import React from 'react';
import { X, Crown, MapPin, Clock, Landmark, Shield, Swords, Sparkles, BookOpen } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const GAME_HISTORIES = {
  chaturanga: {
    titleEn: 'The Origin & Legacy of Chaturanga',
    titleHi: 'चतुरंग की उत्पत्ति एवं ऐतिहासिक विरासत',
    originEn: 'India (Gupta Empire)',
    originHi: 'प्राचीन भारत (गुप्त साम्राज्य)',
    periodEn: '6th Century CE',
    periodHi: '६ठी शताब्दी ईस्वी',
    categoryEn: 'Military Strategy & Warfare',
    categoryHi: 'सैन्य रणनीति एवं व्यूहरचना',
    sections: [
      {
        headingEn: '1. The Quadripartite Army (चतुरङ्ग)',
        headingHi: '१. चतुरंग सेना के चार अंग',
        contentEn:
          'Chaturanga translates directly from Sanskrit as "having four limbs", referencing the classical Vedic military divisions described in Kautilya\'s Arthashastra and the Mahabharata: Infantry (Padati), Cavalry (Ashva), War Elephants (Gaja), and Chariotry (Ratha), commanded by the Sovereign Raja and his Counselor Mantri.',
        contentHi:
          'संस्कृत शब्द चतुरंग का शाब्दिक अर्थ "चार अंग" है, जो महाभारत एवं कौटिल्य के अर्थशास्त्र में वर्णित शास्त्रीय वैदिक चतुरंगिणी सेना के चार स्तंभों को दर्शाता है: पदाति (पैदल), अश्व (घुड़सवार), गज (हाथी) और रथ (चैरियट), जिनका संचालन राजा एवं मन्त्री करते हैं।',
      },
      {
        headingEn: '2. Ancient Movement Philosophy',
        headingHi: '२. प्राचीन गति नियम',
        contentEn:
          'In historical Chaturanga, the Gaja (Elephant) jumped exactly 2 squares diagonally over intervening pieces, the Mantri moved 1 square diagonally, and the Padati marched 1 square forward without initial double-step or en-passant, promoting to a Mantri on the 8th rank. Capturing the enemy Raja or baring their army (Kakakashtha) secured victory.',
        contentHi:
          'प्राचीन चतुरंग में, गज ठीक २ घर तिरछा फांदता था, मन्त्री ठीक १ घर तिरछा चलता था, और पदाति बिना डबल-स्टेप के १ कदम आगे बढ़ता था। शत्रु के राजा को बंदी बनाना अथवा उसकी समस्त सेना को समाप्त करना (काककाष्ठ) विजय दिलाता था।',
      },
      {
        headingEn: '3. Transmission to Persia & Europe',
        headingHi: '३. वैश्विक शतरंज की यात्रा',
        contentEn:
          'In the 6th–7th centuries CE, Indian scholars presented Chaturanga to the Sassanid Persian court, where it was renamed Shatranj. Through Moorish Spain and the Byzantine Empire, it swept across Europe, where the counselor evolved into the modern Queen during the Renaissance.',
        contentHi:
          'छठी-सातवीं शताब्दी में चतुरंग फ़ारस पहुँचा जहाँ इसे "शतरंज" नाम मिला। फिर स्पेन और यूरोप पहुँचकर यह आधुनिक शतरंज में रूपांतरित हुआ, जहाँ मन्त्री आधुनिक वज़ीर/रानी (Queen) बन गया।',
      },
    ],
  },
  pachisi: {
    titleEn: 'The History & Soul of Pachisi',
    titleHi: 'पचीसी का गौरवशाली इतिहास एवं आत्मा',
    originEn: 'Ancient India (Ajanta Era)',
    originHi: 'प्राचीन भारत (अजंता कालखंड)',
    periodEn: 'Millennia Antiquity to Mughal Court',
    periodHi: 'प्राचीन काल से मुग़ल दरबार तक',
    categoryEn: 'Race & Tactical Maneuvering',
    categoryHi: 'दौड़ एवं रणनीतिक परिक्रमा',
    sections: [
      {
        headingEn: '1. The National Game of India',
        headingHi: '१. भारत का राष्ट्रीय पारंपरिक खेल',
        contentEn:
          'Pachisi is an ancient cross-shaped race board game celebrated as India’s national pastime. The name derives from "pachis" (twenty-five), the maximum roll achievable with traditional cowrie shells. Depictions appear in the 6th-century Ajanta cave murals.',
        contentHi:
          'पचीसी दो हज़ार वर्ष से भी पुराना क्रूस-आकार दौड़ खेल है। इसका नाम हिंदी शब्द "पचीस" से आया है, जो छह कौड़ियों के पासे से फेंका जाने वाला उच्चतम अंक होता है। इसके प्राचीन चित्र अजंता की गुफाओं में भी मिलते हैं।',
      },
      {
        headingEn: '2. Emperor Akbar’s Human Pachisi',
        headingHi: '२. सम्राट अकबर के शाही प्रांगण',
        contentEn:
          'In the 16th century, Mughal Emperor Akbar the Great constructed monumental red-and-white marble Pachisi courtyards at Agra and Fatehpur Sikri, moving live court maidens as living pawns across the floor from a central stone throne.',
        contentHi:
          'सोलहवीं शताब्दी में मुग़ल सम्राट अकबर आगरा और फ़तेहपुर सीकरी के विशाल संगमरमरी प्रांगणों में जीवंत पचीसी खेलते थे, जहाँ रेशमी वस्त्रों में सजी दासियाँ जीवित मोहरों के रूप में केंद्रीय मंच से दिए गए आदेशों पर आगे बढ़ती थीं।',
      },
      {
        headingEn: '3. Sanctuary & The Char Koni',
        headingHi: '३. सुरक्षित दुर्ग एवं चार कोणी',
        contentEn:
          'Pawns journey around a 68-square outer track, seeking sanctuary on castle squares marked with an "X". After completing the full perimeter, they ascend their colored home lane into the center Char Koni.',
        contentHi:
          'गोटियाँ ६८ वर्गों की बाहरी परिक्रमा करती हैं और "X" अंकित दुर्ग वर्गों पर विश्राम पाती हैं। पूरी परिक्रमा के बाद वे अपने रंगीन गृह पथ से केंद्र चार कोणी पहुँचती हैं।',
      },
    ],
  },
  'moksha-patam': {
    titleEn: 'Moksha Patam: The Vedic Ancestor of Snakes & Ladders',
    titleHi: 'मोक्ष पटम: सांप-सीढ़ी का मूल वैदिक पूर्वज',
    originEn: 'India (Attributed to Saint Dnyaneshwar)',
    originHi: 'प्राचीन भारत (संत ज्ञानेश्वर द्वारा रचित)',
    periodEn: '13th Century CE (Vedic Origins)',
    periodHi: '१३वीं शताब्दी ईस्वी (वैदिक जड़ें)',
    categoryEn: 'Philosophical & Moral Odyssey',
    categoryHi: 'दार्शनिक एवं नैतिक कर्म यात्रा',
    sections: [
      {
        headingEn: '1. The Spiritual Journey of Karma',
        headingHi: '१. कर्म एवं चेतना की आध्यात्मिक यात्रा',
        contentEn:
          'Moksha Patam (also known as Gyan Chauper - "The Game of Wisdom") maps the human soul’s progression through Samsara across 100 planes of consciousness. Unlike commercial western adaptations, every square embodies a spiritual concept.',
        contentHi:
          'मोक्ष पटम (ज्ञान चौपड़) १०० वर्गों में मानव आत्मा की चेतना के विभिन्न स्तरों को दर्शाता है। यह मात्र संयोग का खेल नहीं, बल्कि कर्म और पुनर्जन्म के सिद्धांतों का जीवंत दर्शन है।',
      },
      {
        headingEn: '2. Ladders of Virtue (Daivi Sampat)',
        headingHi: '२. सद्गुणों की सीढ़ियाँ (दैवी सम्पद)',
        contentEn:
          'Ladders symbolize virtues that elevate karma: square 12 represents Bhakti (Devotion), 28 represents Vidya (True Knowledge), 36 represents Dana (Charity), 51 represents Daya (Compassion), and 71 represents Tapas (Austerity).',
        contentHi:
          'सीढ़ियाँ उन सद्गुणों की प्रतीक हैं जो मनुष्य को ऊपर उठाती हैं: १२ भक्ति (->३१), २८ विद्या (->८४), ३६ दान (->४४), ५१ दया (->६७), और ७१ तपस् (->९१)।',
      },
      {
        headingEn: '3. Snakes of Vice & Square 100 Moksha',
        headingHi: '३. दुर्गुणों के सर्प एवं १००वां वर्ग मोक्ष',
        contentEn:
          'Snakes embody vices that pull the seeker downward: Moha (Attachment at 47), Lobha (Greed at 56), Mada (Pride at 62), Krodha (Anger at 87), Ahankara (Ego at 95), and Maya (Illusion at 98). Reaching square 100 achieves Moksha—liberation from rebirth.',
        contentHi:
          'सर्प दुर्गुणों के प्रतीक हैं जो साधक को नीचे गिराते हैं: मोह (४७), लोभ (५६), मद (६२), क्रोध (८७), अहङ्कार (९५), और माया (९८)। १००वें वर्ग पर पहुँचना मोक्ष अर्थात जन्म-मृत्यु के चक्र से मुक्ति की विजय है।',
      },
    ],
  },
  chaupar: {
    titleEn: 'Chaupar: The Royal Cross Game of the Epics',
    titleHi: 'चौपड़: महाकाव्यों का शाही पासा खेल',
    originEn: 'Vedic India',
    originHi: 'वैदिक भारत',
    periodEn: 'c. 1000 BCE (Mahabharata Period)',
    periodHi: 'लगभग १००० ईसा पूर्व (महाभारत काल)',
    categoryEn: 'Royal Court Race & Tactics',
    categoryHi: 'राजदरबार का पासा खेल',
    sections: [
      {
        headingEn: '1. The Epic Match of the Mahabharata',
        headingHi: '१. महाभारत का ऐतिहासिक पासा मुकाबला',
        contentEn:
          'Chaupar was the grand royal game whose historic contest in the court of Hastinapura changed the destiny of the Kurus. Played on a cross-shaped cloth with three 4-sided long dice called pasas, it demanded sharp negotiation and risk management.',
        contentHi:
          'चौपड़ हस्तिनापुर के राजदरबार का वह प्रसिद्ध खेल था जिसने महाभारत के इतिहास को मोड़ दिया। यह तीन चार-पहलू लंबे पासों (पासा) के साथ खेला जाता था।',
      },
      {
        headingEn: '2. Active Archaeological Curation',
        headingHi: '२. सक्रिय पुरातात्विक अनुसंधान',
        contentEn:
          'Chaupar features pawn-pairing mechanics, forming united super-pawns that cannot be captured easily. Full playable engine coming soon in BharatVerse Version 2.0!',
        contentHi:
          'चौपड़ में गोटियों की जोड़ियाँ बनाकर अभेद्य मोहरे बनाए जाते हैं। भारतवर्स संस्करण २.० में यह खेल पूर्णतः खेलने योग्य उपलब्ध होगा!',
      },
    ],
  },
  alquerque: {
    titleEn: 'Alquerque: The 1400 BCE Tactical Origin of Checkers',
    titleHi: 'अलकर्क: चेकर्स का १४०० ईसा पूर्व का मूल पूर्वज',
    originEn: 'Ancient Near East & Trade Corridors to India',
    originHi: 'प्राचीन निकट पूर्व एवं भारतीय व्यापार मार्ग',
    periodEn: 'c. 1400 BCE (Temple of Kurna)',
    periodHi: '१४०० ईसा पूर्व (कुर्ना मंदिर उत्खनन)',
    categoryEn: 'Geometric Strategy & Jumping Captures',
    categoryHi: 'ज्यामितीय रणनीति एवं छलांग कटाई',
    sections: [
      {
        headingEn: '1. Ancient Temple Roof Engravings',
        headingHi: '१. प्राचीन मंदिर छतों पर उत्कीर्ण पट्ट',
        contentEn:
          'Alquerque boards carved into temple slabs date back to 1400 BCE. Played on a 5×5 intersection grid with 12 pieces per player, it is the direct ancestor of modern Draughts and Checkers.',
        contentHi:
          'अलकर्क का पट्ट १४०० ईसा पूर्व के प्राचीन मंदिरों की छतों पर खुदा मिला है। ५×५ के ज्यामितीय ग्रिड पर १२-१२ मोहरों के साथ यह आधुनिक चेकर्स का प्रत्यक्ष जनक है।',
      },
    ],
  },
  pallanguzhi: {
    titleEn: 'Pallanguzhi: The Ancient 14-Pit Mancala of South India',
    titleHi: 'पल्लांगुझि: दक्षिण भारत का १४-गर्त मनकला खेल',
    originEn: 'Tamil Nadu & Kerala (South India)',
    originHi: 'तमिलनाडु एवं केरल (दक्षिण भारत)',
    periodEn: 'Sangam Era (c. 3rd Century BCE)',
    periodHi: 'संगम काल (तीसरी शताब्दी ईसा पूर्व)',
    categoryEn: 'Sowing Arithmetic & Mancala Mastery',
    categoryHi: 'बीज वितरण एवं मानसिक अंकगणित',
    sections: [
      {
        headingEn: '1. Mental Math & Agrarian Tradition',
        headingHi: '१. मानसिक गणित एवं कृषि संस्कृति',
        contentEn:
          'Pallanguzhi ("fourteen pits") uses cowrie shells or tamarind seeds sowed counter-clockwise across two rows of seven pits. It trained children and matriarchs in lightning mental arithmetic and resource stewardship.',
        contentHi:
          'पल्लांगुझि दो पंक्तियों में सात-सात (कुल १४) गर्तों में इमली के बीजों को दक्षिणावर्त बांटने का खेल है। इसने सदियों से ग्रामीण भारत में मानसिक अंकगणित और दूरदर्शिता को विकसित किया।',
      },
    ],
  },
};

const GameHistoryModal = ({ isOpen, onClose, gameSlug = 'chaturanga' }) => {
  const { isHindi } = useLanguage();
  if (!isOpen) return null;

  const slug = gameSlug.toLowerCase();
  const data = GAME_HISTORIES[slug] || GAME_HISTORIES.chaturanga;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200 text-left"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-gradient-to-b from-[#091e36] to-[#071829] border border-[#F5B942]/40 shadow-2xl p-6 sm:p-8 space-y-5 max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <Crown className="w-6 h-6 text-[#F5B942]" />
            <h3 className="text-xl font-bold text-white font-serif">
              {isHindi ? data.titleHi : data.titleEn}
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

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1 text-xs sm:text-sm text-gray-300 scrollbar-thin">
          {/* Key Facts Pill Ribbon */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 text-xs">
              <MapPin className="w-3.5 h-3.5 text-[#F5B942]" />
              {isHindi ? `उद्गम: ${data.originHi}` : `Origin: ${data.originEn}`}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 text-xs">
              <Clock className="w-3.5 h-3.5 text-[#F5B942]" />
              {isHindi ? `कालखंड: ${data.periodHi}` : `Period: ${data.periodEn}`}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 text-xs">
              <Shield className="w-3.5 h-3.5 text-[#F5B942]" />
              {isHindi ? `श्रेणी: ${data.categoryHi}` : `Category: ${data.categoryEn}`}
            </span>
          </div>

          {data.sections.map((sec, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <h4 className="font-bold text-[#F5B942] flex items-center gap-2 text-sm">
                <Landmark className="w-4 h-4" />
                {isHindi ? sec.headingHi : sec.headingEn}
              </h4>
              <p className="leading-relaxed text-gray-300 text-xs sm:text-sm">
                {isHindi ? sec.contentHi : sec.contentEn}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-white/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#F5B942] text-black font-bold text-xs cursor-pointer hover:bg-amber-400"
          >
            {isHindi ? 'विवरण बंद करें' : 'Close Dossier'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameHistoryModal;
