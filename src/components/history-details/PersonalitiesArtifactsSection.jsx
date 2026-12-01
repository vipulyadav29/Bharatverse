import React from 'react';
import { UserCheck, Award, Sparkles, BookOpen, Crown } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const PersonalitiesArtifactsSection = ({ personalitiesAndArtifacts, periodTitle = 'This Historical Period' }) => {
  const { isHindi } = useLanguage();

  const title =
    personalitiesAndArtifacts?.title || (isHindi ? 'प्रमुख ऐतिहासिक विभूतियाँ, शासक एवं पुरातात्विक अवशेष' : 'Key Historical Personalities, Rulers & Archaeological Relics');
  const subtitle =
    personalitiesAndArtifacts?.subtitle ||
    (isHindi
      ? `${periodTitle} के इतिहास को आलोकित करने वाले प्रमुख सम्राट, विद्वान, दार्शनिक और प्राथमिक अवशेष।`
      : `Pivotal monarchs, scholars, philosophers, and surviving primary relics that illuminate the history of the ${periodTitle}.`);

  const defaultPersonalities = isHindi
    ? [
        {
          name: 'प्रमुख सम्राट एवं जननायक',
          role: 'शासक एवं संप्रभु सम्राट',
          contribution:
            'क्षेत्रीय शांति की स्थापना, साहित्यिक परंपराओं को संरक्षण, न्याय संहिताओं का निर्माण और नागरिक प्रशासन का कुशल संचालन।',
        },
        {
          name: 'शास्त्रीय विद्वान एवं दार्शनिक',
          role: 'बौद्धिक मनीषी एवं विचारक',
          contribution:
            'आधारभूत वैज्ञानिक ग्रंथों, दार्शनिक विमर्शों और कालजयी शास्त्रीय साहित्य की रचना।',
        },
      ]
    : [
        {
          name: 'Prominent Sovereigns & Leaders',
          role: 'Statesmen & Sovereign Monarchs',
          contribution:
            'Established territorial peace, patronized literary traditions, codified judicial statutes, and oversaw civil administrative systems.',
        },
        {
          name: 'Classical Scholars & Philosophers',
          role: 'Luminaries & Intellectual Pioneers',
          contribution:
            'Composed foundational scientific treatises, philosophical discourses, and timeless classical Sanskrit/regional literature.',
        },
      ];

  const defaultArtifacts = isHindi
    ? [
        {
          title: 'शाही शिलालेख एवं अभिलेख',
          desc: 'राजकीय आदेशों, भूमि दानों और नागरिक नियमों को दर्ज करने वाले प्राथमिक पाषाण शिलालेख और ताम्रपत्र।',
        },
        {
          title: 'प्राचीन सिक्के एवं मुद्रा प्रणाली',
          desc: 'मौद्रिक संचलन, शाही रूपांकनों और धार्मिक प्रतीकों को प्रमाणित करने वाले सोने, चांदी और तांबे के सिक्के।',
        },
      ]
    : [
        {
          title: 'Royal Inscriptions & Epigraphs',
          desc: 'Primary stone rock inscriptions and copper plate grants recording official royal decrees, land endowments, and civic statutes.',
        },
        {
          title: 'Numismatic Coinage & Currency',
          desc: 'Gold, silver, and copper coins depicting royal portraiture, religious motifs, and metrological weights certifying monetary circulation.',
        },
      ];

  const rawObj = Array.isArray(personalitiesAndArtifacts)
    ? {
        personalities: personalitiesAndArtifacts.filter((item) => item.role || item.contribution || item.historicalImpact),
        artifacts: personalitiesAndArtifacts.filter((item) => item.material || item.desc || item.culturalValue),
      }
    : (personalitiesAndArtifacts || {});

  const people = (rawObj.personalities && rawObj.personalities.length > 0)
    ? rawObj.personalities
    : (rawObj.excavators && rawObj.excavators.length > 0)
    ? rawObj.excavators
    : defaultPersonalities;

  const relics = (rawObj.artifacts && rawObj.artifacts.length > 0)
    ? rawObj.artifacts
    : (rawObj.relics && rawObj.relics.length > 0)
    ? rawObj.relics
    : defaultArtifacts;

  return (
    <section id="personalities" className="scroll-mt-32 space-y-8 text-left">
      {/* Section Header */}
      <div className="border-b border-white/10 pb-4">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#F5B942] font-mono font-bold mb-1">
          <UserCheck className="w-3.5 h-3.5" />
          <span>{isHindi ? 'ऐतिहासिक विभूतियाँ एवं भौतिक साक्ष्य' : 'Historical Figures & Material Evidence'}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white tracking-tight">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-gray-400 mt-1 max-w-3xl">
          {subtitle}
        </p>
      </div>

      {/* 1. Notable Personalities & Scholars Grid */}
      <div className="space-y-4">
        <h3 className="text-xs font-mono uppercase tracking-wider text-[#F5B942] font-bold flex items-center gap-2">
          <Crown className="w-4 h-4 text-[#F5B942]" />
          <span>{isHindi ? 'प्रमुख ऐतिहासिक विभूतियाँ एवं विद्वान' : 'Pivotal Historical Figures & Scholars'}</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {people.map((person, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#071526] border border-white/10 hover:border-[#F5B942]/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h4 className="text-lg font-serif font-bold text-white">
                    {person.name}
                  </h4>
                  {person.role && (
                    <span className="text-[10px] font-mono text-[#F5B942] bg-[#F5B942]/10 border border-[#F5B942]/20 px-2 py-0.5 rounded-full shrink-0">
                      {person.role.slice(0, 30)}
                    </span>
                  )}
                </div>
                {person.role && (
                  <div className="text-xs font-mono text-gray-400 mb-2">
                    {person.role}
                  </div>
                )}
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
                  {person.contribution || person.desc || person.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Key Archaeological Relics & Primary Evidence */}
      <div className="space-y-4 pt-4 border-t border-white/10">
        <h3 className="text-xs font-mono uppercase tracking-wider text-[#F5B942] font-bold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#F5B942]" />
          <span>{isHindi ? 'प्रमुख पुरातात्विक अवशेष एवं अभिलेख' : 'Primary Archaeological Relics & Inscriptions'}</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {relics.map((relic, rIdx) => (
            <div
              key={rIdx}
              className="p-5 rounded-2xl bg-[#071526] border border-white/10 hover:border-[#F5B942]/30 transition-all space-y-2"
            >
              <h4 className="text-base font-serif font-bold text-[#F5B942]">
                {relic.title || relic.name}
              </h4>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
                {relic.desc || relic.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PersonalitiesArtifactsSection;
