import React from 'react';
import { Cpu, Grid3X3, Droplets, Box, Scale, Hammer, Sparkles, BookOpen } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const ScienceTechnologySection = ({ scienceTechnology, periodTitle = 'This Historical Period' }) => {
  const { isHindi } = useLanguage();

  const title = scienceTechnology?.title || (isHindi ? 'विज्ञान, इंजीनियरिंग, गणित एवं तकनीकी नवाचार' : 'Science, Engineering, Mathematics & Technological Innovation');
  const subtitle =
    scienceTechnology?.subtitle ||
    (isHindi
      ? `${periodTitle} की वैज्ञानिक उपलब्धियाँ, गणना पद्धतियाँ, धातुकर्म, चिकित्सा और अभियांत्रिकी परंपराएं।`
      : `Empirical achievements, computational advancements, metallurgy, medical sciences, and engineering traditions of the ${periodTitle}.`);

  const defaultInnovations = isHindi
    ? [
        {
          title: 'सटीक माप-तौल एवं आयामी मानकीकरण',
          desc: 'सार्वजनिक नागरिक और व्यापारिक समरसता स्थापित करने वाले मानकीकृत बाट, रैखिक माप पैमाने और अंशांकन तकनीक।',
        },
        {
          title: 'संरचनात्मक इंजीनियरिंग एवं जल प्रबंधन',
          desc: 'वर्षा जल संचयन जलाशय, गहरे पाषाण कुएं, जल निकासी नालियां और ईंटों की सटीक चिनाई तकनीक।',
        },
        {
          title: 'धातुकर्म विज्ञान एवं धातु प्रगलन',
          desc: 'उच्च तापमान प्रगलन, मिश्र धातु निर्माण, मोम-ढलाई (लॉस्ट-वैक्स) शिल्प और जंग-रोधी धातु तकनीक।',
        },
        {
          title: 'गणितीय गणनाएं एवं खगोलशास्त्र',
          desc: 'ज्यामितीय वेदी सिद्धांत, संख्यात्मक गणना, खगोलीय अवलोकन और काल-गणना (पंचांग निर्माण)।',
        },
      ]
    : [
        {
          title: 'Precision Metrology & Dimensional Standardization',
          desc: 'Standardized weights, linear measurement scales, and calibrating metrics establishing universal civic and commercial harmony.',
        },
        {
          title: 'Structural Engineering & Hydraulic Mastery',
          desc: 'Pioneering water harvesting reservoirs, deep stone wells, drainage sluices, and masonry structural bonding.',
        },
        {
          title: 'Metallurgical Science & Metal Smelting',
          desc: 'High-temperature smelting, alloy formulation, lost-wax casting, and corrosion-resistant metal crafting.',
        },
        {
          title: 'Mathematical Computations & Astronomy',
          desc: 'Formulation of geometric altar principles, numerical reckoning, celestial observation, and calendar calculation.',
        },
      ];

  const innovations = (scienceTechnology?.innovations && scienceTechnology.innovations.length > 0)
    ? scienceTechnology.innovations
    : defaultInnovations;

  return (
    <section id="science" className="scroll-mt-32 space-y-8 text-left">
      {/* Section Header */}
      <div className="border-b border-white/10 pb-4">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#F5B942] font-mono font-bold mb-1">
          <Cpu className="w-3.5 h-3.5" />
          <span>{isHindi ? 'वैज्ञानिक अन्वेषण एवं प्रतिभा' : 'Scientific Ingenuity'}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white tracking-tight">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-gray-400 mt-1 max-w-3xl">
          {subtitle}
        </p>
      </div>

      {/* Technology Innovations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {innovations.map((item, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-[#071526] border border-white/10 hover:border-[#F5B942]/30 transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F5B942]/20 to-[#E9A52D]/10 border border-[#F5B942]/30 flex items-center justify-center text-[#F5B942] mb-3 group-hover:scale-105 transition-transform">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-serif font-bold text-white mb-2 leading-snug group-hover:text-[#F5B942] transition-colors">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans">
                {item.desc || item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ScienceTechnologySection;
