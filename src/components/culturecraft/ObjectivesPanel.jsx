import React from 'react';
import { Target, CheckCircle2, Award, Gift, Loader2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const ObjectivesPanel = ({ objectives = [], onClaimReward, claimingId }) => {
  const { isHindi } = useLanguage();
  const completedCount = objectives.filter((o) => o.completed).length;

  return (
    <div className="rounded-3xl border border-white/10 bg-[#071829] shadow-lg p-5 sm:p-6 text-left space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-[#F5B942]" />
          <h3 className="text-base sm:text-lg font-bold text-white font-serif tracking-tight">
            {isHindi ? 'वर्तमान लक्ष्य एवं उपलब्धियाँ' : 'Current Objectives'}
          </h3>
        </div>
        <span className="text-[11px] font-semibold text-[#F5B942] bg-[#F5B942]/10 border border-[#F5B942]/30 px-2.5 py-0.5 rounded-full">
          {isHindi ? `${completedCount} / ${objectives.length} पूर्ण` : `${completedCount} / ${objectives.length} Done`}
        </span>
      </div>

      {/* Objectives List */}
      <div className="space-y-3.5">
        {objectives.map((obj) => {
          const progressPercent = Math.min(
            100,
            Math.round(((obj.currentProgress || 0) / (obj.target || 1)) * 100)
          );
          const isCompleted = obj.completed || progressPercent >= 100;
          const isClaimed = obj.claimed;
          const isClaiming = claimingId === (obj._id || obj.id);

          return (
            <div
              key={obj._id || obj.objectiveKey}
              className={`p-3.5 rounded-2xl border transition-all ${
                isCompleted
                  ? isClaimed
                    ? 'bg-white/5 border-white/10 opacity-70'
                    : 'bg-[#F5B942]/10 border-[#F5B942]/50 shadow-[0_0_12px_rgba(245,185,66,0.15)]'
                  : 'bg-white/5 border-white/10 hover:border-white/20'
              }`}
            >
              {/* Top row: Title + Completion / Claim Badge */}
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-0.5">
                  <h4 className="text-xs sm:text-sm font-bold text-white leading-snug flex items-center gap-1.5">
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <Target className="w-3.5 h-3.5 text-[#F5B942] shrink-0" />
                    )}
                    <span>{obj.title}</span>
                  </h4>
                  <p className="text-[11px] text-gray-300 leading-relaxed">
                    {obj.description}
                  </p>
                </div>

                {/* Claim Button or Reward pill */}
                {isCompleted && !isClaimed ? (
                  <button
                    type="button"
                    disabled={isClaiming}
                    onClick={() => onClaimReward && onClaimReward(obj._id || obj.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] font-extrabold text-[11px] shadow hover:scale-105 active:scale-95 transition-all cursor-pointer shrink-0"
                  >
                    {isClaiming ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <Gift className="w-3 h-3" />
                    )}
                    <span>{isHindi ? 'पुरस्कार प्राप्त करें' : 'Claim'}</span>
                  </button>
                ) : isClaimed ? (
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-2 py-0.5 rounded-full shrink-0">
                    {isHindi ? 'प्राप्त हुआ' : 'Claimed'}
                  </span>
                ) : (
                  <span className="text-[10px] font-semibold text-gray-400 bg-black/40 px-2 py-0.5 rounded-full shrink-0">
                    {isHindi ? 'प्रगति पर' : 'In Progress'}
                  </span>
                )}
              </div>

              {/* Progress Bar & Numeric Target */}
              <div className="mt-3 space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-gray-400">
                    {isHindi ? 'प्रगति: ' : 'Progress: '}
                    <strong className="text-white">{obj.currentProgress || 0}</strong> / {obj.target}
                  </span>
                  <span className="font-mono text-[#F5B942] font-semibold">{progressPercent}%</span>
                </div>

                <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isCompleted ? 'bg-emerald-400' : 'bg-[#F5B942]'
                    }`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Reward preview */}
              <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-gray-400">
                <span>Reward upon completion:</span>
                <span className="font-bold text-[#F5B942] flex items-center gap-1">
                  <Award className="w-3 h-3 text-[#F5B942]" />
                  +{obj.reward?.gold || 100} Gold • +{obj.reward?.culture || 50} Culture • +{obj.reward?.xp || 50} XP
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ObjectivesPanel;
