import React, { useState } from 'react';
import {
  RotateCcw,
  Undo2,
  Flag,
  Play,
  Cpu,
  Users,
  Dices,
  Trophy,
  Sparkles,
  AlertTriangle,
  Loader2,
  Swords,
  Shield,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  MOKSHA_LADDERS,
  MOKSHA_SNAKES,
} from '../../utils/mokshaPatamConstants.js';

const MokshaPatamBoard = ({
  session,
  onMakeMove,
  onUndoMove,
  onResign,
  onNewGame,
  loading,
  isAIThinking,
}) => {
  const { isHindi } = useLanguage();
  const [currentDiceRoll, setCurrentDiceRoll] = useState(null);
  const [isRolling, setIsRolling] = useState(false);
  const [gameMode, setGameMode] = useState(session?.gameMode || 'vs-ai-medium');

  const boardState = session?.boardState || { players: {} };
  const currentTurn = session?.currentTurn || 'gold';
  const gameStatus = session?.gameStatus || 'ongoing';
  const isGameOver = ['completed', 'resigned'].includes(gameStatus);
  const moveHistory = session?.moveHistory || [];

  const goldPlayer = boardState?.players?.gold || { position: 0, laddersClimbed: 0, snakesEncountered: 0 };
  const silverPlayer = boardState?.players?.silver || { position: 0, laddersClimbed: 0, snakesEncountered: 0 };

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

        // Execute move
        onMakeMove({ diceRoll: finalValue });
      }
    }, 50);
  };

  // Build 10x10 grid squares ordered from row 9 (top, 100-91) down to row 0 (bottom, 1-10)
  const gridRows = [];
  for (let rowIdx = 9; rowIdx >= 0; rowIdx--) {
    const rowSquares = [];
    const isLeftToRight = rowIdx % 2 === 0;

    for (let colIdx = 0; colIdx < 10; colIdx++) {
      const squareNum = isLeftToRight
        ? rowIdx * 10 + colIdx + 1
        : rowIdx * 10 + (9 - colIdx) + 1;
      rowSquares.push(squareNum);
    }
    gridRows.push(rowSquares);
  }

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
                onNewGame({ gameSlug: 'moksha-patam', gameMode: 'vs-ai-medium', difficulty: 'medium' });
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                gameMode.startsWith('vs-ai')
                  ? 'bg-[#F5B942] text-black font-bold shadow'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>{isHindi ? 'बनाम ऋषि एआई' : 'vs Rishi AI'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setGameMode('local-friend');
                onNewGame({ gameSlug: 'moksha-patam', gameMode: 'local-friend' });
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                gameMode === 'local-friend'
                  ? 'bg-[#F5B942] text-black font-bold shadow'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>{isHindi ? 'पास एवं खेलें (२ साधक)' : 'Pass & Play'}</span>
            </button>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNewGame({ gameSlug: 'moksha-patam', gameMode })}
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

      {/* Main Board Arena Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8 Cols: 10x10 Vedic Grid */}
        <div className="lg:col-span-8 space-y-4">
          {/* Turn & Dice Roll Bar */}
          <div className="rounded-2xl border border-white/10 bg-[#071829] p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-4 h-4 rounded-full ${
                  currentTurn === 'gold' ? 'bg-[#F5B942]' : 'bg-slate-300'
                } ring-4 ring-white/10 animate-pulse`}
              />
              <div>
                <span className="text-sm font-bold text-white flex items-center gap-2">
                  <span>
                    {isHindi
                      ? (currentTurn === 'gold' ? 'स्वर्ण साधक की बारी' : (gameMode === 'local-friend' ? 'रजत साधक की बारी' : 'ऋषि एआई की बारी'))
                      : (currentTurn === 'gold' ? "Seeker (Gold)'s Turn" : (gameMode === 'local-friend' ? "Seeker 2 (Silver)'s Turn" : "Rishi AI's Turn (Silver)"))}
                  </span>
                  {isAIThinking && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-500/40">
                      <Loader2 className="w-2.5 h-2.5 animate-spin" />
                      {isHindi ? 'एआई पासा फेंक रहा है...' : 'AI Rolling...'}
                    </span>
                  )}
                </span>
                <span className="text-[11px] text-gray-400">
                  {isHindi
                    ? `स्वर्ण पद: ${goldPlayer.position}/100 • रजत पद: ${silverPlayer.position}/100`
                    : `Gold: Square ${goldPlayer.position}/100 • Silver: Square ${silverPlayer.position}/100`}
                </span>
              </div>
            </div>

            {/* Roll Dice Button */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={rollDiceLocal}
                disabled={isRolling || isAIThinking || isGameOver || (currentTurn !== 'gold' && gameMode.startsWith('vs-ai'))}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5B942] to-amber-500 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-xs shadow-md transition-transform hover:scale-105 cursor-pointer disabled:opacity-40"
              >
                <Dices className={`w-4 h-4 ${isRolling ? 'animate-spin' : ''}`} />
                <span>
                  {isRolling
                    ? (isHindi ? 'पासा फेंका जा रहा है...' : 'Casting Karma Die...')
                    : currentDiceRoll
                    ? `${isHindi ? 'प्राप्त अंक: ' : 'Rolled: '}${currentDiceRoll}`
                    : (isHindi ? 'पासा फेंकें' : 'Roll Dice')}
                </span>
              </button>

              {currentDiceRoll && (
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-black font-black text-xl flex items-center justify-center shadow-lg border border-white/40">
                  {currentDiceRoll}
                </div>
              )}
            </div>
          </div>

          {/* Victory Overlay */}
          {isGameOver && (
            <div className="rounded-2xl border border-[#F5B942] bg-gradient-to-r from-amber-950/80 via-[#0A2239] to-amber-950/80 p-5 text-center space-y-2 shadow-2xl">
              <Trophy className="w-8 h-8 text-[#F5B942] mx-auto animate-bounce" />
              <h3 className="text-xl font-bold text-[#F5B942] font-serif">
                {session?.winnerRole === 'gold'
                  ? (isHindi ? 'मोक्ष प्राप्त हुआ! स्वर्ण साधक ने १००वें वर्ग पर पहुंचकर जन्म-मरण चक्र को पार किया!' : 'Attained Moksha! Gold Seeker reached Square 100 and transcended Samsara!')
                  : (isHindi ? 'ऋषि एआई १००वें वर्ग पर पहुंचे! मुकाबला पूर्ण हुआ!' : 'Rishi AI achieved Liberation at Square 100!')}
              </h3>
              <p className="text-xs text-gray-300">
                +{session?.pointsAwarded || 150} XP {isHindi ? 'धरोहर प्रोफ़ाइल में दर्ज किए गए।' : 'recorded to your heritage dossier.'}
              </p>
              <button
                type="button"
                onClick={() => onNewGame({ gameSlug: 'moksha-patam', gameMode })}
                className="mt-2 inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#F5B942] hover:bg-amber-400 text-black font-bold text-xs shadow-md cursor-pointer transition-transform hover:scale-105"
              >
                <Play className="w-3.5 h-3.5 fill-black" />
                <span>{isHindi ? 'पुनः खेलें' : 'Play Again'}</span>
              </button>
            </div>
          )}

          {/* THE 10x10 MOKSHA PATAM VEDIC GRID */}
          <div className="relative mx-auto max-w-[580px] p-3 sm:p-4 rounded-3xl bg-gradient-to-b from-[#1c140d] via-[#120a05] to-[#0a0502] border-4 border-[#C89B3C] shadow-2xl">
            <div className="grid grid-cols-10 border-2 border-[#8B5A2B] rounded-xl overflow-hidden aspect-square">
              {gridRows.map((row) =>
                row.map((sqNum) => {
                  const isGoldHere = goldPlayer.position === sqNum;
                  const isSilverHere = silverPlayer.position === sqNum;
                  const isLadderBase = Boolean(MOKSHA_LADDERS[sqNum]);
                  const isSnakeHead = Boolean(MOKSHA_SNAKES[sqNum]);
                  const isMokshaSquare = sqNum === 100;

                  return (
                    <div
                      key={sqNum}
                      className={`relative flex flex-col items-center justify-between p-0.5 sm:p-1 border border-white/5 transition-all text-left ${
                        isMokshaSquare
                          ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-black font-bold ring-2 ring-white z-10'
                          : isLadderBase
                          ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/40 shadow-inner'
                          : isSnakeHead
                          ? 'bg-red-950/40 text-red-300 border-red-500/40 shadow-inner'
                          : (Math.floor((sqNum - 1) / 10) + (sqNum % 2)) % 2 === 0
                          ? 'bg-[#1b2333]/70'
                          : 'bg-[#111827]/70'
                      }`}
                    >
                      {/* Square Number */}
                      <span
                        className={`text-[8px] sm:text-[9px] font-mono leading-none ${
                          isMokshaSquare ? 'text-black font-black' : 'text-gray-400'
                        }`}
                      >
                        {sqNum}
                      </span>

                      {/* Virtue or Vice Label Indicator */}
                      {isLadderBase && (
                        <div className="flex items-center gap-0.5 text-[7px] text-emerald-400 font-bold uppercase tracking-tighter">
                          <ArrowUpRight className="w-2.5 h-2.5" />
                          <span>{MOKSHA_LADDERS[sqNum].virtue}</span>
                        </div>
                      )}

                      {isSnakeHead && (
                        <div className="flex items-center gap-0.5 text-[7px] text-red-400 font-bold uppercase tracking-tighter">
                          <ArrowDownRight className="w-2.5 h-2.5" />
                          <span>{MOKSHA_SNAKES[sqNum].vice}</span>
                        </div>
                      )}

                      {isMokshaSquare && (
                        <span className="text-[8px] sm:text-[10px] font-serif font-black text-black leading-none text-center">
                          {isHindi ? 'मोक्ष' : 'MOKSHA'}
                        </span>
                      )}

                      {/* Token Presence Indicators */}
                      <div className="flex items-center gap-1 justify-center z-20">
                        {isGoldHere && (
                          <div
                            title="Gold Seeker"
                            className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-gradient-to-r from-amber-300 to-amber-500 border border-white shadow-md ring-2 ring-amber-400/80 animate-pulse flex items-center justify-center text-[7px] font-bold text-black"
                          >
                            G
                          </div>
                        )}
                        {isSilverHere && (
                          <div
                            title="Silver Seeker / AI"
                            className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-gradient-to-r from-slate-200 to-slate-400 border border-white shadow-md ring-2 ring-blue-400/80 flex items-center justify-center text-[7px] font-bold text-black"
                          >
                            S
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Moral Guide & Move Chronicle */}
        <div className="lg:col-span-4 space-y-4">
          {/* Spiritual Meaning Card */}
          <div className="rounded-2xl border border-white/10 bg-[#071829] p-4 space-y-3">
            <h4 className="text-xs font-bold text-[#F5B942] uppercase tracking-wider flex items-center gap-2 border-b border-white/10 pb-2">
              <Sparkles className="w-3.5 h-3.5" />
              {isHindi ? 'मोक्ष पटम: कर्म एवं सद्गुण' : 'Moksha Patam Virtues & Vices'}
            </h4>
            <div className="space-y-2 text-xs text-gray-300">
              <div className="p-2 rounded-xl bg-emerald-950/30 border border-emerald-500/20 space-y-1">
                <span className="text-emerald-300 font-bold flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
                  {isHindi ? 'पुण्य सीढ़ियाँ (उत्थान):' : 'Virtue Ladders (Ascent):'}
                </span>
                <p className="text-[11px] text-gray-400">
                  {isHindi
                    ? '१२ भक्ति (->३१), २८ विद्या (->८४), ३६ दान (->४४), ५१ दया (->६७), ७१ तपस् (->९१), ८० मोक्ष आरोहण (->१००)।'
                    : '12 Bhakti (->31), 28 Vidya (->84), 36 Dana (->44), 51 Daya (->67), 71 Tapas (->91), 80 Moksha (->100).'}
                </p>
              </div>

              <div className="p-2 rounded-xl bg-red-950/30 border border-red-500/20 space-y-1">
                <span className="text-red-300 font-bold flex items-center gap-1">
                  <ArrowDownRight className="w-3.5 h-3.5 text-red-400" />
                  {isHindi ? 'पाप सर्प (पतन):' : 'Vice Snakes (Descent):'}
                </span>
                <p className="text-[11px] text-gray-400">
                  {isHindi
                    ? '४७ मोह (->२६), ५६ लोभ (->५३), ६२ मद (->१९), ८७ क्रोध (->२४), ९५ अहङ्कार (->७५), ९८ माया (->७८)।'
                    : '47 Moha (->26), 56 Lobha (->53), 62 Mada (->19), 87 Krodha (->24), 95 Ahankara (->75), 98 Maya (->78).'}
                </p>
              </div>
            </div>
          </div>

          {/* Move Chronicle */}
          <div className="rounded-2xl border border-white/10 bg-[#071829] p-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center justify-between border-b border-white/10 pb-2">
              <span className="flex items-center gap-2">
                <Swords className="w-3.5 h-3.5 text-[#F5B942]" />
                {isHindi ? 'कर्म वृत्तांत' : 'Karma Chronicle'}
              </span>
              <span className="text-[11px] text-gray-400">{moveHistory.length} moves</span>
            </h4>

            <div className="h-44 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin text-xs text-gray-300">
              {moveHistory.length === 0 ? (
                <div className="h-full flex items-center justify-center text-gray-500 italic text-center">
                  {isHindi ? 'पासा फेंककर अपनी आत्म-यात्रा आरंभ करें।' : 'Roll the karma die to begin your spiritual odyssey.'}
                </div>
              ) : (
                moveHistory.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-1.5 rounded-lg bg-white/5 border border-white/5 text-[11px] space-y-0.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 font-mono">#{m.moveNumber}</span>
                      <span className={`font-semibold ${m.playerRole === 'gold' ? 'text-amber-300' : 'text-blue-300'}`}>
                        {m.notation}
                      </span>
                    </div>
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

export default MokshaPatamBoard;
