import React from 'react';
import { Scale, Users, ShieldAlert, Award, FileText, Landmark } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const PILLAR_HINDI_MAP = {
  'The Santhagara (Republican Assembly Hall)': {
    title: 'संथागार (गणराज्य की सभा)',
    desc: 'वज्जि जैसे गणराज्यों में संप्रभुता आम सभा (संथागार) में निहित थी, जहां सभी पात्र प्रतिनिधि (राजा) शलाकाओं द्वारा मतदान कर निर्णय लेते थे।',
  },
  'The Mahamatras & Royal Council': {
    title: 'महामात्र और राजपरिषद',
    desc: 'राजतंत्रीय व्यवस्था में विशेष कार्यकारी मंत्री जो कराधान, सुरक्षा, राजकोष, गुप्तचर और न्याय प्रणाली का संचालन करते थे।',
  },
  'Rise of Professional Standing Armies': {
    title: 'पेशेवर स्थायी सेनाओं का उदय',
    desc: 'मौसमी जनजातीय सेनाओं के स्थान पर स्थायी वेतनभोगी पैदल सेना, घुड़सवार और प्रशिक्षित गज सेना का गठन, जिसमें मगध अग्रणी रहा।',
  },
  'Institutionalized Tax Regimes (Bhaga & Bali)': {
    title: 'संस्थागत कर व्यवस्था (भाग एवं बलि)',
    desc: 'मानकीकृत कृषि कराधान (प्रायः उपज का छठा भाग: षड्भाग) जो शाही कर अधिकारियों (बलिसधक) द्वारा व्यवस्थित रूप से एकत्र किया जाता था।',
  },
  'Civic Institutions & Assemblies': {
    title: 'नागरिक संस्थाएं एवं सभाएं',
    desc: 'सार्वजनिक कार्यों, मानकीकृत व्यापारिक बाटों और नागरिक कल्याण का समन्वय करने वाली नगर परिषदें और समुदाय सभाएं।',
  },
  'Judicial & Fiscal Administration': {
    title: 'न्यायिक एवं वित्तीय प्रशासन',
    desc: 'सार्वजनिक अवसंरचना, सुरक्षात्मक किलेबंदी और कृषि स्थिरता को बनाए रखने के लिए संरचित कानूनी नियम और संतुलित कराधान प्रणाली।',
  },
  'Bureaucratic Hierarchy': {
    title: 'प्रशासनिक नौकरशाही पदक्रम',
    desc: 'नागरिक रजिस्टरों और क्षेत्रीय संचार का प्रबंधन करने वाले अधीक्षकों, कोषाध्यक्षों, लेखकों और प्रांतीय राज्यपालों की समर्पित श्रेणियां।',
  },
};

