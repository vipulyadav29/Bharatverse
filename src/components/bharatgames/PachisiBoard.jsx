import React, { useState, useMemo } from 'react';
import {
  RotateCcw,
  Undo2,
  Flag,
  Play,
  Cpu,
  Users,
  Dices,
  Trophy,
  Shield,
  Loader2,
  Swords,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { SAFE_SQUARES } from '../../utils/pachisiEngineConstants.js';

const COLOR_CONFIG = {
  red: {
    name: 'Red (Lal)',
    nameHi: 'लाल सेना',
    badge: 'bg-red-500/20 text-red-300 border-red-500/40',
    tokenBg: 'bg-gradient-to-br from-red-500 to-red-700 text-white border-2 border-red-200 ring-2 ring-red-400/50',
    dot: 'bg-red-500',
    armBg: 'bg-red-950/20 border-red-500/30',
  },
  green: {
    name: 'Green (Hara)',
    nameHi: 'हरी सेना',
    badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    tokenBg: 'bg-gradient-to-br from-emerald-500 to-emerald-700 text-white border-2 border-emerald-200 ring-2 ring-emerald-400/50',
    dot: 'bg-emerald-500',
    armBg: 'bg-emerald-950/20 border-emerald-500/30',
  },
  yellow: {
    name: 'Yellow (Pila)',
    nameHi: 'पीली सेना',
    badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    tokenBg: 'bg-gradient-to-br from-amber-400 to-amber-600 text-black border-2 border-amber-200 ring-2 ring-amber-300/50',
    dot: 'bg-amber-400',
    armBg: 'bg-amber-950/20 border-amber-500/30',
  },
  black: {
    name: 'Black (Kala)',
    nameHi: 'श्याम सेना',
    badge: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
    tokenBg: 'bg-gradient-to-br from-blue-600 to-blue-900 text-white border-2 border-blue-200 ring-2 ring-blue-400/50',
    dot: 'bg-blue-500',
    armBg: 'bg-blue-950/20 border-blue-500/30',
  },
};

const PachisiBoard = ({
  session,
  onMakeMove,
  onUndoMove,
  onResign,
  onNewGame,
  loading,
  isAIThinking,
}) => {
  const { isHindi } = useLanguage();
  const [currentDiceRoll, setCurrentDiceRoll] = useState(session?.boardState?.lastDiceRoll?.value || null);
  const [isRolling, setIsRolling] = useState(false);
  const [gameMode, setGameMode] = useState(session?.gameMode || 'vs-ai-medium');

  const boardState = session?.boardState || { players: {}, activeColors: ['red', 'green'] };
  const currentTurn = session?.currentTurn || 'red';
  const gameStatus = session?.gameStatus || 'ongoing';
  const isGameOver = ['completed', 'resigned'].includes(gameStatus);
  const moveHistory = session?.moveHistory || [];

  const redPlayer = boardState?.players?.red || { tokens: [], homeCount: 0 };
  const greenPlayer = boardState?.players?.green || { tokens: [], homeCount: 0 };

  // Calculate movable tokens for current player given currentDiceRoll
  const eligibleTokens = useMemo(() => {
    if (!currentDiceRoll || isGameOver) return [];
    const playerTokens = boardState?.players?.[currentTurn]?.tokens || [];
    return playerTokens.filter((token) => {
      if (token.state === 'home') return false;
      if (token.state === 'base') {
        return currentDiceRoll === 6 || currentDiceRoll === 1;
      }
      if (token.state === 'board') {
        return token.step + currentDiceRoll <= 73;
      }
      return false;
    });
  }, [currentDiceRoll, currentTurn, boardState, isGameOver]);

  const rollDiceLocal = () => {
    if (loading || isAIThinking || isGameOver || isRolling) return;
    setIsRolling(true);

    let rollCount = 0;
    const interval = setInterval(() => {
      setCurrentDiceRoll(Math.floor(Math.random() * 6) + 1);
      rollCount++;
      if (rollCount >= 8) {
        clearInterval(interval);
        const finalValue = Math.floor(Math.random() * 6) + 1;
        setCurrentDiceRoll(finalValue);
        setIsRolling(false);
      }
    }, 50);
  };

  const handleTokenSelect = (tokenId, color) => {
    if (color !== currentTurn || loading || isAIThinking || isGameOver) return;
    if (!currentDiceRoll) {
      rollDiceLocal();
      return;
    }

    const token = boardState?.players?.[color]?.tokens?.find((t) => t.id === tokenId);
    if (!token) return;

    let action = 'move';
    if (token.state === 'base') {
      if (currentDiceRoll !== 6 && currentDiceRoll !== 1) return;
      action = 'spawn';
    } else if (token.step + currentDiceRoll === 73) {
      action = 'home';
    }

    onMakeMove({
      move: { tokenId, action },
      diceRoll: currentDiceRoll,
    });

    setCurrentDiceRoll(null);
  };

  // Skip turn if rolled and no tokens can move
  const handlePassTurn = () => {
    if (!currentDiceRoll || eligibleTokens.length > 0 || isGameOver) return;
    // Advance turn to next color
    const colors = boardState.activeColors || ['red', 'green'];
    const nextIdx = (colors.indexOf(currentTurn) + 1) % colors.length;
    const nextRole = colors[nextIdx];

    onMakeMove({
      move: { tokenId: 0, action: 'pass' },
      diceRoll: currentDiceRoll,
    });
    setCurrentDiceRoll(null);
  };

  return (
    <div className="space-y-6 text-left">
      {/* Top Header & Mode Controls */}
      <div className="rounded-2xl border border-white/10 bg-[#071829] p-4 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
            {isHindi ? 'खेल मोड:' : 'Game Mode:'}
          </span>

          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
            <button
              type="button"
              onClick={() => {
                setGameMode('vs-ai-medium');
                onNewGame({ gameSlug: 'pachisi', gameMode: 'vs-ai-medium', difficulty: 'medium' });
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                gameMode.startsWith('vs-ai')
                  ? 'bg-[#F5B942] text-black font-bold shadow'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>{isHindi ? 'बनाम चाणक्य एआई' : 'vs AI'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setGameMode('local-friend');
                onNewGame({ gameSlug: 'pachisi', gameMode: 'local-friend' });
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                gameMode === 'local-friend'
                  ? 'bg-[#F5B942] text-black font-bold shadow'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>{isHindi ? 'पास एवं खेलें (२ खिलाड़ी)' : 'Pass & Play'}</span>
            </button>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNewGame({ gameSlug: 'pachisi', gameMode })}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold border border-white/10 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#F5B942]" />
            <span>{isHindi ? 'पुनः आरंभ करें' : 'Restart'}</span>
          </button>

          <button
            type="button"
            onClick={onUndoMove}
            disabled={moveHistory.length === 0 || loading || isGameOver}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 disabled:opacity-40 text-white text-xs font-semibold border border-white/10 cursor-pointer"
          >
            <Undo2 className="w-3.5 h-3.5" />
            <span>{isHindi ? 'पूर्ववत करें' : 'Undo'}</span>
          </button>

          <button
            type="button"
            onClick={onResign}
            disabled={isGameOver}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-900/30 hover:bg-red-900/50 text-red-300 text-xs font-semibold border border-red-500/30 cursor-pointer disabled:opacity-40"
          >
            <Flag className="w-3.5 h-3.5" />
            <span>{isHindi ? 'हार स्वीकार करें' : 'Resign'}</span>
          </button>
        </div>
      </div>

      {/* Main Game Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8 Cols: Cross Board & Trays */}
        <div className="lg:col-span-8 space-y-4">
          {/* Active Turn & Dice Rolling Banner */}
          <div className="rounded-2xl border border-white/10 bg-[#071829] p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-4 h-4 rounded-full ${COLOR_CONFIG[currentTurn]?.dot || 'bg-red-500'} ring-4 ring-white/10 animate-pulse`}
              />
              <div>
                <span className="text-sm font-bold text-white flex items-center gap-2">
                  <span>
                    {isHindi
                      ? (currentTurn === 'red' ? 'लाल सेना की बारी' : 'हरी सेना की बारी')
                      : (currentTurn === 'red' ? "Red Army's Turn" : (gameMode === 'local-friend' ? "Green Army's Turn" : "AI Opponent's Turn (Green)"))}
                  </span>
                  {isAIThinking && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-500/40">
                      <Loader2 className="w-2.5 h-2.5 animate-spin" />
                      {isHindi ? 'एआई विचार कर रहा है...' : 'AI Rolling...'}
                    </span>
                  )}
                </span>
                <span className="text-[11px] text-gray-400">
                  {currentDiceRoll
                    ? `${eligibleTokens.length} ${isHindi ? 'गोटियाँ चलने योग्य' : 'movable token(s)'}`
                    : (isHindi ? 'पासा फेंककर चाल चलें' : 'Roll cowrie shells to move')}
                </span>
              </div>
            </div>

            {/* Cowrie / Dice Roll Controls */}
            <div className="flex items-center gap-3">
              {currentDiceRoll && eligibleTokens.length === 0 && !isRolling && !isAIThinking && (
                <button
                  type="button"
                  onClick={handlePassTurn}
                  className="px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400 text-amber-300 text-xs font-bold hover:bg-amber-500/30 cursor-pointer"
                >
                  {isHindi ? 'कोई चाल नहीं (बारी छोड़ें)' : 'No moves (Pass)'}
                </button>
              )}

              <button
                type="button"
                onClick={rollDiceLocal}
                disabled={isRolling || isAIThinking || isGameOver || (currentTurn !== 'red' && gameMode.startsWith('vs-ai'))}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5B942] to-amber-500 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-xs shadow-md transition-transform hover:scale-105 cursor-pointer disabled:opacity-40"
              >
                <Dices className={`w-4 h-4 ${isRolling ? 'animate-spin' : ''}`} />
                <span>
                  {isRolling
                    ? (isHindi ? 'कौड़ियाँ फेंकी जा रही हैं...' : 'Casting Cowries...')
                    : currentDiceRoll
                    ? `${isHindi ? 'प्राप्त अंक: ' : 'Rolled: '}${currentDiceRoll}`
                    : (isHindi ? 'कौड़ी / पासा फेंकें' : 'Roll Cowries')}
                </span>
              </button>

              {currentDiceRoll && (
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-black font-black text-xl flex items-center justify-center shadow-lg border border-white/40 animate-in zoom-in-75 duration-200">
                  {currentDiceRoll}
                </div>
              )}
            </div>
          </div>

          {/* Victory Banner */}
          {isGameOver && (
            <div className="rounded-2xl border border-[#F5B942] bg-gradient-to-r from-amber-950/80 via-[#0A2239] to-amber-950/80 p-5 text-center space-y-2 shadow-2xl">
              <Trophy className="w-8 h-8 text-[#F5B942] mx-auto animate-bounce" />
              <h3 className="text-xl font-bold text-[#F5B942] font-serif">
                {session?.winnerRole === 'red'
                  ? (isHindi ? 'विजय! लाल सेना ने सभी गोटियों को चार कोणी पहुँचाया!' : 'Victory! Red Army Guided All Gotis Home!')
                  : (isHindi ? 'हरी सेना की सभी गोटियाँ घर पहुँच गईं!' : 'Green Army Escorted All Gotis Home!')}
              </h3>
              <p className="text-xs text-gray-300">
                +{session?.pointsAwarded || 120} XP {isHindi ? 'धरोहर प्रोफ़ाइल में जोड़े गए।' : 'recorded to your heritage dossier.'}
              </p>
              <button
                type="button"
                onClick={() => onNewGame({ gameSlug: 'pachisi', gameMode })}
                className="mt-2 inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#F5B942] hover:bg-amber-400 text-black font-bold text-xs shadow-md cursor-pointer transition-transform hover:scale-105"
              >
                <Play className="w-3.5 h-3.5 fill-black" />
                <span>{isHindi ? 'अगला मुकाबला खेलें' : 'Play Next Match'}</span>
              </button>
            </div>
          )}

          {/* AUTHENTIC CRUCIFORM PACHISI BOARD CONTAINER */}
          <div className="relative mx-auto max-w-[580px] p-4 sm:p-6 rounded-3xl bg-gradient-to-b from-[#2a170e] via-[#1c0f08] to-[#120804] border-4 border-[#C89B3C] shadow-2xl space-y-4">
            {/* Center Sanctuary & Player Camps */}
            <div className="grid grid-cols-2 gap-4">
              {/* Red Camp (South) */}
              <div className="p-3.5 rounded-2xl bg-red-950/40 border border-red-500/30 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-red-300">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                    {isHindi ? 'लाल शिविर (खिलाड़ी १)' : 'Red Camp (P1)'}
                  </span>
                  <span>{isHindi ? 'गृह: ' : 'Home: '}{redPlayer.homeCount || 0}/4</span>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {redPlayer.tokens?.map((tok) => {
                    const isMovable = currentTurn === 'red' && eligibleTokens.some((t) => t.id === tok.id);
                    return (
                      <button
                        key={tok.id}
                        type="button"
                        onClick={() => handleTokenSelect(tok.id, 'red')}
                        className={`w-10 h-10 rounded-full flex flex-col items-center justify-center font-bold text-xs transition-all shadow-md cursor-pointer ${
                          tok.state === 'home'
                            ? 'bg-amber-400 text-black border-2 border-white'
                            : isMovable
                            ? 'bg-red-500 text-white border-2 border-yellow-300 ring-4 ring-yellow-400/80 scale-105 animate-bounce'
                            : tok.state === 'board'
                            ? 'bg-red-500 text-white border-2 border-red-200'
                            : 'bg-red-900/60 text-red-200 border border-red-500/30'
                        }`}
                      >
                        <span className="text-[10px]">G{tok.id + 1}</span>
                        <span className="text-[8px] leading-none">
                          {tok.state === 'home' ? '✓' : tok.state === 'board' ? `s${tok.step}` : 'base'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Green Camp (West) */}
              <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-emerald-300">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    {isHindi ? 'हरी सेना' : 'Green Camp'}
                  </span>
                  <span>{isHindi ? 'गृह: ' : 'Home: '}{greenPlayer.homeCount || 0}/4</span>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {greenPlayer.tokens?.map((tok) => {
                    const isMovable = currentTurn === 'green' && eligibleTokens.some((t) => t.id === tok.id);
                    return (
                      <button
                        key={tok.id}
                        type="button"
                        onClick={() => handleTokenSelect(tok.id, 'green')}
                        disabled={gameMode.startsWith('vs-ai') && currentTurn !== 'green'}
                        className={`w-10 h-10 rounded-full flex flex-col items-center justify-center font-bold text-xs transition-all shadow-md ${
                          tok.state === 'home'
                            ? 'bg-amber-400 text-black border-2 border-white'
                            : isMovable && gameMode === 'local-friend'
                            ? 'bg-emerald-500 text-white border-2 border-yellow-300 ring-4 ring-yellow-400/80 scale-105 animate-bounce cursor-pointer'
                            : tok.state === 'board'
                            ? 'bg-emerald-500 text-white border-2 border-emerald-200'
                            : 'bg-emerald-900/60 text-emerald-200 border border-emerald-500/30'
                        }`}
                      >
                        <span className="text-[10px]">G{tok.id + 1}</span>
                        <span className="text-[8px] leading-none">
                          {tok.state === 'home' ? '✓' : tok.state === 'board' ? `s${tok.step}` : 'base'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* CRUCIFORM BOARD 68-TRACK CIRCUIT RIBBON WITH CASTLE HAVENS */}
            <div className="p-4 rounded-2xl bg-black/60 border border-white/10 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1 font-semibold text-[#F5B942]">
                  <Shield className="w-3.5 h-3.5" />
                  {isHindi ? 'सुरक्षित दुर्ग वर्ग (X): ०, ११, १७, २८, ३४, ४५, ५१, ६२' : 'Safe Castle Squares (X): 0, 11, 17, 28, 34, 45, 51, 62'}
                </span>
                <span className="text-gray-400">{isHindi ? 'परिक्रमा: ६८ पद' : 'Circuit: 68 Steps'}</span>
              </div>

              {/* Track Cells Grid */}
              <div className="grid grid-cols-6 sm:grid-cols-12 gap-1 text-center">
                {Array.from({ length: 34 }).map((_, idx) => {
                  const isCastle = SAFE_SQUARES.includes(idx);
                  const redOnSquare = redPlayer.tokens?.find((t) => t.state === 'board' && t.trackPos === idx);
                  const greenOnSquare = greenPlayer.tokens?.find((t) => t.state === 'board' && t.trackPos === idx);

                  return (
                    <div
                      key={idx}
                      className={`p-1 rounded-lg border text-[10px] font-mono flex flex-col items-center justify-center h-11 transition-colors ${
                        isCastle
                          ? 'bg-amber-500/25 border-amber-400 text-amber-300 font-bold shadow'
                          : 'bg-white/5 border-white/10 text-gray-400'
                      }`}
                    >
                      <span className="text-[9px] leading-none">{isCastle ? `X ${idx}` : idx}</span>
                      <div className="flex items-center gap-1 mt-0.5">
                        {redOnSquare && <span className="w-2.5 h-2.5 rounded-full bg-red-500 ring-1 ring-white" title="Red Goti" />}
                        {greenOnSquare && <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-1 ring-white" title="Green Goti" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-6 sm:grid-cols-12 gap-1 text-center pt-1 border-t border-white/10">
                {Array.from({ length: 34 }).map((_, i) => {
                  const idx = 34 + i;
                  const isCastle = SAFE_SQUARES.includes(idx);
                  const redOnSquare = redPlayer.tokens?.find((t) => t.state === 'board' && t.trackPos === idx);
                  const greenOnSquare = greenPlayer.tokens?.find((t) => t.state === 'board' && t.trackPos === idx);

                  return (
                    <div
                      key={idx}
                      className={`p-1 rounded-lg border text-[10px] font-mono flex flex-col items-center justify-center h-11 transition-colors ${
                        isCastle
                          ? 'bg-amber-500/25 border-amber-400 text-amber-300 font-bold shadow'
                          : 'bg-white/5 border-white/10 text-gray-400'
                      }`}
                    >
                      <span className="text-[9px] leading-none">{isCastle ? `X ${idx}` : idx}</span>
                      <div className="flex items-center gap-1 mt-0.5">
                        {redOnSquare && <span className="w-2.5 h-2.5 rounded-full bg-red-500 ring-1 ring-white" title="Red Goti" />}
                        {greenOnSquare && <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-1 ring-white" title="Green Goti" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Battle Chronicle & Rules */}
        <div className="lg:col-span-4 space-y-4">
          {/* Pachisi Rules Guide */}
          <div className="rounded-2xl border border-white/10 bg-[#071829] p-4 space-y-3">
            <h4 className="text-xs font-bold text-[#F5B942] uppercase tracking-wider flex items-center gap-2 border-b border-white/10 pb-2">
              <Dices className="w-3.5 h-3.5" />
              {isHindi ? 'पचीसी के प्रामाणिक नियम' : 'Authentic Pachisi Rules'}
            </h4>
            <div className="space-y-2 text-xs text-gray-300">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                <strong className="text-amber-300">{isHindi ? '१. अनुग्रह अंक (१ या ६):' : '1. Grace Rolls (1 or 6):'}</strong>
                <p className="text-[11px] text-gray-400 mt-0.5">
                  {isHindi
                    ? 'चार कोणी आधार से गोटी को बाहर निकालने के लिए १ या ६ आवश्यक है।'
                    : 'Required to deploy a new token from Char Koni base onto starting track.'}
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                <strong className="text-amber-300">{isHindi ? '२. सुरक्षित दुर्ग वर्ग (X):' : '2. Castle Havens (X):'}</strong>
                <p className="text-[11px] text-gray-400 mt-0.5">
                  {isHindi
                    ? 'दुर्ग चिन्हित वर्गों पर स्थित गोटियों को बंदी नहीं बनाया जा सकता।'
                    : 'Tokens resting on castle squares marked with X enjoy complete capture immunity.'}
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                <strong className="text-amber-300">{isHindi ? '३. गोटी बंदी (कटाई):' : '3. Capture & Banishing:'}</strong>
                <p className="text-[11px] text-gray-400 mt-0.5">
                  {isHindi
                    ? 'असुरक्षित वर्ग पर प्रतिद्वंद्वी की गोटी पर उतरने से वह पुनः आधार भेज दी जाती है।'
                    : 'Landing on an opponent token on an unsafe square captures it back to base!'}
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                <strong className="text-amber-300">{isHindi ? '४. गृह चार कोणी विजय:' : '4. Home Victory:'}</strong>
                <p className="text-[11px] text-gray-400 mt-0.5">
                  {isHindi
                    ? '६८ पदों की परिक्रमा पूरी कर सभी ४ गोटियों को केंद्र पहुँचाने वाला विजयी होता है।'
                    : 'First player to guide all 4 pawns home through their colored arm wins!'}
                </p>
              </div>
            </div>
          </div>

          {/* Battle Chronicle Ledger */}
          <div className="rounded-2xl border border-white/10 bg-[#071829] p-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center justify-between border-b border-white/10 pb-2">
              <span className="flex items-center gap-2">
                <Swords className="w-3.5 h-3.5 text-[#F5B942]" />
                {isHindi ? 'रण-वृत्तांत' : 'Battle Chronicle'}
              </span>
              <span className="text-[11px] text-gray-400">{moveHistory.length} moves</span>
            </h4>

            <div className="h-44 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin text-xs text-gray-300">
              {moveHistory.length === 0 ? (
                <div className="h-full flex items-center justify-center text-gray-500 italic text-center">
                  {isHindi ? 'कौड़ी फेंककर पहला कदम बढ़ाएं।' : 'Cast cowrie shells to begin the journey.'}
                </div>
              ) : (
                moveHistory.map((m, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-1.5 rounded-lg bg-white/5 border border-white/5 text-[11px]"
                  >
                    <span className="text-gray-400 font-mono">#{m.moveNumber}</span>
                    <span className={`font-semibold ${m.playerRole === 'red' ? 'text-red-300' : 'text-emerald-300'}`}>
                      {m.notation}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PachisiBoard;
