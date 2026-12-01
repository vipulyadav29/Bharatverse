import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, ArrowRight, RotateCcw, Trophy, Award } from 'lucide-react';

const InteractiveChatQuiz = ({ quizData, isHindi = false }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  if (!quizData || !quizData.questions || quizData.questions.length === 0) {
    return null;
  }

  const questions = quizData.questions;
  const currentQ = questions[currentQuestionIndex];
  const totalQuestions = questions.length;

  const handleSelectOption = (index) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(index);
    setIsAnswerSubmitted(true);

    if (index === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setQuizCompleted(false);
  };

  if (quizCompleted) {
    const percentage = Math.round((score / totalQuestions) * 100);
    return (
      <div className="mt-3 p-4 rounded-xl bg-[#030914] border border-[#F5B942]/40 text-center space-y-3">
        <div className="w-12 h-12 rounded-full bg-[#F5B942]/20 border border-[#F5B942] flex items-center justify-center mx-auto text-[#F5B942]">
          <Trophy className="w-6 h-6" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-white font-serif">
            {isHindi ? 'प्रश्नोत्तरी संपन्न!' : 'Historical Quiz Completed!'}
          </h4>
          <p className="text-xs text-gray-400 mt-0.5">
            {quizData.topic || (isHindi ? 'भारतीय इतिहास' : 'Indian History')}
          </p>
        </div>
        <div className="text-xl font-bold font-mono text-[#F5B942]">
          {score} / {totalQuestions} <span className="text-xs text-gray-400">({percentage}%)</span>
        </div>
        <p className="text-xs text-gray-300">
          {percentage >= 80
            ? (isHindi ? 'उत्कृष्ट! आपकी ऐतिहासिक समझ अत्यंत सराहनीय है।' : 'Magnificent! You demonstrate profound command over Indian heritage.')
            : percentage >= 50
            ? (isHindi ? 'अच्छा प्रयास! थोड़ा और अन्वेषण आपको इतिहास का विद्वान बना देगा।' : 'Good effort! Continue exploring to deepen your mastery.')
            : (isHindi ? 'अध्ययन जारी रखें! भारतवर्ष का इतिहास अनंत रहस्यों से भरा है।' : 'Keep discovering! Bharat’s chronicle holds endless wonders.')}
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#F5B942] text-[#050D18] hover:bg-amber-400 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{isHindi ? 'पुनः प्रयास करें' : 'Try Again'}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="mt-3 rounded-xl bg-[#040C18] border border-[#F5B942]/35 p-3.5 space-y-3 shadow-md">
      {/* Quiz Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-1.5">
          <HelpCircle className="w-4 h-4 text-[#F5B942]" />
          <span className="text-xs font-bold text-white">
            {quizData.topic || (isHindi ? 'इतिहास चुनौती' : 'History Challenge')}
          </span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[#F5B942]">
          {isHindi ? `प्रश्न ${currentQuestionIndex + 1} / ${totalQuestions}` : `Question ${currentQuestionIndex + 1} of ${totalQuestions}`}
        </span>
      </div>

      {/* Question Text */}
      <p className="text-xs font-medium text-gray-100 leading-relaxed">
        {currentQ.question}
      </p>

      {/* Options List */}
      <div className="space-y-1.5">
        {currentQ.options.map((opt, oIdx) => {
          const isSelected = selectedOption === oIdx;
          const isCorrect = oIdx === currentQ.correctIndex;

          let btnClass = 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-200';
          if (isAnswerSubmitted) {
            if (isCorrect) {
              btnClass = 'bg-emerald-950/80 border-emerald-500 text-emerald-200';
            } else if (isSelected) {
              btnClass = 'bg-rose-950/80 border-rose-500 text-rose-200';
            } else {
              btnClass = 'opacity-40 border-white/5 text-gray-400';
            }
          }

          return (
            <button
              key={oIdx}
              type="button"
              disabled={isAnswerSubmitted}
              onClick={() => handleSelectOption(oIdx)}
              className={`w-full text-left p-2 rounded-lg text-xs border transition-all flex items-start gap-2 cursor-pointer ${btnClass}`}
            >
              <span className="w-4 h-4 rounded-full border border-current flex items-center justify-center text-[10px] font-mono shrink-0 mt-0.5">
                {String.fromCharCode(65 + oIdx)}
              </span>
              <span className="flex-1 leading-snug">{opt}</span>
              {isAnswerSubmitted && isCorrect && (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
              )}
              {isAnswerSubmitted && isSelected && !isCorrect && (
                <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation Banner */}
      {isAnswerSubmitted && currentQ.explanation && (
        <div className="p-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-[11px] text-gray-300 leading-relaxed">
          <span className="font-bold text-[#F5B942]">
            {isHindi ? 'ऐतिहासिक व्याख्या: ' : 'Historical Fact: '}
          </span>
          {currentQ.explanation}
        </div>
      )}

      {/* Next Button */}
      {isAnswerSubmitted && (
        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] hover:shadow-[0_0_12px_rgba(245,185,66,0.4)] transition-all cursor-pointer"
          >
            <span>
              {currentQuestionIndex < totalQuestions - 1
                ? (isHindi ? 'अगला प्रश्न' : 'Next Question')
                : (isHindi ? 'परिणाम देखें' : 'View Results')}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default InteractiveChatQuiz;
