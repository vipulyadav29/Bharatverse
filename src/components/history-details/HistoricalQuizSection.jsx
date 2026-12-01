import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, Award, Sparkles, LogIn, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import historyApi from '../../services/historyApi';
import { useLanguage } from '../../context/LanguageContext';

const HistoricalQuizSection = ({
  slug,
  periodTitle = 'Indus Valley Civilization',
  quizQuestions = [],
  isAuthenticated = false,
  onQuizCompleted,
}) => {
  const { isHindi } = useLanguage();
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const defaultQuestions = isHindi
    ? [
        {
          question: 'हड़प्पा कालीन नगरों में निर्मित पकी ईंटों का सार्वभौमिक आयामी अनुपात क्या था?',
          options: ['1:1:2', '1:2:4', '1:3:5', '2:3:4'],
          correctIndex: 1,
          explanation:
            'हड़प्पा ईंटें कड़ाई से 1:2:4 (मोटाई : चौड़ाई : लंबाई) के अनुपात में बनाई जाती थीं। आवासीय मानक ईंट 7 × 14 × 28 सेमी की होती थी।',
        },
        {
          question: 'किस सिंधु स्थल पर जल-कपाट (स्लुइस गेट) से युक्त विश्व का प्रथम वैज्ञानिक ज्वारीय गोदीवाड़ा (डॉकयार्ड) मिला है?',
          options: ['हड़प्पा', 'मोहनजोदड़ो', 'लोथल', 'कालीबंगन'],
          correctIndex: 2,
          explanation:
            'गुजरात के लोथल में 214 × 36 मीटर का ज्वारीय बेसिन मिला है, जहां खंभात की खाड़ी से आने वाले अंतरराष्ट्रीय व्यापारिक जहाजों को गोदी में लगाया जाता था।',
        },
        {
          question: 'सिंधु घाटी सभ्यता के निवासियों के लिए कौन सी धातु पूरी तरह अज्ञात थी?',
          options: ['कांस्य (कांसा)', 'तांबा', 'सोना', 'लोहा'],
          correctIndex: 3,
          explanation:
            'सिंधु घाटी सभ्यता विशुद्ध रूप से कांस्य युग से संबंधित थी। लोहा पूरी तरह अज्ञात था और सदियों बाद वैदिक काल में प्रयुक्त हुआ।',
        },
        {
          question: 'मोहनजोदड़ो से प्राप्त विश्व-प्रसिद्ध पशुपति मुहर (सील) पर क्या चित्रित है?',
          options: [
            'दो सरपट दौड़ते घोड़ों वाला युद्ध रथ',
            'चार वन्य पशुओं से घिरे योगासन में बैठे एक सींग वाले देवता',
            'अनुष्ठानिक हंसिया पकड़े एक मिस्र का फराओ',
            'पाषाण महल के सामने मुकुट पहने खड़ा एक राजा',
          ],
          correctIndex: 1,
          explanation:
            'मुहर में एक सींग वाला देवता योगासन में बैठा है जिसके चारों ओर हाथी, बाघ, गैंडा और जल भैंसा चित्रित हैं, जिसे आद्य-शिव (प्रोटो-शिव) माना जाता है।',
        },
        {
          question: 'कौन सा स्थल पत्थरों को काटकर बनाए गए 16 जलाशयों और 10-अक्षरों वाले साइनबोर्ड के लिए प्रसिद्ध है?',
          options: ['धोलावीरा', 'बनावली', 'राखीगढ़ी', 'आलमगीरपुर'],
          correctIndex: 0,
          explanation:
            'कच्छ के महान रण में स्थित धोलावीरा अपनी उत्कृष्ट जल संचयन प्रणाली और 10-अक्षरों वाले सिंधु साइनबोर्ड के लिए विश्वविख्यात है।',
        },
      ]
    : [
        {
          question: 'What was the universal dimensional ratio of burnt bricks manufactured across Harappan cities?',
          options: ['1:1:2', '1:2:4', '1:3:5', '2:3:4'],
          correctIndex: 1,
          explanation:
            'Harappan bricks strictly adhered to the dimensional ratio of 1:2:4 (thickness : width : length). The standard residential brick measured 7 × 14 × 28 cm.',
        },
        {
          question: 'Which Indus Valley site revealed the world’s earliest engineered tidal dockyard equipped with sluice gates?',
          options: ['Harappa', 'Mohenjo-daro', 'Lothal', 'Kalibangan'],
          correctIndex: 2,
          explanation:
            'Lothal in Gujarat features a 214 × 36 meter tidal basin engineered with sluice gates to dock international merchant ships arriving via the Gulf of Khambhat.',
        },
        {
          question: 'Which metal was completely UNKNOWN to the Indus Valley Civilization?',
          options: ['Bronze', 'Copper', 'Gold', 'Iron'],
          correctIndex: 3,
          explanation:
            'The Indus Valley Civilization belonged strictly to the Bronze Age. Iron was completely unknown and only appeared centuries later during the Vedic era.',
        },
        {
          question: 'What is the subject depicted on the world-famous Pashupati Seal (Seal 420) from Mohenjo-daro?',
          options: [
            'A war chariot led by two galloping horses',
            'A seated horned deity in yogic posture surrounded by 4 wild animals',
            'An Egyptian pharaoh holding a ceremonial sickle',
            'A king standing crowned in front of a stone palace',
          ],
          correctIndex: 1,
          explanation:
            'The seal depicts a horned figure seated in yogic posture surrounded by an elephant, tiger, rhinoceros, and water buffalo, considered a proto-Shiva motif.',
        },
        {
          question: 'Which site is globally celebrated for its 16 rock-cut cascading reservoirs and 10-symbol signboard?',
          options: ['Dholavira', 'Banawali', 'Rakhigarhi', 'Alamgirpur'],
          correctIndex: 0,
          explanation:
            'Dholavira in the Great Rann of Kutch is famous for its masterwork hydraulic water conservation system and the 10-character Indus Signboard.',
        },
      ];

  const questions = (quizQuestions && quizQuestions.length > 0) ? quizQuestions : defaultQuestions;

  const handleSelectOption = (qIdx, optIdx) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [qIdx]: optIdx,
    }));
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const totalCount = questions.length;

  let localCorrectCount = 0;
  questions.forEach((q, idx) => {
    if (selectedAnswers[idx] === q.correctIndex) {
      localCorrectCount += 1;
    }
  });

  const handleSubmitQuiz = async () => {
    if (answeredCount < totalCount) {
      setErrorMsg(isHindi ? `कृपया उत्तर जमा करने से पहले सभी ${totalCount} प्रश्नों के उत्तर दें।` : `Please answer all ${totalCount} questions before submitting.`);
      return;
    }

    setErrorMsg('');
    setSubmitting(true);

    const payload = Object.entries(selectedAnswers).map(([qIdx, optIdx]) => ({
      questionIndex: parseInt(qIdx, 10),
      selectedOptionIndex: optIdx,
    }));

    try {
      const res = await historyApi.submitPeriodQuiz(slug, payload);
      if (res?.success) {
        setSubmissionResult(res.data);
        if (onQuizCompleted) {
          onQuizCompleted(res.data);
        }
      } else {
        setSubmissionResult({
          score: localCorrectCount * 10,
          totalQuestions: totalCount,
          correctCount: localCorrectCount,
          percentage: Math.round((localCorrectCount / totalCount) * 100),
          passed: localCorrectCount >= 3,
          xpAwarded: isAuthenticated ? localCorrectCount * 10 : 0,
          authenticated: isAuthenticated,
        });
      }
      setIsSubmitted(true);
    } catch {
      setIsSubmitted(true);
      setSubmissionResult({
        score: localCorrectCount * 10,
        totalQuestions: totalCount,
        correctCount: localCorrectCount,
        percentage: Math.round((localCorrectCount / totalCount) * 100),
        passed: localCorrectCount >= 3,
        xpAwarded: isAuthenticated ? localCorrectCount * 10 : 0,
        authenticated: isAuthenticated,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
    setSubmissionResult(null);
    setErrorMsg('');
  };

  return (
    <section id="quiz" className="scroll-mt-32 space-y-8 text-left">
      {/* Section Header */}
      <div className="border-b border-white/10 pb-4">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#F5B942] font-mono font-bold mb-1">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>{isHindi ? 'इंटरएक्टिव ज्ञान परीक्षा' : 'Interactive Scholarly Assessment'}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white tracking-tight">
          {isHindi ? 'ज्ञान परीक्षा: अपनी ऐतिहासिक समझ की जांच करें' : 'Knowledge Check: Test Your Historical Mastery'}
        </h2>
        <p className="text-sm sm:text-base text-gray-400 mt-1 max-w-3xl">
          {isHindi
            ? `${periodTitle} के पुरातात्विक साक्ष्यों की अपनी समझ का मूल्यांकन करें। +50 XP अर्जित करने और अपनी प्रगति दर्ज करने के लिए उत्तर दें।`
            : `Evaluate your understanding of the ${periodTitle} archaeological record. Score 60% or higher to earn +50 XP and unlock learning accolades.`}
        </p>
      </div>

      {/* Progress & Live Score Bar */}
      <div className="p-4 rounded-xl bg-[#071526] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#F5B942]/10 border border-[#F5B942]/30 flex items-center justify-center text-[#F5B942] shrink-0 font-mono font-bold text-sm">
            {answeredCount}/{totalCount}
          </div>
          <div>
            <div className="text-xs font-mono uppercase text-gray-400">
              {isHindi ? 'प्रश्नों के उत्तर दिए गए' : 'Questions Answered'}
            </div>
            <div className="text-sm font-bold text-white">
              {answeredCount === totalCount
                ? (isHindi ? 'परिणाम जमा करने के लिए तैयार' : 'Ready to finalize results')
                : (isHindi ? `प्रश्न ${answeredCount + 1} के लिए विकल्प चुनें` : `Select an option for question ${answeredCount + 1}`)}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-lg bg-[#F5B942]/15 border border-[#F5B942]/30 text-xs font-mono font-bold text-[#F5B942] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isHindi ? 'पुरस्कार: +50 XP' : 'Reward: +50 XP'}</span>
          </div>
          {isSubmitted && (
            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-semibold text-gray-300 hover:text-white border border-white/10 flex items-center gap-1 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isHindi ? 'पुनः प्रयास करें' : 'Retry'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        {questions.map((q, qIdx) => {
          const selectedOption = selectedAnswers[qIdx];
          const hasAnswered = selectedOption !== undefined;

          return (
            <div
              key={qIdx}
              className="p-5 sm:p-6 rounded-2xl bg-[#071322] border border-white/10 hover:border-white/20 transition-all text-left space-y-4"
            >
              {/* Question Label */}
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-md bg-[#F5B942]/20 text-[#F5B942] text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                  Q{qIdx + 1}
                </span>
                <h3 className="text-base sm:text-lg font-serif font-bold text-white leading-snug">
                  {q.question || q.questionText}
                </h3>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {q.options.map((opt, optIdx) => {
                  const isSelected = selectedOption === optIdx;
                  const isCorrect = optIdx === q.correctIndex;

                  let optionStyle =
                    'bg-white/[0.02] border-white/10 hover:border-white/20 text-gray-300 hover:text-white';

                  if (hasAnswered) {
                    if (isCorrect) {
                      optionStyle =
                        'bg-emerald-500/20 border-emerald-500 text-emerald-200 font-bold shadow-[0_0_12px_rgba(16,185,129,0.3)]';
                    } else if (isSelected && !isCorrect) {
                      optionStyle =
                        'bg-rose-500/20 border-rose-500 text-rose-200 font-bold';
                    } else {
                      optionStyle = 'bg-white/[0.01] border-white/5 text-gray-500 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isSubmitted}
                      onClick={() => handleSelectOption(qIdx, optIdx)}
                      className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-between gap-3 ${optionStyle}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-mono font-bold shrink-0">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span>{opt}</span>
                      </div>
                      {hasAnswered && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                      {hasAnswered && isSelected && !isCorrect && (
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Instant Explanation Box */}
              {hasAnswered && (
                <div
                  className={`p-3.5 rounded-xl border text-xs leading-relaxed font-sans mt-2 animate-fadeIn ${
                    selectedOption === q.correctIndex
                      ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200'
                      : 'bg-amber-950/40 border-amber-500/30 text-amber-200'
                  }`}
                >
                  <div className="font-bold font-mono uppercase tracking-wider mb-0.5 flex items-center gap-1.5">
                    {selectedOption === q.correctIndex ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{isHindi ? 'पुरातात्विक स्पष्टीकरण: सही उत्तर' : 'Archaeological Clarification: Correct'}</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5 text-amber-400" />
                        <span>{isHindi ? 'पुरातात्विक स्पष्टीकरण: मुख्य निष्कर्ष' : 'Archaeological Clarification: Key Takeaway'}</span>
                      </>
                    )}
                  </div>
                  <p className="text-gray-300 mt-1">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submission Feedback & Action Area */}
      {errorMsg && (
        <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs font-semibold">
          {errorMsg}
        </div>
      )}

      {!isSubmitted ? (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-[#071629] to-[#050D18] border border-[#F5B942]/30">
          <div>
            <h4 className="text-base font-serif font-bold text-white">
              {isHindi ? 'क्या आप अपना मूल्यांकन जमा करने के लिए तैयार हैं?' : 'Ready to submit your evaluation?'}
            </h4>
            <p className="text-xs text-gray-400 mt-0.5">
              {isHindi ? `अपना स्कोर दर्ज करने और +50 XP प्राप्त करने के लिए सभी ${totalCount} प्रश्नों के उत्तर दें।` : `Answer all ${totalCount} questions to record your score and claim your +50 XP mastery reward.`}
            </p>
          </div>
          <button
            type="button"
            disabled={submitting}
            onClick={handleSubmitQuiz}
            className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-gradient-to-r from-[#F5B942] to-amber-500 hover:from-amber-400 hover:to-amber-500 text-[#050D18] font-bold text-sm shadow-[0_0_20px_rgba(245,185,66,0.4)] transition-all hover:scale-105 cursor-pointer disabled:opacity-50"
          >
            {submitting ? (isHindi ? 'मूल्यांकन हो रहा है...' : 'Evaluating...') : (isHindi ? 'उत्तर जमा करें' : 'Submit Knowledge Check')}
          </button>
        </div>
      ) : (
        <div className="p-6 sm:p-8 rounded-2xl bg-[#07172b] border border-[#F5B942] shadow-[0_0_30px_rgba(245,185,66,0.25)] space-y-4 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#F5B942]/20 text-[#F5B942] mb-2">
                <Award className="w-4 h-4" />
                <span>{isHindi ? 'ज्ञान परीक्षा संपन्न हुई' : 'Knowledge Check Completed'}</span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-white">
                {isHindi ? 'अंतिम परिणाम:' : 'Final Result:'} {submissionResult?.correctCount || localCorrectCount} / {totalCount} {isHindi ? 'सही' : 'Correct'} ({submissionResult?.percentage || Math.round((localCorrectCount / totalCount) * 100)}%)
              </h3>
            </div>
            <div className="text-center sm:text-right">
              <div className="text-3xl font-serif font-black text-[#F5B942]">
                +{submissionResult?.xpAwarded || (localCorrectCount * 10)} XP
              </div>
              <div className="text-xs font-mono text-gray-400">{isHindi ? 'दक्षता अंक' : 'Mastery Points'}</div>
            </div>
          </div>

          {/* Guest User Sign-In Notice */}
          {!isAuthenticated && (
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
              <div>
                <h4 className="text-xs font-bold font-mono uppercase text-[#F5B942] flex items-center gap-1.5">
                  <LogIn className="w-3.5 h-3.5" />
                  <span>{isHindi ? 'अतिथि आगंतुक मोड' : 'Guest Visitor Mode'}</span>
                </h4>
                <p className="text-xs text-gray-300 mt-1">
                  {isHindi
                    ? 'अपने 50 XP को सहेजने, सीखने की स्ट्रीक को ट्रैक करने और छात्र बैज अनलॉक करने के लिए अपने भारतवर्स खाते में लॉग इन करें।'
                    : 'Log in to your BharatVerse account to save your 50 XP, track learning streaks, and unlock student badges.'}
                </p>
              </div>
              <Link
                to="/login"
                className="px-4 py-1.5 rounded-lg bg-[#F5B942] text-[#050D18] text-xs font-bold whitespace-nowrap shadow hover:bg-amber-400 transition-all"
              >
                {isHindi ? 'XP सहेजने हेतु साइन इन करें' : 'Sign In to Save XP'}
              </Link>
            </div>
          )}

          {isAuthenticated && submissionResult?.repeatAttempt && (
            <p className="text-xs text-gray-400 italic">
              {isHindi
                ? 'सूचना: आपने इस युग के लिए पिछले सत्र में पहले ही XP प्राप्त कर लिया है। आपका प्रश्नोत्तरी रिकॉर्ड दर्ज कर लिया गया है।'
                : 'Note: You have already claimed XP for this epoch in a previous session. Your quiz record has been logged.'}
            </p>
          )}
        </div>
      )}
    </section>
  );
};

export default HistoricalQuizSection;
