import React from 'react';
import { Lightbulb, Sparkles, Check } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const InterestingFactsSection = ({ facts = [], periodTitle = 'This Historical Era' }) => {
  const { isHindi } = useLanguage();

  const defaultFacts = isHindi
    ? [
        {
          title: 'विश्व में प्रथम आंतरिक शौचालय प्रणाली',
          fact: 'हड़प्पा के घरों में निजी ईंट-निर्मित शौचालय होते थे, जिनका अपशिष्ट मिट्टी की नलियों से होकर ढकी हुई नगर नालियों में जाता था।',
        },
        {
          title: 'मानव इतिहास का प्राचीनतम जुता हुआ खेत',
          fact: 'राजस्थान के कालीबंगन में 2800 ईसा पूर्व के आड़ी-तिरछी हल रेखाओं वाले जुते हुए खेत का विश्व में सबसे प्राचीन प्रत्यक्ष साक्ष्य मिला है।',
        },
        {
          title: 'कपास की खेती एवं वस्त्र निर्माण में विश्व-अग्रणी',
          fact: 'हड़प्पावासी कपास की खेती और सूती वस्त्र बुनने वाले विश्व के प्रथम लोग थे। प्राचीन यूनानी कपास को "सिंडोन" कहते थे, जो सिंध से व्युत्पन्न है।',
        },
        {
          title: 'बिना राजमहलों वाला शांतिप्रिय नगरीय समाज',
          fact: '1,500 से अधिक उत्खनित स्थलों में पुरातत्वविदों को कोई शाही महल, सैन्य विजय स्मारक या स्थायी सेना का कोई साक्ष्य नहीं मिला।',
        },
        {
          title: 'सिंधु लिपि का अनसुलझा रहस्य',
          fact: 'सिंधु लिपि में लगभग 400–600 चित्रात्मक संकेत हैं, जो आमतौर पर दाएं से बाएं लिखे जाते थे। यह आज भी विश्व की सबसे रहस्यमयी अनपढ़ी लिपियों में से एक है।',
        },
        {
          title: 'विश्व का प्रथम वैज्ञानिक ज्वारीय गोदीवाड़ा (डॉकयार्ड)',
          fact: 'लोथल का 214 मीटर लंबा गोदीवाड़ा खंभात की खाड़ी से उच्च ज्वार के समय जहाजों को गोदी में लाने के लिए आधुनिक जल-कपाट तकनीक का उपयोग करता था।',
        },
        {
          title: 'नागरिकों का उत्कृष्ट दंत स्वास्थ्य',
          fact: 'हड़प्पा के कंकालों के जैव-पुरातात्विक परीक्षण से पता चला कि दांतों में कैविटी (सड़न) नगण्य थी, जो पौष्टिक आहार और शुद्ध कुएं के पानी का प्रमाण है।',
        },
        {
          title: 'सार्वभौमिक 1:2:4 ईंट अनुपात',
          fact: '12 लाख वर्ग किलोमीटर में बनी प्रत्येक पक्की ईंट 1:2:4 के आयामी अनुपात का कड़ाई से पालन करती थी, जिसने दूर-दराज के क्षेत्रों में मानकीकृत निर्माण को जन्म दिया।',
        },
      ]
    : [
        {
          title: 'Pioneered World’s First Indoor Toilets',
          fact: 'Indus residences contained private indoor brick toilets that channeled waste down clay pipes into municipal covered street sewers, millennia before Roman plumbing.',
        },
        {
          title: 'Oldest Ploughed Field in Human History',
          fact: 'Kalibangan in Rajasthan revealed criss-cross ploughed furrows dating back to 2800 BCE—the earliest direct physical evidence of ploughed agriculture on Earth.',
        },
        {
          title: 'First Civilization to Cultivate and Weave Cotton',
          fact: 'They were the world’s pioneers of cotton textiles. Ancient Greeks subsequently referred to cotton cloth as "Sindon", directly derived from Sindh.',
        },
        {
          title: 'A Pacifist Urban Society Without Palaces',
          fact: 'Across 1,500+ excavated sites, archaeologists have found zero royal palaces, zero monuments celebrating military conquest, and no evidence of standing armies.',
        },
        {
          title: 'The Great Mystery of the Indus Script',
          fact: 'The Indus script consists of 400–600 distinct pictographic signs, typically written right-to-left. It remains one of the greatest undeciphered scripts in linguistics.',
        },
        {
          title: 'World’s Earliest Engineered Tidal Dockyard',
          fact: 'Lothal’s 214-meter dockyard utilized scientific waterlocks and sluice gates to dock ocean-going vessels at high tide from the Gulf of Khambhat.',
        },
        {
          title: 'Exceptional Dental Health of Its Citizens',
          fact: 'Forensic bio-archaeology on Harappan skeletons revealed astonishingly low dental caries (cavities), reflecting wholesome diets, pure well water, and natural dental care.',
        },
        {
          title: 'Universal 1:2:4 Brick Proportions',
          fact: 'Every burnt brick manufactured over 1.25 million square kilometers maintained an identical 1:2:4 proportion, ensuring modular construction standards across thousands of miles.',
        },
      ];

  const rawList = facts.length > 0 ? facts : defaultFacts;
  const factsList = rawList.map((item, idx) => {
    if (typeof item === 'string') {
      return {
        title: item.length > 50 ? `${item.slice(0, 47)}...` : item,
        fact: item,
      };
    }
    return {
      title: item.title || (isHindi ? `ऐतिहासिक तथ्य #${idx + 1}` : `Historical Milestone #${idx + 1}`),
      fact: item.fact || item.desc || item.description || '',
    };
  });

  return (
    <section id="facts" className="scroll-mt-32 space-y-8 text-left">
      {/* Section Header */}
      <div className="border-b border-white/10 pb-4">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#F5B942] font-mono font-bold mb-1">
          <Lightbulb className="w-3.5 h-3.5" />
          <span>{isHindi ? 'रोचक पुरातात्विक खोजें' : 'Fascinating Discoveries'}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white tracking-tight">
          {isHindi ? `${factsList.length} रोचक ऐतिहासिक तथ्य` : `${factsList.length} Intriguing Historical Facts`}
        </h2>
        <p className="text-sm sm:text-base text-gray-400 mt-1 max-w-3xl">
          {isHindi
            ? `${periodTitle} के दैनिक जीवन, इंजीनियरिंग और ऐतिहासिक पड़ावों के उल्लेखनीय पहलू।`
            : `Remarkable facets of daily life, engineering, and monumental milestones from ${periodTitle}.`}
        </p>
      </div>

      {/* Facts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {factsList.map((item, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-[#071526] border border-white/10 hover:border-[#F5B942]/40 transition-all hover:-translate-y-1 group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono font-bold text-[#F5B942] px-2 py-0.5 rounded-full bg-[#F5B942]/10 border border-[#F5B942]/20">
                  {isHindi ? `तथ्य #${(idx + 1).toString().padStart(2, '0')}` : `Fact #${(idx + 1).toString().padStart(2, '0')}`}
                </span>
                <Sparkles className="w-3.5 h-3.5 text-[#F5B942] opacity-60 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-sm sm:text-base font-serif font-bold text-white group-hover:text-[#F5B942] transition-colors leading-snug mb-2">
                {item.title}
              </h3>
              <p className="text-xs text-gray-400 font-sans leading-relaxed">
                {item.fact || item.desc || item.description}
              </p>
            </div>
            <div className="pt-3 mt-3 border-t border-white/5 flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono">
              <Check className="w-3 h-3" />
              <span>{isHindi ? 'पुरातात्विक रूप से प्रमाणित' : 'Archaeologically Verified'}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InterestingFactsSection;
