import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Bot,
  Sparkles,
  Send,
  Loader2,
  HelpCircle,
  User,
  Trash2,
  RefreshCw,
  AlertTriangle,
  Info,
  Clock,
  KeyRound,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import questApi from '../../services/questApi';
import InteractiveChatQuiz from './InteractiveChatQuiz';
import InteractiveChatQuest from './InteractiveChatQuest';

const SUGGESTED_QUESTIONS_EN = [
  'Tell me about Chola Dynasty.',
  'Give me a quiz on Mughal Empire.',
  'Create a quest on Indian freedom struggle.',
  'Tell me five interesting facts about Konark Sun Temple.',
  'Give me a hint about the Kalinga War.',
];

const SUGGESTED_QUESTIONS_HI = [
  'चोल राजवंश के बारे में बताएं।',
  'मुग़ल साम्राज्य पर एक प्रश्नोत्तरी दें।',
  'भारतीय स्वतंत्रता संग्राम पर एक खोज बनाएं।',
  'कोणार्क सूर्य मंदिर के बारे में पांच रोचक तथ्य बताएं।',
  'कलिंग युद्ध के बारे में एक संकेत दें।',
];

// Simple safe markdown block renderer
const renderFormattedText = (rawText = '') => {
  if (!rawText) return null;

  const lines = rawText.split('\n');
  const elements = [];

  lines.forEach((line, index) => {
    const trimmed = line.trim();

    if (!trimmed) {
      elements.push(<div key={`sp-${index}`} className="h-2" />);
      return;
    }

    // Heading 3
    if (trimmed.startsWith('### ')) {
      elements.push(
        <h4 key={index} className="text-xs sm:text-sm font-bold text-[#F5B942] font-serif mt-2 mb-1">
          {trimmed.replace(/^###\s+/, '')}
        </h4>
      );
      return;
    }

    // Heading 2 / 1
    if (trimmed.startsWith('## ') || trimmed.startsWith('# ')) {
      elements.push(
        <h3 key={index} className="text-sm sm:text-base font-bold text-white font-serif mt-2.5 mb-1.5">
          {trimmed.replace(/^#+\s+/, '')}
        </h3>
      );
      return;
    }

    // Blockquote
    if (trimmed.startsWith('> ')) {
      elements.push(
        <div key={index} className="border-l-2 border-[#F5B942] pl-2.5 my-1 text-gray-300 italic text-[11px] bg-white/[0.02] py-1 rounded-r">
          {trimmed.replace(/^>\s+/, '')}
        </div>
      );
      return;
    }

    // Bullet point
    if (trimmed.startsWith('• ') || trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      const bulletContent = trimmed.replace(/^[•\-\*]\s+/, '');
      elements.push(
        <div key={index} className="flex items-start gap-1.5 my-0.5 text-gray-200">
          <span className="text-[#F5B942] shrink-0 leading-relaxed">•</span>
          <span className="flex-1 leading-relaxed">
            {formatInlineText(bulletContent)}
          </span>
        </div>
      );
      return;
    }

    // Numbered list
    const numMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
    if (numMatch) {
      elements.push(
        <div key={index} className="flex items-start gap-1.5 my-0.5 text-gray-200">
          <span className="font-mono text-[#F5B942] font-semibold text-[11px] shrink-0 min-w-[16px]">
            {numMatch[1]}.
          </span>
          <span className="flex-1 leading-relaxed">
            {formatInlineText(numMatch[2])}
          </span>
        </div>
      );
      return;
    }

    // Regular paragraph
    elements.push(
      <p key={index} className="leading-relaxed my-0.5 text-gray-200">
        {formatInlineText(trimmed)}
      </p>
    );
  });

  return <div className="space-y-0.5">{elements}</div>;
};

// Formats inline bold (**text**) and code (`text`) safely without dangerouslySetInnerHTML
const formatInlineText = (text) => {
  if (!text) return '';
  const parts = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const chunk = match[0];
    if (chunk.startsWith('**') && chunk.endsWith('**')) {
      parts.push(
        <strong key={match.index} className="text-[#F5B942] font-bold">
          {chunk.slice(2, -2)}
        </strong>
      );
    } else if (chunk.startsWith('`') && chunk.endsWith('`')) {
      parts.push(
        <code key={match.index} className="px-1 py-0.5 rounded bg-black/40 text-amber-200 font-mono text-[10px] border border-white/10">
          {chunk.slice(1, -1)}
        </code>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
};

// Extracts JSON blocks for interactive quiz/quest components
const parseMessagePayload = (content = '') => {
  if (!content) return { cleanText: '', quizData: null, questData: null };

  let quizData = null;
  let questData = null;
  let cleanText = content;

  const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[1]);
      if (parsed.type === 'quiz') {
        quizData = parsed;
        cleanText = content.replace(jsonMatch[0], '').trim();
      } else if (parsed.type === 'quest') {
        questData = parsed;
        cleanText = content.replace(jsonMatch[0], '').trim();
      }
    } catch {
      // Ignore parse errors
    }
  }

  return { cleanText, quizData, questData };
};

const AIQuestGuide = () => {
  const { isHindi } = useLanguage();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorNotice, setErrorNotice] = useState(null);
  const [lastFailedMessage, setLastFailedMessage] = useState(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [activeModel, setActiveModel] = useState('gemini-3.8-flash');
  const [missingApiKeyNotice, setMissingApiKeyNotice] = useState(false);
  const [interactionId, setInteractionId] = useState(null);
  const [isRetrying, setIsRetrying] = useState(false);

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  // Synchronous lock to guarantee zero duplicate submissions regardless of browser event queuing
  const isSubmittingRef = useRef(false);

  const defaultGreeting = useMemo(() => {
    return isHindi
      ? 'नमस्ते अन्वेषक! मैं भारतवर्ष का आधिकारिक **एआई खोज मार्गदर्शक** हूँ, जो गूगल जेमिनी एआई द्वारा संचालित है। मुझसे भारतीय राजवंशों, ऐतिहासिक स्मारकों, स्वतंत्रता संग्राम, प्राचीन विज्ञान के बारे में पूछें, या संवादात्मक प्रश्नोत्तरी और खोजों का अनुरोध करें।'
      : 'Namaste Explorer! I am your official **AI Quest Guide**, powered by Google Gemini AI. Ask me about Indian dynasties, monuments, freedom struggle, scientific achievements, or request interactive quizzes and custom quests.';
  }, [isHindi]);

  // Set comfortable initial height without internal scrollbar
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = '44px';
      textareaRef.current.style.overflowY = 'hidden';
    }
  }, []);

  // Load existing conversation on mount from backend if authenticated
  useEffect(() => {
    let isMounted = true;
    const fetchHistory = async () => {
      try {
        const res = await questApi.getQuestGuideHistory();
        if (isMounted && res && res.messages && res.messages.length > 0) {
          setMessages(
            res.messages.map((m, i) => ({
              ...m,
              id: m._id || `hist-${i}-${Date.now()}`,
              time: m.timestamp ? new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
            }))
          );
        } else if (isMounted) {
          setMessages([
            {
              id: 'initial-greeting',
              role: 'model',
              content: defaultGreeting,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
          ]);
        }
      } catch {
        if (isMounted) {
          setMessages([
            {
              id: 'initial-greeting',
              role: 'model',
              content: defaultGreeting,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
          ]);
        }
      }
    };

    fetchHistory();
    return () => {
      isMounted = false;
    };
  }, [defaultGreeting]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  // Submits a user message with strict synchronous deduplication lock
  const submitMessage = async (textToSend, isRetry = false) => {
    if (isSubmittingRef.current) return;

    const query = (textToSend !== undefined ? textToSend : input).trim();
    if (!query) return;

    // Immediately acquire lock before any asynchronous operations or re-renders
    isSubmittingRef.current = true;
    setLoading(true);
    setIsRetrying(isRetry);
    setErrorNotice(null);
    setMissingApiKeyNotice(false);

    // Clear input state and DOM immediately if not a retry
    if (!isRetry) {
      setInput('');
      if (textareaRef.current) {
        textareaRef.current.value = '';
        textareaRef.current.style.height = '44px';
        textareaRef.current.style.overflowY = 'hidden';
      }
    }

    // Append user message with deduplication protection (never duplicate on retry)
    let updatedHistory = [];
    setMessages((prev) => {
      const last = prev[prev.length - 1];

      // If retrying and the last message is already this exact user query, do not append again
      if (isRetry && last && last.role === 'user' && last.content === query) {
        updatedHistory = prev;
        return prev;
      }

      if (
        last &&
        last.role === 'user' &&
        last.content === query &&
        Date.now() - (last.timestamp || 0) < 5000
      ) {
        updatedHistory = prev;
        return prev;
      }

      const userMsgId = `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const userMsg = {
        id: userMsgId,
        role: 'user',
        content: query,
        time: timeStr,
        timestamp: Date.now(),
      };

      updatedHistory = [...prev, userMsg];
      return updatedHistory;
    });

    setLastFailedMessage(null);

    try {
      const res = await questApi.askQuestGuide(query, updatedHistory, isHindi ? 'hi' : 'en', interactionId);

      if (res && res.success && res.reply) {
        if (res.model) setActiveModel(res.model);
        if (res.interactionId) setInteractionId(res.interactionId);

        const modelMsgId = `model-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        setMessages((prev) => [
          ...prev,
          {
            id: modelMsgId,
            role: 'model',
            content: res.reply,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            provider: res.provider || 'Google Gemini AI',
            verifiedContextIncluded: res.verifiedContextIncluded,
          },
        ]);
      } else if (res && (res.errorType === 'MISSING_API_KEY' || !res.aiConfigured)) {
        setMissingApiKeyNotice(true);
        setErrorNotice(res.message);
        setLastFailedMessage(query);
      } else {
        throw new Error(res?.message || 'Failed to receive response from Gemini AI');
      }
    } catch (err) {
      console.error('[AI Quest Guide Error]:', err);
      let friendlyMessage = '';

      if (
        err.isConnectionError ||
        err.name === 'BackendConnectionError' ||
        err.message?.includes('Failed to fetch') ||
        err.message?.includes('NetworkError') ||
        err.message?.includes('ECONNREFUSED')
      ) {
        friendlyMessage = isHindi
          ? 'भारतवर्ष बैकएंड सर्वर (http://localhost:5000) से संपर्क नहीं हो सका। कृपया सुनिश्चित करें कि बैकएंड सर्वर चालू है।'
          : 'Unable to reach the BharatVerse backend at http://localhost:5000. Please ensure the backend server is running (node server.js).';
      } else if (
        err.errorType === 'MISSING_API_KEY' ||
        err.message?.includes('GEMINI_API_KEY') ||
        err.message?.includes('API key')
      ) {
        setMissingApiKeyNotice(true);
        friendlyMessage = isHindi
          ? 'Google Gemini API कुंजी कॉन्फ़िगर नहीं की गई है। कृपया backend/.env में GEMINI_API_KEY सेट करें।'
          : 'Gemini AI API key is not configured in backend/.env. Please set GEMINI_API_KEY to activate live AI responses.';
      } else if (err.errorType === 'HIGH_DEMAND' || err.message?.includes('high demand') || err.message?.includes('busy')) {
        friendlyMessage = isHindi
          ? 'Gemini इस समय अनुपलब्ध है। कृपया थोड़ी देर बाद पुनः प्रयास करें।'
          : 'Gemini is currently unavailable. Please try again shortly.';
      } else if (err.status === 502 || err.errorType === 'GEMINI_API_ERROR') {
        friendlyMessage = err.message || (isHindi ? 'Gemini इस समय अनुपलब्ध है। कृपया थोड़ी देर बाद पुनः प्रयास करें।' : 'Gemini is currently unavailable. Please try again shortly.');
      } else {
        friendlyMessage =
          err.message ||
          (isHindi
            ? 'एक अनपेक्षित त्रुटि हुई। कृपया पुनः प्रयास करें।'
            : 'An unexpected error occurred. Please try again.');
      }

      setErrorNotice(friendlyMessage);
      setLastFailedMessage(query);
    } finally {
      setLoading(false);
      setIsRetrying(false);
      isSubmittingRef.current = false;
    }
  };

  // Clear conversation
  const handleClearHistory = async () => {
    try {
      await questApi.clearQuestGuideHistory();
    } catch {
      // ignore
    }
    setMessages([
      {
        id: 'initial-greeting',
        role: 'model',
        content: defaultGreeting,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setShowClearConfirm(false);
    setInteractionId(null);
    setErrorNotice(null);
    setMissingApiKeyNotice(false);
    setLastFailedMessage(null);
  };

  // Keyboard navigation: Enter sends, Shift+Enter inserts newline
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      e.stopPropagation();
      submitMessage();
    }
  };

  // Auto-resize textarea with smooth overflow handling (no awkward internal scrollbar)
  const handleInputChange = (e) => {
    setInput(e.target.value);
    const target = e.target;
    target.style.height = 'auto';
    const scrollH = target.scrollHeight;
    const nextHeight = Math.min(Math.max(scrollH, 44), 130);
    target.style.height = `${nextHeight}px`;
    target.style.overflowY = scrollH > 130 ? 'auto' : 'hidden';
  };

  return (
    <div className="rounded-2xl border border-[#F5B942]/35 bg-[#061524] shadow-2xl p-4 sm:p-5 flex flex-col space-y-3.5 text-left relative overflow-hidden">
      {/* Top Ambient Glow */}
      <div className="absolute -top-16 -right-16 w-40 h-40 bg-[#F5B942]/10 rounded-full blur-2xl pointer-events-none" />

      {/* Header Bar */}
      <div className="flex items-start justify-between gap-3 relative z-10 border-b border-white/10 pb-3">
        <div className="flex items-center gap-3">
          {/* Avatar with Glow indicator */}
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#F5B942]/25 to-amber-600/20 border border-[#F5B942]/50 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(245,185,66,0.2)]">
            <Bot className="w-5 h-5 text-[#F5B942]" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#061524] animate-pulse" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-white font-serif tracking-tight leading-tight">
                {isHindi ? 'एआई खोज मार्गदर्शक' : 'AI Quest Guide'}
              </h3>
              <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                Live
              </span>
            </div>

            <div className="flex items-center gap-2 mt-0.5">
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-300/90 bg-[#F5B942]/10 px-2 py-0.5 rounded-full border border-[#F5B942]/30">
                <Sparkles className="w-2.5 h-2.5 text-[#F5B942]" />
                <span>{activeModel}</span>
              </span>
              <span className="text-[10px] text-gray-400 font-mono hidden md:inline">
                {isHindi ? 'ऐतिहासिक शिक्षण सहायक' : 'Educational Heritage Assistant'}
              </span>
            </div>
          </div>
        </div>

        {/* Clear Conversation Action */}
        <div className="flex items-center gap-1 shrink-0">
          {showClearConfirm ? (
            <div className="flex items-center gap-1.5 bg-red-950/80 border border-red-500/40 px-2.5 py-1 rounded-xl animate-in fade-in duration-150">
              <span className="text-[10px] text-red-200">
                {isHindi ? 'चैट मिटाएँ?' : 'Clear chat?'}
              </span>
              <button
                type="button"
                onClick={handleClearHistory}
                className="text-[10px] font-bold text-red-400 hover:text-red-300 px-1.5 py-0.5 rounded bg-red-900/60 transition-colors cursor-pointer"
              >
                {isHindi ? 'हाँ' : 'Yes'}
              </button>
              <button
                type="button"
                onClick={() => setShowClearConfirm(false)}
                className="text-[10px] text-gray-400 hover:text-white px-1 transition-colors cursor-pointer"
              >
                {isHindi ? 'नहीं' : 'No'}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowClearConfirm(true)}
              title={isHindi ? 'बातचीत साफ करें' : 'Clear conversation'}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Missing API Key Guidance Banner */}
      {missingApiKeyNotice && (
        <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/40 text-xs text-amber-200 space-y-2 text-left animate-in fade-in">
          <div className="flex items-start gap-2">
            <KeyRound className="w-4 h-4 text-[#F5B942] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-white">
                {isHindi ? 'Google Gemini API कुंजी आवश्यक है' : 'Google Gemini API Key Required'}
              </p>
              <p className="text-[11px] text-gray-300 mt-0.5">
                {isHindi
                  ? 'लाइव एआई उत्तर प्राप्त करने के लिए backend/.env में GEMINI_API_KEY सेट करें।'
                  : 'To activate live Gemini AI answers, please configure your GEMINI_API_KEY in backend/.env.'}
              </p>
            </div>
          </div>

          <div className="text-[10px] font-mono bg-black/40 p-2 rounded border border-white/10 text-gray-300 space-y-0.5">
            <div>1. Open <span className="text-[#F5B942]">backend/.env</span></div>
            <div>2. Add <span className="text-emerald-300">GEMINI_API_KEY=your_gemini_api_key</span></div>
            <div>3. Optionally set <span className="text-emerald-300">GEMINI_MODEL=gemini-3.8-flash</span></div>
            <div>4. Restart backend server</div>
          </div>
        </div>
      )}

      {/* Suggested Questions Section */}
      <div className="space-y-1.5 pt-0.5">
        <p className="text-[11px] font-semibold text-[#F5B942] uppercase tracking-wider flex items-center gap-1">
          <HelpCircle className="w-3 h-3 text-[#F5B942]" />
          <span>{isHindi ? 'सुझाए गए प्रश्न' : 'Suggested Inquiries'}</span>
        </p>

        <div className="flex flex-wrap gap-1.5">
          {(isHindi ? SUGGESTED_QUESTIONS_HI : SUGGESTED_QUESTIONS_EN).map((q, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => submitMessage(q)}
              disabled={loading}
              className="text-left text-xs text-gray-300 hover:text-white bg-white/5 hover:bg-[#F5B942]/15 hover:border-[#F5B942]/50 border border-white/10 px-2.5 py-1.5 rounded-lg transition-all duration-150 cursor-pointer disabled:opacity-50 line-clamp-1 shadow-sm"
            >
              • {q}
            </button>
          ))}
        </div>
      </div>

      {/* Conversation Messages Container */}
      <div className="h-64 sm:h-72 overflow-y-auto pr-1 space-y-3 text-xs border border-white/10 rounded-xl p-3 sm:p-4 bg-[#040D18]/90 shadow-inner scrollbar-thin">
        {messages.map((m) => {
          const isUser = m.role === 'user';
          const { cleanText, quizData, questData } = !isUser
            ? parseMessagePayload(m.content)
            : { cleanText: m.content, quizData: null, questData: null };

          return (
            <div
              key={m.id || m._id || `${m.role}-${m.time}-${m.content?.slice(0, 10)}`}
              className={`flex gap-2.5 ${isUser ? 'justify-end' : 'justify-start'} animate-in fade-in duration-200`}
            >
              {!isUser && (
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#F5B942]/20 to-amber-600/15 border border-[#F5B942]/40 flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  <Bot className="w-4 h-4 text-[#F5B942]" />
                </div>
              )}

              <div
                className={`max-w-[88%] sm:max-w-[82%] rounded-2xl p-3 sm:p-3.5 leading-relaxed shadow-md ${
                  isUser
                    ? 'bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] font-medium rounded-tr-none shadow-[0_4px_16px_rgba(245,185,66,0.18)]'
                    : 'bg-[#06182B] text-gray-200 border border-white/10 rounded-tl-none'
                }`}
              >
                {/* Content Render */}
                {isUser ? (
                  <p className="whitespace-pre-wrap">{m.content}</p>
                ) : (
                  <div>
                    {renderFormattedText(cleanText)}
                    {quizData && <InteractiveChatQuiz quizData={quizData} isHindi={isHindi} />}
                    {questData && <InteractiveChatQuest questData={questData} isHindi={isHindi} />}
                  </div>
                )}

                {/* Footer with Timestamp and Verified Badge */}
                <div
                  className={`flex items-center justify-between gap-2 mt-1.5 pt-1 border-t text-[10px] ${
                    isUser
                      ? 'border-black/10 text-black/60'
                      : 'border-white/5 text-gray-500'
                  }`}
                >
                  <div className="flex items-center gap-1">
                    {!isUser && m.verifiedContextIncluded && (
                      <span className="text-[9px] text-[#F5B942] font-semibold">
                        ✓ {isHindi ? 'सत्यापित अभिलेख' : 'Verified Record'}
                      </span>
                    )}
                  </div>
                  {m.time && (
                    <span className="flex items-center gap-0.5 font-mono">
                      <Clock className="w-2.5 h-2.5" />
                      <span>{m.time}</span>
                    </span>
                  )}
                </div>
              </div>

              {isUser && (
                <div className="w-7 h-7 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0 mt-0.5 shadow-sm text-gray-200">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {/* Loading Indicator */}
        {loading && (
          <div className="flex items-center gap-2.5 text-xs text-[#F5B942] pl-1 py-1.5 animate-pulse bg-white/5 rounded-xl px-3 border border-[#F5B942]/20 shadow-sm">
            <div className="w-7 h-7 rounded-lg bg-[#F5B942]/15 border border-[#F5B942]/40 flex items-center justify-center shrink-0">
              <Loader2 className="w-4 h-4 animate-spin text-[#F5B942]" />
            </div>
            <div className="flex flex-col text-gray-300">
              <span className="font-semibold text-white">
                {isRetrying
                  ? (isHindi
                      ? 'एआई खोज मार्गदर्शक व्यस्त है। पुनः प्रयास किया जा रहा है...'
                      : 'AI Quest Guide is temporarily busy. Retrying...')
                  : (isHindi
                      ? 'एआई खोज मार्गदर्शक विचार कर रहा है...'
                      : 'AI Quest Guide is thinking...')}
              </span>
              <span className="text-[10px] text-amber-300/80">
                {isHindi
                  ? 'जेमिनी 3.8 फ़्लैश द्वारा उत्तर तैयार किया जा रहा है...'
                  : 'Preparing response via Gemini 3.8 Flash...'}
              </span>
            </div>
          </div>
        )}

        {/* Error Notice Card with Single-Click Retry (Preserves user message without duplicate) */}
        {errorNotice && !loading && (
          <div className="p-3 rounded-xl bg-red-950/70 border border-red-500/40 flex items-start justify-between gap-2 text-xs text-red-200">
            <div className="flex items-start gap-2 min-w-0">
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <p className="leading-snug">{errorNotice}</p>
            </div>
            {lastFailedMessage && (
              <button
                type="button"
                onClick={() => submitMessage(lastFailedMessage, true)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-900/80 hover:bg-red-800 text-white font-semibold text-[11px] shrink-0 transition-colors cursor-pointer border border-red-400/30"
              >
                <RefreshCw className="w-3 h-3" />
                <span>{isHindi ? 'पुनः प्रयास' : 'Retry'}</span>
              </button>
            )}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitMessage();
        }}
        className="flex items-end gap-2 pt-1 relative z-10 w-full"
      >
        <div className="flex-1 relative rounded-xl bg-[#030914] border border-white/15 focus-within:border-[#F5B942] focus-within:ring-1 focus-within:ring-[#F5B942] transition-colors shadow-inner flex items-center">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            rows={1}
            placeholder={
              isHindi
                ? 'कोई ऐतिहासिक प्रश्न पूछें... (भेजने के लिए Enter दबाएं)'
                : 'Ask any historical question... (Press Enter to send)'
            }
            disabled={loading}
            className="w-full px-3.5 py-2.5 text-xs bg-transparent text-white placeholder-gray-500 outline-none resize-none leading-relaxed min-h-[44px] max-h-[130px] overflow-hidden"
          />
        </div>

        <button
          type="button"
          onClick={() => submitMessage()}
          disabled={loading || !input.trim()}
          title={isHindi ? 'संदेश भेजें' : 'Send Message'}
          className="h-[44px] w-[44px] rounded-xl bg-gradient-to-r from-[#F5B942] to-[#E9A52D] text-[#050D18] hover:shadow-[0_0_15px_rgba(245,185,66,0.35)] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0 flex items-center justify-center"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
        </button>
      </form>
    </div>
  );
};

export default AIQuestGuide;
