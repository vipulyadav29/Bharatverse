import React from 'react';
import { Sparkles, CheckCircle2, ShieldCheck, Landmark } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const OverviewSection = ({ overview, periodTitle = 'This Historical Period', onOpenImage }) => {
  const { isHindi } = useLanguage();

  const intro =
    overview?.introduction ||
    overview?.summary ||
    (isHindi
      ? `${periodTitle} के युगांतरकारी विकास, सभ्यतागत उपलब्धियों और अमूल्य ऐतिहासिक विरासत का एक समग्र पुरातात्विक विश्लेषण।`
      : `A comprehensive archaeological and historical analysis of the foundational developments, civilizational breakthroughs, and enduring legacy of the ${periodTitle}.`);

  const discoveries =
    overview?.archaeologicalDiscoveries ||
    overview?.discoveries ||
    (isHindi
      ? 'गहन पुरातात्विक सर्वेक्षणों, स्तरित उत्खननों, प्राचीन अभिलेखों और भौतिक संस्कृति के वैज्ञानिक विश्लेषण द्वारा प्रमाणित।'
      : 'Documented through rigorous archaeological surveys, stratigraphic excavations, deciphered epigraphy, and material culture analyses.');

  const defaultCharacteristics = isHindi
    ? [
        'प्रमुख क्षेत्रीय और सांस्कृतिक एकीकरण जिसने विशिष्ट सभ्यतागत पहचान का निर्माण किया।',
        'शिल्प संघों (गिल्ड) और व्यापारिक नेटवर्कों द्वारा समर्थित समृद्ध कृषि एवं नगरीय अर्थव्यवस्था।',
        'अग्रणी दार्शनिक, आध्यात्मिक और वैज्ञानिक परंपराएं जिन्होंने विश्व धरोहर को आकार दिया।',
        'सहस्राब्दियों से सराहे जाने वाले अमर स्थापत्य स्मारक और शास्त्रीय कला शैलियां।',
      ]
    : [
        'Major territorial and cultural consolidation creating distinctive civilizational idioms.',
        'Flourishing agrarian and urban economy supported by specialized craft guilds and trade networks.',
        'Pioneering philosophical, religious, and scientific traditions that profoundly shaped world heritage.',
        'Enduring architectural monuments and classical artistic schools celebrated across millennia.',
      ];

  const characteristics =
    (overview?.characteristics && overview.characteristics.length > 0)
      ? overview.characteristics
      : (overview?.keyHighlights && overview.keyHighlights.length > 0)
      ? overview.keyHighlights.map((k) => (typeof k === 'string' ? k : `${k.title}: ${k.desc}`))
      : defaultCharacteristics;

  const defaultArtifact = {
    url: overview?.artifactImage || '/assets/topics/indus-valley-civilization.jpg',
    title: `${periodTitle} ${isHindi ? 'पुरातात्विक अभिलेख' : 'Archaeological Record'}`,
    caption: isHindi
      ? `${periodTitle} की प्रमुख भौतिक संस्कृति और स्थापत्य विरासत।`
      : `Signature material culture and architectural heritage of the ${periodTitle}.`,
    category: isHindi ? 'भौतिक संस्कृति' : 'Material Culture',
    site: isHindi ? 'प्रमुख ऐतिहासिक स्थल' : 'Major Historical Site',
  };

  const image = overview?.featuredArtifact || defaultArtifact;
  const imageUrl = overview?.artifactImage || image?.url || image?.image || '/assets/topics/indus-valley-civilization.jpg';

  return (
    <section id="overview" className="scroll-mt-32 space-y-8 text-left">
      {/* Section Header */}
      <div className="border-b border-white/10 pb-4">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#F5B942] font-mono font-bold mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isHindi ? 'ऐतिहासिक आधार' : 'Historical Foundation'}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white tracking-tight">
          {isHindi ? 'ऐतिहासिक परिचय और सभ्यतागत महत्व' : 'Historical Overview & Civilizational Significance'}
        </h2>
        <p className="text-sm sm:text-base text-gray-400 mt-1 max-w-3xl">
          {isHindi ? 'विस्तृत ऐतिहासिक विवरण एवं पुरातात्विक साक्ष्य' : 'Detailed historical analysis and archaeological evidence'}
        </p>
      </div>

      {/* Main Narrative & Showcase Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Narrative Paragraphs (Rendered once cleanly without duplicates) */}
        <div className="lg:col-span-7 space-y-4 text-gray-300 leading-relaxed font-sans text-sm sm:text-base">
          <p>{intro}</p>
          <p>{discoveries}</p>

          {/* Key Characteristic List */}
          <div className="pt-2 space-y-2.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#F5B942] font-bold">
              {isHindi ? 'प्रमुख विशेषताएं एवं ऐतिहासिक साक्ष्य' : 'Core Characteristics & Historical Markers'}
            </h4>
            <div className="space-y-2">
              {characteristics.map((c, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-[#F5B942] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Visual Showcase Card */}
        <div className="lg:col-span-5">
          <div
            className="group relative rounded-2xl overflow-hidden border border-[#F5B942]/30 bg-[#071322] shadow-[0_0_24px_rgba(245,185,66,0.15)] cursor-pointer"
            onClick={() => onOpenImage && onOpenImage(imageUrl)}
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-black/40">
              <img
                src={imageUrl}
                alt={image.title || periodTitle}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.src = '/assets/topics/indus-valley-civilization.jpg';
                }}
              />
            </div>
            <div className="p-4 bg-gradient-to-t from-[#050D18] to-[#071322]">
              <span className="text-[10px] font-mono uppercase font-bold text-[#F5B942] tracking-wider block mb-1">
                {image.category || (isHindi ? 'ऐतिहासिक विरासत प्रदर्शन' : 'Historical Heritage Showcase')}
              </span>
              <h3 className="text-base font-serif font-bold text-white group-hover:text-[#F5B942] transition-colors">
                {image.title || `${periodTitle} ${isHindi ? 'विरासत' : 'Heritage'}`}
              </h3>
              <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                {image.caption || discoveries}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OverviewSection;
