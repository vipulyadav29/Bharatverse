import React from 'react';
import { Wheat, Shirt, Anchor, Flame, Users, BookOpen, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const SocietyCultureSection = ({ societyCulture, periodTitle = 'This Historical Period' }) => {
  const { isHindi } = useLanguage();

  const title = societyCulture?.title || (isHindi ? 'समाज, संस्कृति, धार्मिक विश्वास एवं दैनिक जीवन' : 'Society, Culture, Beliefs & Everyday Life');
  const subtitle =
    societyCulture?.subtitle ||
    (isHindi
      ? `${periodTitle} की सामाजिक संरचना, कृषि अर्थव्यवस्था, घरेलू जीवन, दार्शनिक चिंतन और बौद्धिक परंपराएं।`
      : `Social stratification, agrarian economy, domestic life, religious evolution, and intellectual pursuits of the ${periodTitle}.`);

  const defaultCategories = isHindi
    ? [
        {
          title: 'कृषि, अर्थव्यवस्था एवं आजीविका',
          points: [
            'प्रमुख खाद्यान्न फसलों की खेती, संगठित सिंचाई नहरें और मौसमी फसल चक्र।',
            'ग्रामीण कृषि और नगरीय परिवहन को संबल प्रदान करता पशुपालन।',
            'मानकीकृत माप-तौल पर आधारित क्षेत्रीय हाट और व्यापारिक मेले।',
          ],
        },
        {
          title: 'भौतिक संस्कृति, वेशभूषा एवं आभूषण',
          points: [
            'देशी प्राकृतिक रेशों, कपास और ऊन से निर्मित वस्त्र एवं वानस्पतिक रंग।',
            'बहुमूल्य धातुओं, पकी मिट्टी के मनकों और तराशे पत्थरों से बने आभूषण।',
            'घरेलू उपयोग के मृद्भांड, कांस्य-पात्र और लौह उपकरण।',
          ],
        },
        {
          title: 'वाणिज्य एवं क्षेत्रीय व्यापार नेटवर्क',
          points: [
            'नदी घाटियों को खनिज-समृद्ध पठारों से जोड़ने वाले स्थलीय व्यापार मार्ग।',
            'व्यापारिक श्रेणियां (गिल्ड) और अंतर्देशीय विनिमय को सुगम बनाते कारवां।',
            'बाजार विनियमन और मानकीकृत बाट प्रणाली।',
          ],
        },
        {
          title: 'आध्यात्मिक दर्शन, अनुष्ठान एवं परंपराएं',
          points: [
            'दार्शनिक संवाद, मौसमी उत्सव और सांस्कृतिक अनुष्ठान।',
            'प्राकृतिक शक्तियों, देव-परंपराओं और पवित्र तीर्थों की वंदना।',
            'पूर्वज स्मृति परंपराएं और स्मारक अवशेष।',
          ],
        },
      ]
    : [
        {
          title: 'Agriculture, Economy & Sustenance',
          points: [
            'Staple grain cultivation, organized irrigation canals, and seasonal crop cycles.',
            'Domestic animal husbandry supporting rural farming and urban transport networks.',
            'Regional market fairs and barter commerce using standardized measures.',
          ],
        },
        {
          title: 'Material Culture, Adornment & Attire',
          points: [
            'Textile weaving utilizing indigenous fibers, cotton, and wool with plant dyes.',
            'Personal ornamentation incorporating precious metals, terra-cotta beads, and polished stone.',
            'Household utilitarian ceramics, culinary vessels, and iron/bronze tools.',
          ],
        },
        {
          title: 'Commerce & Regional Trade Networks',
          points: [
            'Overland trade routes connecting river basins with mineral-rich mountain plateaus.',
            'Merchant guilds and caravan routes facilitating domestic and trans-regional exchange.',
            'Market regulation and standardized weight denominations.',
          ],
        },
        {
          title: 'Spiritual Beliefs, Rituals & Philosophy',
          points: [
            'Sacred philosophical inquiries, seasonal festivals, and ritual ceremonies.',
            'Veneration of cosmic elements, deities, and sacred natural landscapes.',
            'Mortuary customs, ancestral commemorative traditions, and memorial monuments.',
          ],
        },
      ];

  const rawList = (societyCulture?.categories && societyCulture.categories.length > 0)
    ? societyCulture.categories
    : (societyCulture?.domains && societyCulture.domains.length > 0)
    ? societyCulture.domains.map((d) => ({
        title: d.title || d.category || (isHindi ? 'सांस्कृतिक क्षेत्र' : 'Cultural Domain'),
        points: d.practices || (d.description ? [d.description] : []),
      }))
    : defaultCategories;

  const categories = rawList;

  const getIcon = (idx) => {
    switch (idx % 4) {
      case 0:
        return Wheat;
      case 1:
        return Shirt;
      case 2:
        return Anchor;
      default:
        return Flame;
    }
  };

  return (
    <section id="society" className="scroll-mt-32 space-y-8 text-left">
      {/* Section Header */}
      <div className="border-b border-white/10 pb-4">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#F5B942] font-mono font-bold mb-1">
          <Users className="w-3.5 h-3.5" />
          <span>{isHindi ? 'सामाजिक एवं सांस्कृतिक गतिशीलता' : 'Socio-Cultural Dynamics'}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white tracking-tight">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-gray-400 mt-1 max-w-3xl">
          {subtitle}
        </p>
      </div>

      {/* 4 Sociological Domain Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((cat, idx) => {
          const Icon = getIcon(idx);
          const iconColor =
            idx === 0
              ? 'text-amber-400'
              : idx === 1
              ? 'text-rose-400'
              : idx === 2
              ? 'text-cyan-400'
              : 'text-orange-400';

          return (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#071526] border border-white/10 hover:border-[#F5B942]/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center ${iconColor}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-white">
                    {cat.title}
                  </h3>
                </div>
                <div className="space-y-2.5">
                  {cat.points?.map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#F5B942] mt-2 shrink-0" />
                      <span className="leading-relaxed">{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default SocietyCultureSection;
