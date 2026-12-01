import React, { useState } from 'react';
import { History, Calendar, CheckCircle2, ChevronRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const TimelineEventsSection = ({ timelineEvents, periodTitle = 'This Historical Period' }) => {
  const [activePhase, setActivePhase] = useState(0);
  const { isHindi } = useLanguage();

  const title = timelineEvents?.title || (isHindi ? 'युगांतरकारी ऐतिहासिक घटनाओं का कालक्रम' : 'Chronology of Transformative Historical Events');
  const subtitle =
    timelineEvents?.subtitle ||
    (isHindi
      ? `${periodTitle} के प्रारंभिक युगों, उत्कर्ष, प्रमुख राजनीतिक परिवर्तनों और ऐतिहासिक संक्रमणों का क्रमिक कालक्रम।`
      : `Sequential timeline of formative epochs, imperial zeniths, major political shifts, and historical transitions of the ${periodTitle}.`);

  const defaultPhases = isHindi
    ? [
        {
          id: 0,
          phaseName: 'प्रारंभिक एवं आरोही युग',
          period: 'आरंभिक चरण',
          badge: 'निर्माणकारी युग',
          description: 'कृषि समुदायों, प्रारंभिक प्रशासनिक केंद्रों और सांस्कृतिक संश्लेषण की आधारशिला।',
          milestones: [
            'क्षेत्रीय बस्तियों और कृषि नेटवर्कों की स्थापना।',
            'शिल्प विशेषज्ञता, मृद्भांड परंपराओं और व्यापारिक मार्गों का विकास।',
            'सामाजिक-राजनीतिक रीति-रिवाजों और नेतृत्व संरचना का प्रारंभिक संहिताकरण।',
          ],
        },
        {
          id: 1,
          phaseName: 'शास्त्रीय उत्कर्ष एवं विस्तार',
          period: 'परिपक्व चरण',
          badge: 'स्वर्ण काल',
          description: 'राजनीतिक संप्रभुता, स्थापत्य भव्यता, अंतरराष्ट्रीय व्यापार और दार्शनिक चिंतन का चरमोत्कर्ष।',
          milestones: [
            'केंद्रीयकृत या सुगठित संघीय शासन के तहत क्षेत्रीय राज्यों का एकीकरण।',
            'भव्य स्थापत्य परिसरों और पवित्र कलाकृतियों का निर्माण।',
            'विस्तृत अंतरमहाद्वीपीय व्यापारिक संधियों और समुद्री/स्थलीय वाणिज्य का विकास।',
          ],
        },
        {
          id: 2,
          phaseName: 'पुनर्गठन एवं उत्तराधिकार',
          period: 'उत्तर चरण',
          badge: 'ऐतिहासिक संक्रमण',
          description: 'विकेंद्रीकरण, भू-राजनीतिक वास्तविकताओं का पुनर्गठन और उत्तरवर्ती युगों में संक्रमण।',
          milestones: [
            'व्यापारिक मार्गों और क्षेत्रीय आर्थिक केंद्रों में परिवर्तन।',
            'स्वायत्त क्षेत्रीय राजवंशों और स्थानीय सांस्कृतिक अनुकूलनों का उदय।',
            'उत्तरवर्ती कालों में कलात्मक, भाषाई और दार्शनिक विरासत का संचरण।',
          ],
        },
      ]
    : [
        {
          id: 0,
          phaseName: 'Formative & Ascendant Era',
          period: 'Early Phase',
          badge: 'Formative Epoch',
          description: 'Foundational consolidation of agrarian communities, early administrative centers, and nascent cultural synthesis.',
          milestones: [
            'Establishment of initial territorial settlements and agrarian networks.',
            'Emergence of craft specialization, pottery traditions, and trade routes.',
            'Initial codification of socio-political customs and leadership structures.',
          ],
        },
        {
          id: 1,
          phaseName: 'Classical Zenith & Expansion',
          period: 'Mature Phase',
          badge: 'Golden Zenith',
          description: 'Apex of political sovereignty, flourishing architectural monumentality, international commerce, and philosophical flourishing.',
          milestones: [
            'Unification of regional polities under centralized or structured confederated governance.',
            'Flourishing of monumental architectural complexes and sacred artistic commissions.',
            'Expansive trans-continental commercial treaties and maritime/overland trade.',
          ],
        },
        {
          id: 2,
          phaseName: 'Reconfiguration & Succession',
          period: 'Late Phase',
          badge: 'Historical Transition',
          description: 'Decentralization, environmental and geopolitical realignments, and succession into subsequent historical epochs.',
          milestones: [
            'Shifts in trade routes and regional economic centers.',
            'Emergence of autonomous regional dynasties and local cultural adaptations.',
            'Enduring transmission of artistic, linguistic, and philosophical legacies into successor periods.',
          ],
        },
      ];

  const rawPhases = (timelineEvents?.phases && timelineEvents.phases.length > 0)
    ? timelineEvents.phases
    : (Array.isArray(timelineEvents) && timelineEvents.length > 0)
    ? timelineEvents
    : defaultPhases;

  const phases = rawPhases.map((p, idx) => ({
    id: idx,
    phaseName: p.phaseName || p.phaseTitle || p.title || (isHindi ? `चरण ${idx + 1}` : `Phase ${idx + 1}`),
    period: p.period || p.era || p.dateRange || '',
    badge: p.badge || p.category || (isHindi ? 'ऐतिहासिक युग' : 'Historical Era'),
    description: p.description || p.summary || p.desc || '',
    milestones: p.milestones || p.keyMilestones || p.events || [],
  }));

  const currentPhase = phases[activePhase] || phases[0];

  return (
    <section id="timeline" className="scroll-mt-32 space-y-8 text-left">
      {/* Section Header */}
      <div className="border-b border-white/10 pb-4">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#F5B942] font-mono font-bold mb-1">
          <History className="w-3.5 h-3.5" />
          <span>{isHindi ? 'युगीन कालक्रम' : 'Epochal Chronology'}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white tracking-tight">
          {title}
        </h2>
        <p className="text-sm sm:text-base text-gray-400 mt-1 max-w-3xl">
          {subtitle}
        </p>
      </div>

      {/* Interactive Phase Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2">
        {phases.map((phase, idx) => {
          const isActive = activePhase === idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setActivePhase(idx)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 border ${
                isActive
                  ? 'bg-[#F5B942] text-[#050D18] border-[#F5B942] shadow-[0_0_16px_rgba(245,185,66,0.5)] font-bold'
                  : 'bg-[#071526] hover:bg-white/10 text-gray-300 hover:text-white border-white/10'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{phase.phaseName}</span>
            </button>
          );
        })}
      </div>

      {/* Active Phase Card */}
      {currentPhase && (
        <div className="p-6 sm:p-8 rounded-2xl bg-[#071526] border border-white/10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#F5B942]/10 border border-[#F5B942]/30 text-[#F5B942] text-xs font-mono font-bold uppercase mb-2">
                {currentPhase.badge || (isHindi ? 'कालानुक्रमिक अवधि' : 'Chronological Period')}
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                {currentPhase.phaseName}
              </h3>
            </div>
            <div className="text-xs sm:text-sm font-mono text-gray-300 font-semibold px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 self-start sm:self-auto">
              {currentPhase.period}
            </div>
          </div>

          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
            {currentPhase.description}
          </p>

          {/* Milestones List */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#F5B942] font-bold">
              {isHindi ? 'प्रमुख ऐतिहासिक पड़ाव एवं घटनाएं' : 'Key Chronological Milestones'}
            </h4>
            <div className="space-y-2.5">
              {currentPhase.milestones?.map((ms, mIdx) => {
                const isObj = typeof ms === 'object' && ms !== null;
                const year = isObj ? ms.year : null;
                const title = isObj ? ms.title : null;
                const text = isObj ? (ms.event || ms.description || ms.text || '') : String(ms);

                return (
                  <div
                    key={mIdx}
                    className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-start gap-3 hover:border-white/15 transition-all text-xs sm:text-sm text-gray-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#F5B942] shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      {year && (
                        <span className="inline-block text-[11px] font-mono font-bold text-[#F5B942] mr-2">
                          [{year}]
                        </span>
                      )}
                      {title && (
                        <strong className="text-white font-medium mr-1.5">{title}:</strong>
                      )}
                      <span className="leading-relaxed">{text}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default TimelineEventsSection;
