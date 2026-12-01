import React from 'react';
import { BookMarked, ExternalLink, Library, ScrollText } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const ReferencesSourcesSection = ({ references: propReferences, periodTitle = 'This Historical Period' }) => {
  const { isHindi } = useLanguage();

  const defaultReferences = isHindi
    ? [
        {
          author: 'भारतीय पुरातत्व सर्वेक्षण (ASI)',
          year: 'आधिकारिक पुरातात्विक अभिलेख',
          title: 'इंडियन आर्कियोलॉजी – ए रिव्यू एवं उत्खनन विवरण श्रृंखला',
          publisher: 'महानिदेशक, भारतीय पुरातत्व सर्वेक्षण, जनपथ, नई दिल्ली।',
        },
        {
          author: 'आर.सी. मजूमदार (प्रधान संपादक)',
          year: 'द हिस्ट्री एंड कल्चर ऑफ द इंडियन पीपल (बहु-खंडीय ग्रंथमाला)',
          title: 'द वैदिक एज, द एज ऑफ इम्पीरियल यूनिटी एवं द क्लासिकल एज',
          publisher: 'भारतीय विद्या भवन, मुंबई।',
        },
        {
          author: 'रोमिला थापर',
          year: '2002',
          title: 'द पेंगुइन हिस्ट्री ऑफ अर्ली इंडिया: फ्रॉम द ओरिजिन टू 1300 ईस्वी',
          publisher: 'पेंगुइन बुक्स इंडिया, नई दिल्ली।',
        },
        {
          author: 'उपविंदर सिंह',
          year: '2008',
          title: 'ए हिस्ट्री ऑफ एंशिएंट एंड अर्ली मेडिवल इंडिया: फ्रॉम स्टोन एज टू 12वीं शताब्दी',
          publisher: 'पियर्सन लॉन्गमैन, नई दिल्ली।',
        },
      ]
    : [
        {
          author: 'Archaeological Survey of India (ASI)',
          year: 'Official Records',
          title: 'Indian Archaeology – A Review & Excavation Memoir Series',
          publisher: 'Director-General, Archaeological Survey of India, Janpath, New Delhi.',
        },
        {
          author: 'Majumdar, R.C. (General Editor)',
          year: 'The History and Culture of the Indian People (Multi-Volume Series)',
          title: 'The Vedic Age, The Age of Imperial Unity & The Classical Age',
          publisher: 'Bharatiya Vidya Bhavan, Mumbai.',
        },
        {
          author: 'Thapar, Romila',
          year: '2002',
          title: 'The Penguin History of Early India: From the Origins to AD 1300',
          publisher: 'Penguin Books India, New Delhi.',
        },
        {
          author: 'Singh, Upinder',
          year: '2008',
          title: 'A History of Ancient and Early Medieval India: From the Stone Age to the 12th Century',
          publisher: 'Pearson Longman, New Delhi.',
        },
      ];

  const references = (propReferences && propReferences.length > 0)
    ? propReferences
    : defaultReferences;

  return (
    <section id="sources" className="scroll-mt-32 space-y-8 text-left">
      {/* Section Header */}
      <div className="border-b border-white/10 pb-4">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#F5B942] font-mono font-bold mb-1">
          <BookMarked className="w-3.5 h-3.5" />
          <span>{isHindi ? 'अकादमिक इतिहास-लेखन' : 'Academic Historiography'}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white tracking-tight">
          {isHindi ? 'शोध संदर्भ एवं प्राथमिक पुरातात्विक स्रोत' : 'Scholarly Sources & Primary Epigraphical References'}
        </h2>
        <p className="text-sm sm:text-base text-gray-400 mt-1 max-w-3xl">
          {isHindi
            ? `${periodTitle} पर प्राथमिक अभिलेखों, भारतीय पुरातत्व सर्वेक्षण (ASI) के उत्खनन मोनोग्राफ, संग्रहालय संग्रहों और प्रामाणिक शोध प्रकाशनों के सत्यापित संदर्भ।`
            : `Verifiable citations from primary epigraphs, Archaeological Survey of India (ASI) excavation monographs, museum collections, and peer-reviewed academic publications on the ${periodTitle}.`}
        </p>
      </div>

      {/* References Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {references.map((ref, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl bg-[#071526] border border-white/10 hover:border-[#F5B942]/30 transition-all flex flex-col justify-between group"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-[#F5B942]">
                  [{idx + 1}] {ref.year}
                </span>
                <ScrollText className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#F5B942] transition-colors" />
              </div>
              <h3 className="text-sm font-serif font-bold text-white group-hover:text-amber-200 transition-colors">
                {ref.title}
              </h3>
              <p className="text-xs text-gray-300 font-sans">
                {ref.author}
              </p>
            </div>
            <div className="pt-3 mt-3 border-t border-white/5 text-[11px] text-gray-400 font-mono">
              {ref.publisher}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReferencesSourcesSection;
