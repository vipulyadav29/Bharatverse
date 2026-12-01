import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Shield,
  Sparkles,
  Clock,
  Award,
  HelpCircle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Trophy,
  Loader2,
  AlertCircle,
  BookOpen,
} from 'lucide-react';
import questApi from '../services/questApi';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { getTranslatedQuest, getTranslatedQuestStage } from '../utils/dynamicTranslations';

const QuestGameplay = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  const { isHindi } = useLanguage();

  // Quest and attempt progress data
  const [quest, setQuest] = useState(null);
  const [progress, setProgress] = useState(null);
  const [currentStageNum, setCurrentStageNum] = useState(1);

  // Gameplay state
  const [selectedOption, setSelectedOption] = useState('');
  const [submittedAnswerState, setSubmittedAnswerState] = useState(null); // { isCorrect, explanation, hint, xpAwarded }
  const [showHint, setShowHint] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [completing, setCompleting] = useState(false);
  const [error, setError] = useState(null);

  // Victory / Completion modal
  const [victoryModal, setVictoryModal] = useState(null); // { xpEarned, newBadges }
  const [exitModal, setExitModal] = useState(false);

  // Load quest & start/resume attempt
  const initQuest = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await questApi.startQuest(id);
      if (res?.quest) {
        setQuest(res.quest);
      }
      if (res?.progress) {
        setProgress(res.progress);
        const stageToLoad = res.progress.currentStage || 1;
        setCurrentStageNum(stageToLoad);

        // Check if already completed
        if (res.progress.status === 'completed') {
          setVictoryModal({
            xpEarned: res.progress.xpEarned || 100,
            newBadges: [],
          });
        }
      }
    } catch (err) {
      console.error('[Quest Gameplay Init Error]:', err);
      setError(err.message || (isHindi ? 'अभियान लोड करने में विफल' : 'Failed to load quest mission'));
    } finally {
      setLoading(false);
    }
  }, [id, isHindi]);

  useEffect(() => {
    initQuest();
  }, [initQuest]);

  // Derived display objects with standard Hindi dynamic translations
  const displayQuest = getTranslatedQuest(quest, isHindi);

  // Total stages & stages array
  const stages = quest?.stages || [];
  const totalStages = stages.length || 1;
  const rawStage = stages.find((s) => s.stage === currentStageNum) || stages[0];
  const currentStage = getTranslatedQuestStage(rawStage, isHindi);
  const isLastStage = currentStageNum >= totalStages;

  // Handle stage answer submission
  const handleSubmitStageAnswer = async () => {
    if (!selectedOption || submitting) return;

    setSubmitting(true);
    try {
      const res = await questApi.submitStage(id, currentStageNum, selectedOption);
      setSubmittedAnswerState({
        isCorrect: res.isCorrect,
        explanation: res.explanation || (res.isCorrect 
          ? (isHindi ? 'शानदार! आपका उत्तर पूर्णतः सही है।' : 'Spot on! Your deduction is historically verified.')
          : (isHindi ? 'यह उत्तर सही नहीं है। संकेतों पर पुनः विचार करें।' : 'Not quite. Re-read the clues and attempt again.')),
        hint: res.hint || currentStage?.hint,
        xpAwarded: res.xpAwarded || (res.isCorrect ? currentStage?.xpReward || 25 : 0),
      });

      if (res.progress) {
        setProgress(res.progress);
      }
    } catch (err) {
      console.error('[Submit Stage Error]:', err);
      setSubmittedAnswerState({
        isCorrect: false,
        explanation: err.message || (isHindi ? 'उत्तर सबमिट करने में असमर्थ' : 'Unable to verify answer. Please retry.'),
      });
    } finally {
      setSubmitting(false);
    }
  };

  // Next stage transition
  const handleNextStage = () => {
    setSelectedOption('');
    setSubmittedAnswerState(null);
    setShowHint(false);
    setCurrentStageNum((prev) => Math.min(totalStages, prev + 1));
  };

  // Select Option
  const handleSelectOption = (opt) => {
    if (submittedAnswerState?.isCorrect) return; // Prevent changing after correct
    setSelectedOption(opt);
  };

  // Complete Quest & Claim Rewards
  const handleCompleteQuest = async () => {
    setCompleting(true);
    try {
      const res = await questApi.completeQuest(id);
      refreshUser(); // update global user stats (XP, level)
      setVictoryModal({
        xpEarned: res.xpEarned || displayQuest.xpReward || 100,
        newBadges: res.newBadges || [],
      });
    } catch (err) {
      console.error('[Complete Quest Error]:', err);
      // Even on failure, if already completed, navigate or show victory
      setVictoryModal({
        xpEarned: displayQuest?.xpReward || 100,
        newBadges: [],
      });
    } finally {
      setCompleting(false);
    }
  };

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-[#050D18] flex flex-col items-center justify-center space-y-4 text-white">
        <Loader2 className="w-10 h-10 text-[#F5B942] animate-spin" />
        <p className="text-sm text-gray-300 font-serif">
          {isHindi ? 'भारतक्वेस्ट ऐतिहासिक अभियान आरंभ हो रहा है...' : 'Initializing BharatQuest mission environment...'}
        </p>
      </div>
    );
  }

  // Error State
  if (error || !quest) {
    return (
      <div className="min-h-screen bg-[#050D18] flex flex-col items-center justify-center p-6 text-center text-white">
        <div className="max-w-md w-full p-6 rounded-3xl bg-[#071829] border border-red-500/40 space-y-4">
          <AlertCircle className="w-10 h-10 text-red-400 mx-auto" />
          <h2 className="text-xl font-bold font-serif">{isHindi ? 'अभियान त्रुटि' : 'Mission Unavailable'}</h2>
          <p className="text-xs text-gray-300">{error || (isHindi ? 'अभियान डेटा प्राप्त नहीं हो सका।' : 'Unable to retrieve quest records.')}</p>
          <button
            type="button"
            onClick={() => navigate('/bharatquest')}
            className="px-5 py-2.5 rounded-xl bg-[#F5B942] text-[#050D18] text-xs font-bold"
          >
            {isHindi ? 'भारतक्वेस्ट पर वापस' : 'Return to BharatQuest'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050D18] text-white flex flex-col font-sans select-none relative">
      {/* Top Header Bar */}
      <header className="h-16 px-4 sm:px-6 bg-[#071829]/95 backdrop-blur-md border-b border-white/10 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setExitModal(true)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 transition-colors flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">{isHindi ? 'अभियान से बाहर' : 'Exit Quest'}</span>
          </button>

          <div className="border-l border-white/10 pl-3 text-left">
            <h1 className="text-sm sm:text-base font-bold text-white font-serif line-clamp-1 flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#F5B942]" />
              {displayQuest.title}
            </h1>
            <p className="text-[11px] text-[#F5B942] font-medium hidden sm:block">
              {displayQuest.historicalPeriod || displayQuest.historicalEra} • {displayQuest.category}
            </p>
          </div>
        </div>

        {/* Right Header Stats */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1 text-xs text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 px-2.5 py-1 rounded-full">
            <Clock className="w-3 h-3" />
            {displayQuest.duration || displayQuest.estimatedDuration || (isHindi ? '25 मिनट' : '25 mins')}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] text-xs font-bold shadow-sm">
            <Award className="w-3.5 h-3.5" />
            +{displayQuest.xpReward || 100} XP
          </span>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6 text-left">
        {/* Stage Progress Bar & Step Dots */}
        <div className="rounded-2xl border border-white/10 bg-[#071829] p-4 sm:p-5 shadow-lg space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-gray-300">
              {isHindi ? `चरण ${currentStageNum} / ${totalStages}` : `Stage ${currentStageNum} of ${totalStages}`}
            </span>
            <span className="font-bold text-[#F5B942]">
              {Math.round(((currentStageNum - 1) / totalStages) * 100)}% {isHindi ? 'पूर्ण' : 'Completed'}
            </span>
          </div>

          {/* Stepped progress indicators */}
          <div className="grid grid-cols-4 gap-2">
            {stages.map((stg) => {
              const isPast = progress?.completedStages?.includes(stg.stage);
              const isCurrent = stg.stage === currentStageNum;

              return (
                <div
                  key={stg.stage}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isPast
                      ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]'
                      : isCurrent
                      ? 'bg-[#F5B942] shadow-[0_0_10px_rgba(245,185,66,0.6)]'
                      : 'bg-white/10'
                  }`}
                />
              );
            })}
          </div>

          {/* Current Stage Title Pill */}
          <div className="pt-1 flex items-center justify-between text-xs text-gray-400">
            <span className="font-medium text-white truncate">
              {currentStage?.title || (isHindi ? `चरण ${currentStageNum}` : `Stage ${currentStageNum}`)}
            </span>
            <span className="text-[11px] text-[#F5B942] bg-[#F5B942]/10 px-2 py-0.5 rounded">
              +{currentStage?.xpReward || 25} {isHindi ? 'चरण अंक' : 'stage points'}
            </span>
          </div>
        </div>

        {/* Historical Context & Objectives Collapsible Accordion */}
        {displayQuest.historicalBackground && (
          <div className="rounded-2xl border border-white/10 bg-[#071829]/70 p-4 sm:p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#F5B942] uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5 text-[#F5B942]" />
              {isHindi ? 'ऐतिहासिक पृष्ठभूमि और अभियान परिचय' : 'Historical Background & Mission Briefing'}
            </div>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              {displayQuest.historicalBackground}
            </p>

            {displayQuest.objectives && displayQuest.objectives.length > 0 && (
              <div className="pt-2 border-t border-white/10 space-y-1">
                <span className="text-[11px] font-semibold text-gray-400 uppercase">
                  {isHindi ? 'उद्देश्य:' : 'Objectives:'}
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-gray-300">
                  {displayQuest.objectives.map((obj, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F5B942]" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Current Active Stage Challenge Card */}
        {currentStage && (
          <div className="rounded-3xl border border-[#F5B942]/30 bg-gradient-to-b from-[#091d33] to-[#071829] p-5 sm:p-8 shadow-xl space-y-6">
            {/* Stage Prompt */}
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5B942]/10 border border-[#F5B942]/30 text-[#F5B942] text-xs font-bold uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                {currentStage.title}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white font-serif leading-relaxed">
                {currentStage.prompt}
              </h3>
            </div>

            {/* Multiple Choice Answer Options */}
            <div className="space-y-3">
              {(currentStage.options || []).map((option, idx) => {
                const isSelected = selectedOption === option;
                const isAlreadyAnswered = Boolean(submittedAnswerState);
                const isCorrect = submittedAnswerState?.isCorrect && isSelected;
                const isWrong = submittedAnswerState && !submittedAnswerState.isCorrect && isSelected;

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={submitting || (submittedAnswerState && submittedAnswerState.isCorrect)}
                    onClick={() => handleSelectOption(option)}
                    className={`w-full p-4 rounded-2xl text-left text-xs sm:text-sm font-semibold transition-all duration-200 border flex items-center justify-between cursor-pointer ${
                      isCorrect
                        ? 'bg-emerald-950/60 border-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                        : isWrong
                        ? 'bg-red-950/60 border-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                        : isSelected
                        ? 'bg-[#F5B942]/15 border-[#F5B942] text-white shadow-[0_0_15px_rgba(245,185,66,0.25)] ring-1 ring-[#F5B942]'
                        : 'bg-white/5 border-white/10 hover:border-white/30 text-gray-200 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          isSelected ? 'bg-[#F5B942] text-[#050D18]' : 'bg-white/10 text-gray-400'
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{option}</span>
                    </div>

                    {isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                    {isWrong && <XCircle className="w-5 h-5 text-red-400 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Hint Accordion */}
            {currentStage.hint && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#F5B942] hover:text-amber-300 font-semibold cursor-pointer transition-colors"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>
                    {showHint
                      ? (isHindi ? 'संकेत छिपाएँ' : 'Hide Clue')
                      : (isHindi ? 'संकेत चाहिए?' : 'Need a Clue?')}
                  </span>
                </button>

                {showHint && (
                  <div className="mt-2 p-3 rounded-xl bg-amber-950/30 border border-amber-500/30 text-amber-200 text-xs leading-relaxed animate-in fade-in duration-200">
                    💡 <strong>{isHindi ? 'संकेत:' : 'Clue:'}</strong> {currentStage.hint}
                  </div>
                )}
              </div>
            )}

            {/* Validation Feedback Message Box */}
            {submittedAnswerState && (
              <div
                className={`p-4 rounded-2xl border text-xs sm:text-sm leading-relaxed space-y-1.5 animate-in fade-in duration-300 ${
                  submittedAnswerState.isCorrect
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-100'
                    : 'bg-red-950/40 border-red-500/50 text-red-200'
                }`}
              >
                <div className="flex items-center gap-2 font-bold">
                  {submittedAnswerState.isCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>
                        {isHindi
                          ? `शानदार विवेक! चरण हल हुआ (+${submittedAnswerState.xpAwarded} अंक)`
                          : `Brilliant deduction! Stage Solved (+${submittedAnswerState.xpAwarded} points)`}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-red-400" />
                      <span>
                        {isHindi
                          ? 'सटीक उत्तर नहीं है। संकेतों को पुनः पढ़ें और दूसरा विकल्प चुनें!'
                          : 'Not quite right. Re-read the clues and try another option!'}
                      </span>
                    </>
                  )}
                </div>
                <p className="text-gray-300 text-xs">{submittedAnswerState.explanation}</p>
              </div>
            )}

            {/* Action Buttons: Submit / Next Stage / Complete Quest */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setExitModal(true)}
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white text-xs font-semibold border border-white/10 cursor-pointer"
              >
                {isHindi ? 'मानचित्र पर वापस' : 'Exit to Map'}
              </button>

              <div className="flex items-center gap-2">
                {!submittedAnswerState?.isCorrect ? (
                  <button
                    type="button"
                    disabled={!selectedOption || submitting}
                    onClick={handleSubmitStageAnswer}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] font-bold text-xs sm:text-sm shadow-md hover:shadow-[0_4px_16px_rgba(245,185,66,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{isHindi ? 'सत्यापन जारी...' : 'Verifying...'}</span>
                      </>
                    ) : (
                      <>
                        <span>{isHindi ? 'उत्तर सत्यापित करें' : 'Verify Answer'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                ) : !isLastStage ? (
                  <button
                    type="button"
                    onClick={handleNextStage}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-xs sm:text-sm shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <span>{isHindi ? 'अगले चरण पर बढ़ें' : 'Advance to Next Stage'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={completing}
                    onClick={handleCompleteQuest}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#F5B942] via-[#FDE047] to-[#E9A52D] text-[#050D18] font-extrabold text-xs sm:text-sm shadow-[0_4px_20px_rgba(245,185,66,0.5)] hover:scale-[1.03] active:scale-[0.98] transition-all cursor-pointer"
                  >
                    {completing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#050D18]" />
                        <span>{isHindi ? 'विजय दर्ज की जा रही है...' : 'Claiming Victory...'}</span>
                      </>
                    ) : (
                      <>
                        <Trophy className="w-4 h-4 text-[#050D18]" />
                        <span>{isHindi ? 'अभियान पूर्ण करें एवं पुरस्कार प्राप्त करें' : 'Complete Quest & Claim Rewards'}</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Victory / Quest Completion Modal */}
      {victoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
          <div className="max-w-md w-full rounded-3xl bg-gradient-to-b from-[#0a233d] to-[#050D18] border-2 border-[#F5B942] p-6 sm:p-8 text-center space-y-5 shadow-2xl relative">
            {/* Golden Trophy Icon */}
            <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-[#F5B942]/30 to-[#E9A52D]/10 border border-[#F5B942] flex items-center justify-center shadow-[0_0_30px_rgba(245,185,66,0.5)]">
              <Trophy className="w-10 h-10 text-[#F5B942] animate-bounce" />
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif tracking-tight">
                {isHindi ? 'ऐतिहासिक अभियान में महारत!' : 'Quest Conquered!'}
              </h2>
              <p className="text-[#F5B942] text-xs font-semibold uppercase tracking-wider">
                {displayQuest.title}
              </p>
            </div>

            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
              {isHindi
                ? 'आपने सभी मिशन चरणों को सफलतापूर्वक पूरा किया, प्राचीन ज्ञान की रक्षा की और एक सच्चे भारत अन्वेषक के रूप में अपनी योग्यता सिद्ध की।'
                : 'You have completed all mission stages, recovered historical knowledge, and proven your mastery as a true Bharat Explorer.'}
            </p>

            {/* Reward Card */}
            <div className="p-4 rounded-2xl bg-[#050D18] border border-[#F5B942]/30 flex items-center justify-around">
              <div>
                <p className="text-[10px] text-gray-400 uppercase">{isHindi ? 'अर्जित अंक' : 'XP Claimed'}</p>
                <p className="text-xl font-extrabold text-[#F5B942]">+{victoryModal.xpEarned} XP</p>
              </div>
              <div className="h-8 w-[1px] bg-white/10" />
              <div>
                <p className="text-[10px] text-gray-400 uppercase">{isHindi ? 'हल किए गए चरण' : 'Stages Solved'}</p>
                <p className="text-xl font-extrabold text-emerald-400">{totalStages} / {totalStages}</p>
              </div>
            </div>

            {/* Badges Unlocked */}
            {victoryModal.newBadges && victoryModal.newBadges.length > 0 && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold flex items-center justify-center gap-2">
                <Award className="w-4 h-4 text-[#F5B942]" />
                <span>{isHindi ? 'अनलॉक हुआ बैज:' : 'Unlocked Badge:'} {victoryModal.newBadges.join(', ')}</span>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => navigate('/bharatquest')}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] font-bold text-sm shadow-md hover:scale-[1.02] transition-transform cursor-pointer"
              >
                {isHindi ? 'भारतक्वेस्ट पर वापस' : 'Return to BharatQuest'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="flex-1 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/15 cursor-pointer transition-colors"
              >
                {isHindi ? 'अन्वेषक डैशबोर्ड' : 'Explorer Dashboard'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation Modal */}
      {exitModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setExitModal(false)}
        >
          <div
            className="max-w-sm w-full rounded-3xl bg-[#071829] border border-white/20 p-6 text-center space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Shield className="w-10 h-10 text-[#F5B942] mx-auto" />
            <h3 className="text-lg font-bold text-white">
              {isHindi ? 'अभियान से बाहर जाएं?' : 'Exit Quest?'}
            </h3>
            <p className="text-xs text-gray-300">
              {isHindi
                ? 'आपके पूर्ण किए गए चरण डेटाबेस में सुरक्षित कर लिए गए हैं। आप भारतक्वेस्ट से किसी भी समय इस अभियान को पुनः जारी रख सकते हैं।'
                : 'Your completed stages have been saved in MongoDB. You can resume this quest at any time from BharatQuest.'}
            </p>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setExitModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-semibold text-gray-300"
              >
                {isHindi ? 'जारी रखें' : 'Resume'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/bharatquest')}
                className="flex-1 py-2.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 text-sm font-semibold"
              >
                {isHindi ? 'अभी बाहर निकलें' : 'Exit Now'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestGameplay;
