import React, { useState } from 'react';
import { Compass, Sparkles, ChevronDown, ChevronUp, Award, CheckCircle, Lightbulb } from 'lucide-react';

const InteractiveChatQuest = ({ questData, isHindi = false }) => {
  const [activeStage, setActiveStage] = useState(0);
  const [revealedHints, setRevealedHints] = useState({});

  if (!questData || !questData.stages || questData.stages.length === 0) {
    return null;
  }

  const toggleHint = (stageIdx) => {
    setRevealedHints((prev) => ({
      ...prev,
      [stageIdx]: !prev[stageIdx],
    }));
  };

  return (
    <div className="mt-3 rounded-xl bg-[#040C18] border border-[#F5B942]/40 p-3.5 space-y-3 shadow-md text-left">
      {/* Quest Banner Header */}
      <div className="flex items-start justify-between gap-2 border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-[#F5B942]/15 text-[#F5B942]">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-white font-serif leading-tight">
              {questData.title || (isHindi ? 'कस्टम ऐतिहासिक खोज' : 'Custom Historical Quest')}
            </h4>
            <div className="flex items-center gap-2 mt-0.5 text-[10px] text-gray-400">
              {questData.era && <span>{questData.era}</span>}
              {questData.difficulty && (
                <>
                  <span>•</span>
                  <span className="text-amber-400">{questData.difficulty}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* XP Reward Pill */}
        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono shrink-0">
          <Award className="w-3 h-3" />
          <span>+{questData.xpReward || 150} XP</span>
        </div>
      </div>

      {/* Learning Objectives */}
      {questData.learningObjectives && questData.learningObjectives.length > 0 && (
        <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5 space-y-1">
          <div className="text-[10px] uppercase font-bold text-[#F5B942] tracking-wider flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            <span>{isHindi ? 'अन्वेषण उद्देश्य' : 'Learning Objectives'}</span>
          </div>
          <ul className="text-[11px] text-gray-300 space-y-0.5 list-disc list-inside">
            {questData.learningObjectives.map((obj, i) => (
              <li key={i}>{obj}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Stages Stepper */}
      <div className="space-y-2 pt-1">
        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
          {isHindi ? `खोज के चरण (${questData.stages.length})` : `Quest Stages (${questData.stages.length})`}
        </p>

        {questData.stages.map((stg, idx) => {
          const isOpen = activeStage === idx;
          const isHintRevealed = Boolean(revealedHints[idx]);

          return (
            <div
              key={idx}
              className={`rounded-lg border transition-all ${
                isOpen
                  ? 'bg-white/[0.05] border-[#F5B942]/40'
                  : 'bg-white/[0.02] border-white/5 hover:border-white/15'
              }`}
            >
              {/* Stage Trigger */}
              <button
                type="button"
                onClick={() => setActiveStage(isOpen ? -1 : idx)}
                className="w-full p-2.5 flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold shrink-0 ${
                      isOpen
                        ? 'bg-[#F5B942] text-[#050D18]'
                        : 'bg-white/10 text-gray-300'
                    }`}
                  >
                    {stg.stageNumber || idx + 1}
                  </div>
                  <span className="text-xs font-semibold text-white truncate">
                    {stg.title || (isHindi ? `चरण ${idx + 1}` : `Stage ${idx + 1}`)}
                  </span>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-3.5 h-3.5 text-[#F5B942] shrink-0" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                )}
              </button>

              {/* Stage Body */}
              {isOpen && (
                <div className="px-3 pb-3 pt-1 border-t border-white/5 space-y-2 text-xs text-gray-300">
                  <p className="leading-relaxed text-[11px]">{stg.description}</p>

                  {stg.objective && (
                    <div className="flex items-start gap-1.5 text-[11px] text-amber-200/90 bg-amber-500/10 p-2 rounded-lg border border-amber-500/20">
                      <CheckCircle className="w-3.5 h-3.5 text-[#F5B942] shrink-0 mt-0.5" />
                      <span>{stg.objective}</span>
                    </div>
                  )}

                  {/* Hint Toggle */}
                  {stg.hint && (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => toggleHint(idx)}
                        className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#F5B942] hover:underline cursor-pointer"
                      >
                        <Lightbulb className="w-3 h-3" />
                        <span>{isHintRevealed ? (isHindi ? 'संकेत छिपाएँ' : 'Hide Hint') : (isHindi ? 'संकेत देखें' : 'View Clue / Hint')}</span>
                      </button>

                      {isHintRevealed && (
                        <div className="mt-1 p-2 rounded bg-black/40 border border-[#F5B942]/30 text-[11px] text-gray-300 italic">
                          💡 {stg.hint}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default InteractiveChatQuest;