const PoliticalSystemSection = ({ politicalSystem, periodTitle = 'This Historical Period' }) => {
  const { isHindi } = useLanguage();

  const title = politicalSystem?.title || (isHindi ? 'राजनीतिक संगठन एवं प्रशासनिक शासनकला' : 'Political Organization & Administrative Statecraft');
  const subtitle =
    politicalSystem?.subtitle ||
    (isHindi
      ? `${periodTitle} को परिभाषित करने वाले शासन, संप्रभु सत्ता, नागरिक प्रशासन और संस्थागत संरचनाओं का ऐतिहासिक विश्लेषण।`
      : `Analysis of governance, sovereign authority, civic administration, and institutional structures that defined the ${periodTitle}.`);

  const epistemologyText = typeof politicalSystem?.epistemology === 'string'
    ? politicalSystem.epistemology
    : politicalSystem?.epistemology?.content ||
      (isHindi
        ? 'शासन व्यवस्था को समझने हेतु समकालीन अभिलेखों, मुद्राओं, प्रशासनिक ग्रंथों और उत्खनित नगरों का निष्पक्ष परीक्षण आवश्यक है।'
        : 'Understanding governance requires rigorous examination of contemporary epigraphy, coinage, administrative manuals, and excavated urban centers while distinguishing between idealized royal panegyrics and actual civic practice.');

  const epistemologyBadge = politicalSystem?.epistemology?.badge || (isHindi ? 'ऐतिहासिक ज्ञान-मीमांसा: साक्ष्य एवं इतिहास-लेखन' : 'Historical Epistemology: Evidence & Historiography');

  const defaultPillars = isHindi
    ? [
        {
          icon: Users,
          title: 'नागरिक संस्थाएं एवं सभाएं',
          desc: 'सार्वजनिक कार्यों, मानकीकृत व्यापारिक बाटों और नागरिक कल्याण का समन्वय करने वाली नगर परिषदें और समुदाय सभाएं।',
        },
        {
          icon: Scale,
          title: 'न्यायिक एवं वित्तीय प्रशासन',
          desc: 'सार्वजनिक अवसंरचना, सुरक्षात्मक किलेबंदी और कृषि स्थिरता को बनाए रखने के लिए संरचित कानूनी नियम और संतुलित कराधान प्रणाली।',
        },
        {
          icon: Award,
          title: 'प्रशासनिक नौकरशाही पदक्रम',
          desc: 'नागरिक रजिस्टरों और क्षेत्रीय संचार का प्रबंधन करने वाले अधीक्षकों, कोषाध्यक्षों, लेखकों और प्रांतीय राज्यपालों की समर्पित श्रेणियां।',
        },
      ]
    : [
        {
          icon: Users,
          title: 'Civic Institutions & Assemblies',
          desc: 'Municipal councils, community assemblies, and administrative guilds coordinating public works, standard trade weights, and civic welfare without arbitrary tyranny.',
        },
        {
          icon: Scale,
          title: 'Judicial & Fiscal Administration',
          desc: 'Structured legal protocols and balanced fiscal taxation systems designed to sustain public infrastructure, defensive fortifications, and agrarian stability.',
        },
        {
          icon: Award,
          title: 'Bureaucratic Hierarchy',
          desc: 'Dedicated ranks of superintendents, treasurers, scribes, and provincial governors maintaining civil registers and regional communications.',
        },
      ];

  const rawPillars = (politicalSystem?.corePillars && politicalSystem.corePillars.length > 0)
    ? politicalSystem.corePillars
    : defaultPillars;

  const pillars = rawPillars.map((p) => {
    if (isHindi && PILLAR_HINDI_MAP[p.title]) {
      return {
        ...p,
        title: PILLAR_HINDI_MAP[p.title].title,
        desc: PILLAR_HINDI_MAP[p.title].desc,
      };
    }
    return p;
  });

  const structuralZoning = politicalSystem?.structuralZoning || politicalSystem?.zoningArchitecture || null;

  return (
    <section id="political" className="scroll-mt-32 space-y-8 text-left">
      {/* Section Header */}
      <div className="border-b border-white/10 pb-4">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#F5B942] font-mono font-bold mb-1">
          <Scale className="w-3.5 h-3.5" />
          <span>{isHindi ? 'शासन और नागरिक प्रशासन' : 'Governance & Civic Administration'}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white tracking-tight">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-gray-400 mt-1 max-w-3xl">
          {subtitle}
        </p>
      </div>

      {/* Epistemological Distinction: Evidence vs Interpretation */}
      {epistemologyText && (
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/[0.08] border border-amber-500/30 text-amber-200">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-bold mb-1.5 text-[#F5B942]">
            <ShieldAlert className="w-4 h-4" />
            <span>{epistemologyBadge}</span>
          </div>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
            {epistemologyText}
          </p>
        </div>
      )}

      {/* 3 Core Analytical Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {pillars.map((pillar, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-[#071526] border border-white/10 hover:border-[#F5B942]/30 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#F5B942]/10 border border-[#F5B942]/30 flex items-center justify-center text-[#F5B942] mb-3">
                <Landmark className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-white mb-2">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans">
                {pillar.desc || pillar.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Structural / Administrative Layout Details */}
      {structuralZoning && (
        <div className="p-6 rounded-2xl bg-gradient-to-r from-[#071526] via-[#091b30] to-[#071526] border border-white/10">
          <h4 className="text-sm font-mono uppercase tracking-widest text-[#F5B942] font-bold mb-2 flex items-center gap-2">
            <FileText className="w-4 h-4" />
            <span>{structuralZoning.heading || (isHindi ? 'प्रशासनिक स्तर और स्थानिक संरचना' : 'Administrative Tier & Spatial Layout')}</span>
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-gray-300 font-sans mt-3">
            {structuralZoning.tiers?.map((tier, tIdx) => (
              <div key={tIdx} className="p-4 rounded-xl bg-black/30 border border-white/5 space-y-1.5">
                <span className={`font-serif font-bold text-base block ${tIdx === 0 ? 'text-[#F5B942]' : 'text-cyan-300'}`}>
                  {tier.name || tier.tier}
                </span>
                <p className="text-gray-400 leading-relaxed">
                  {tier.details || tier.description || tier.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default PoliticalSystemSection;
