import React, { useState, useMemo } from 'react';
import {
  RotateCcw,
  Undo2,
  Flag,
  Play,
  Cpu,
  Users,
  Radio,
  Trophy,
  AlertTriangle,
  Crown,
  Swords,
  Loader2,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

// Piece glyphs and traditional Sanskrit labels
const PIECE_SYMBOLS = {
  Raja: { symbol: '♚', sanskrit: 'राजा', label: 'King' },
  Mantri: { symbol: '♛', sanskrit: 'मन्त्री', label: 'Minister' },
  Ratha: { symbol: '♜', sanskrit: 'रथ', label: 'Chariot' },
  Gaja: { symbol: '♝', sanskrit: 'गज', label: 'Elephant' },
  Ashva: { symbol: '♞', sanskrit: 'अश्व', label: 'Horse' },
  Turanga: { symbol: '♞', sanskrit: 'तुरङ्ग', label: 'Horse' },
  Padati: { symbol: '♟', sanskrit: 'पदाति', label: 'Soldier' },
};

// Check if square is inside board
const isInside = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;

// Client-side legal moves calculator for snappy instant highlighting
const computeClientLegalMoves = (board, r, c) => {
  const piece = board?.[r]?.[c];
  if (!piece) return [];
  const moves = [];
  const { type, color } = piece;
  const oppColor = color === 'white' ? 'black' : 'white';

  const checkSquare = (tr, tc) => {
    if (!isInside(tr, tc)) return false;
    const target = board[tr][tc];
    if (!target) {
      moves.push({ r: tr, c: tc, isCapture: false });
      return true;
    }
    if (target.color === oppColor) {
      moves.push({ r: tr, c: tc, isCapture: true });
      return false;
    }
    return false;
  };

  switch (type) {
    case 'Raja':
      [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],           [0, 1],
        [1, -1],  [1, 0],  [1, 1],
      ].forEach(([dr, dc]) => checkSquare(r + dr, c + dc));
      break;

    case 'Mantri':
      [
        [-1, -1], [-1, 1],
        [1, -1],  [1, 1],
      ].forEach(([dr, dc]) => checkSquare(r + dr, c + dc));
      break;

    case 'Ratha':
      [
        [-1, 0], [1, 0], [0, -1], [0, 1],
      ].forEach(([dr, dc]) => {
        let step = 1;
        while (true) {
          const nr = r + dr * step;
          const nc = c + dc * step;
          if (!isInside(nr, nc)) break;
          const target = board[nr][nc];
          if (!target) {
            moves.push({ r: nr, c: nc, isCapture: false });
            step++;
          } else {
            if (target.color === oppColor) {
              moves.push({ r: nr, c: nc, isCapture: true });
            }
            break;
          }
        }
      });
      break;

    case 'Gaja':
      // Elephant jumps 2 squares diagonally in traditional Chaturanga
      [
        [-2, -2], [-2, 2],
        [2, -2],  [2, 2],
      ].forEach(([dr, dc]) => checkSquare(r + dr, c + dc));
      break;

    case 'Ashva':
    case 'Turanga':
      [
        [-2, -1], [-2, 1],
        [-1, -2], [-1, 2],
        [1, -2],  [1, 2],
        [2, -1],  [2, 1],
      ].forEach(([dr, dc]) => checkSquare(r + dr, c + dc));
      break;

    case 'Padati': {
      const fDir = color === 'white' ? -1 : 1;
      const fRow = r + fDir;
      if (isInside(fRow, c) && !board[fRow][c]) {
        moves.push({ r: fRow, c, isCapture: false });
      }
      [-1, 1].forEach((dc) => {
        const capC = c + dc;
        if (isInside(fRow, capC) && board[fRow][capC]?.color === oppColor) {
          moves.push({ r: fRow, c: capC, isCapture: true });
        }
      });
      break;
    }
  }

  return moves;
};

const ChaturangaBoard = ({
  session,
  onMakeMove,
  onUndoMove,
  onResign,
  onNewGame,
  loading,
  isAIThinking,
}) => {
  const { isHindi } = useLanguage();
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [gameMode, setGameMode] = useState(session?.gameMode || 'vs-ai-medium');
  const [difficulty, setDifficulty] = useState(session?.difficulty || 'medium');
  const [roomCodeInput, setRoomCodeInput] = useState('');

  const board = session?.boardState || [];
  const currentTurn = session?.currentTurn || 'white';
  const gameStatus = session?.gameStatus || 'ongoing';
  const isGameOver = ['checkmate', 'completed', 'resigned', 'draw'].includes(gameStatus);

  // Compute highlighted legal moves for currently selected square
  const legalMoves = useMemo(() => {
    if (!selectedSquare || !board.length) return [];
    return computeClientLegalMoves(board, selectedSquare.r, selectedSquare.c);
  }, [selectedSquare, board]);

  const handleSquareClick = (r, c) => {
    if (loading || isAIThinking || isGameOver) return;

    const clickedPiece = board[r]?.[c];

    // If a piece was already selected
    if (selectedSquare) {
      // Check if clicked square is among legal moves
      const destination = legalMoves.find((m) => m.r === r && m.c === c);
      if (destination) {
        onMakeMove({
          from: { r: selectedSquare.r, c: selectedSquare.c },
          to: { r, c },
        });
        setSelectedSquare(null);
        return;
      }

      // If clicked on own piece, change selection
      if (clickedPiece && clickedPiece.color === currentTurn) {
        setSelectedSquare({ r, c });
        return;
      }

      // Otherwise deselect
      setSelectedSquare(null);
      return;
    }

    // Select piece if it belongs to current player turn
    if (clickedPiece && clickedPiece.color === currentTurn) {
      setSelectedSquare({ r, c });
    }
  };

  const whiteCaptured = session?.capturedPieces?.white || [];
  const blackCaptured = session?.capturedPieces?.black || [];
  const moveHistory = session?.moveHistory || [];

  return (
    <div className="space-y-6 text-left">
      {/* Game Mode & Difficulty Controls Bar */}
      <div className="rounded-2xl border border-white/10 bg-[#071829] p-4 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
            {isHindi ? 'खेल मोड:' : 'Game Mode:'}
          </span>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
            <button
              type="button"
              onClick={() => {
                setGameMode('vs-ai-' + difficulty);
                onNewGame({ gameSlug: 'chaturanga', gameMode: 'vs-ai-' + difficulty, difficulty });
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                gameMode.startsWith('vs-ai')
                  ? 'bg-[#F5B942] text-black font-bold shadow'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>{isHindi ? 'बनाम एआई' : 'vs AI'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setGameMode('local-friend');
                onNewGame({ gameSlug: 'chaturanga', gameMode: 'local-friend', difficulty });
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                gameMode === 'local-friend'
                  ? 'bg-[#F5B942] text-black font-bold shadow'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>{isHindi ? 'पास एवं खेलें' : 'Pass & Play'}</span>
            </button>
          </div>

          {/* AI Difficulty Selector */}
          {gameMode.startsWith('vs-ai') && (
            <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
              {[
                { id: 'easy', label: 'Easy', labelHi: 'सरल' },
                { id: 'medium', label: 'Medium', labelHi: 'मध्यम' },
                { id: 'hard', label: 'Hard', labelHi: 'कठिन' },
              ].map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => {
                    setDifficulty(lvl.id);
                    onNewGame({ gameSlug: 'chaturanga', gameMode: `vs-ai-${lvl.id}`, difficulty: lvl.id });
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors cursor-pointer ${
                    difficulty === lvl.id
                      ? 'bg-amber-400 text-black font-bold'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {isHindi ? lvl.labelHi : lvl.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNewGame({ gameSlug: 'chaturanga', gameMode, difficulty })}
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
        {/* Left 8 Cols: Ashtapada Board & Trays */}
        <div className="lg:col-span-8 space-y-4">
          {/* Top Opponent Status Bar */}
          <div className="rounded-2xl border border-white/10 bg-[#071829] p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-lg text-gray-200">
                ♚
              </div>
              <div>
                <div className="text-sm font-bold text-white flex items-center gap-2">
                  <span>
                    {session?.players?.[1]?.username || (gameMode === 'local-friend' ? (isHindi ? 'खिलाड़ी २ (श्याम)' : 'Player 2 (Black)') : 'Black (AI)')}
                  </span>
                  {currentTurn === 'black' && !isGameOver && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-500/40">
                      {isAIThinking ? <Loader2 className="w-2.5 h-2.5 animate-spin" /> : null}
                      {isAIThinking
                        ? (isHindi ? 'विचार कर रहा है...' : 'AI Thinking...')
                        : (gameMode === 'local-friend'
                            ? (isHindi ? 'खिलाड़ी २ की बारी' : "Player 2's Turn")
                            : (isHindi ? 'बारी' : 'Turn'))}
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-gray-400">
                  {isHindi ? 'भूमिका: श्याम सेना • बंदी: ' : 'Role: Black Army • Captures: '}{blackCaptured.length}
                </div>
              </div>
            </div>

            {/* Black captured pieces rack */}
            <div className="flex items-center gap-1 flex-wrap max-w-[200px] justify-end">
              {blackCaptured.map((p, idx) => (
                <span
                  key={idx}
                  title={p}
                  className="w-6 h-6 rounded bg-white/10 flex items-center justify-center text-sm text-amber-300"
                >
                  {PIECE_SYMBOLS[p]?.symbol || '♟'}
                </span>
              ))}
            </div>
          </div>

          {/* Alert Status Banners */}
          {gameStatus === 'check' && (
            <div className="rounded-xl border border-amber-500/50 bg-amber-500/15 p-3 flex items-center gap-2 text-amber-300 text-xs sm:text-sm font-semibold animate-pulse">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>SHAH! The Sovereign Raja is in Check! Guard your monarch!</span>
            </div>
          )}

          {isGameOver && (
            <div className="rounded-2xl border border-[#F5B942] bg-gradient-to-r from-amber-950/80 via-[#0A2239] to-amber-950/80 p-5 text-center space-y-2 shadow-2xl">
              <Trophy className="w-8 h-8 text-[#F5B942] mx-auto animate-bounce" />
              <h3 className="text-xl font-bold text-[#F5B942] font-serif">
                {session?.winnerRole === 'white'
                  ? 'Victory! You Captured the Enemy Sovereign!'
                  : session?.gameStatus === 'resigned'
                  ? 'Match Conceded'
                  : 'Battle Concluded!'}
              </h3>
              <p className="text-xs text-gray-300">
                Points awarded: +{session?.pointsAwarded || 100} XP recorded to your heritage profile.
              </p>
              <button
                type="button"
                onClick={() => onNewGame({ gameSlug: 'chaturanga', gameMode, difficulty })}
                className="mt-2 inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#F5B942] hover:bg-amber-400 text-black font-bold text-xs shadow-md cursor-pointer transition-transform hover:scale-105"
              >
                <Play className="w-3.5 h-3.5 fill-black" />
                <span>Play Next Match</span>
              </button>
            </div>
          )}

          {/* THE 8x8 ASHTAPADA CHATURANGA BOARD */}
          <div className="relative mx-auto max-w-[560px] p-3 sm:p-4 rounded-3xl bg-gradient-to-b from-[#3a2216] via-[#24130c] to-[#1a0e08] border-4 border-[#C89B3C] shadow-2xl">
            <div className="grid grid-cols-8 border-2 border-[#8B5A2B] rounded-xl overflow-hidden shadow-inner aspect-square">
              {board.map((row, r) =>
                row.map((cell, c) => {
                  const isLight = (r + c) % 2 === 0;
                  const isSelected = selectedSquare?.r === r && selectedSquare?.c === c;
                  const isLegalTarget = legalMoves.some((m) => m.r === r && m.c === c);
                  const isCaptureTarget = isLegalTarget && cell !== null;

                  return (
                    <div
                      key={`${r}-${c}`}
                      onClick={() => handleSquareClick(r, c)}
                      className={`relative flex items-center justify-center select-none cursor-pointer transition-all duration-150 ${
                        isLight
                          ? 'bg-[#EBD6B5] hover:bg-[#F3E2C8]'
                          : 'bg-[#8F5535] hover:bg-[#9F613F]'
                      } ${isSelected ? 'ring-4 ring-[#F5B942] z-20 shadow-lg' : ''}`}
                    >
                      {/* Rank & File Coordinate notation on edges */}
                      {c === 0 && (
                        <span className="absolute top-0.5 left-1 text-[8px] sm:text-[9px] font-bold text-black/50 select-none">
                          {8 - r}
                        </span>
                      )}
                      {r === 7 && (
                        <span className="absolute bottom-0.5 right-1 text-[8px] sm:text-[9px] font-bold text-black/50 select-none">
                          {String.fromCharCode(97 + c)}
                        </span>
                      )}

                      {/* Legal Move Marker Indicator */}
                      {isLegalTarget && !isCaptureTarget && (
                        <div className="absolute w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#F5B942]/80 shadow-md ring-2 ring-white/50 animate-pulse pointer-events-none" />
                      )}

                      {/* Legal Capture Marker Ring */}
                      {isCaptureTarget && (
                        <div className="absolute inset-1 rounded-full border-2 sm:border-3 border-red-500 bg-red-500/25 pointer-events-none animate-pulse" />
                      )}

                      {/* Piece Icon & Label */}
                      {cell && (
                        <div
                          className={`flex flex-col items-center justify-center transition-transform hover:scale-110 ${
                            cell.color === 'white'
                              ? 'text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]'
                              : 'text-[#1a1410] drop-shadow-[0_1px_2px_rgba(255,255,255,0.7)]'
                          }`}
                        >
                          <span className="text-2xl sm:text-3xl md:text-4xl leading-none">
                            {PIECE_SYMBOLS[cell.type]?.symbol || '♟'}
                          </span>
                          <span
                            className={`text-[7px] sm:text-[8px] font-bold tracking-tighter leading-tight ${
                              cell.color === 'white' ? 'text-amber-200' : 'text-neutral-900'
                            }`}
                          >
                            {PIECE_SYMBOLS[cell.type]?.sanskrit || cell.type}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Bottom Player Status Bar */}
          <div className="rounded-2xl border border-white/10 bg-[#071829] p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-amber-400 border border-amber-300 flex items-center justify-center text-lg text-black font-bold">
                ♔
              </div>
              <div>
                <div className="text-sm font-bold text-white flex items-center gap-2">
                  <span>
                    {session?.players?.[0]?.username || (gameMode === 'local-friend' ? (isHindi ? 'खिलाड़ी १ (श्वेत)' : 'Player 1 (White)') : (isHindi ? 'आप (श्वेत)' : 'You (White)'))}
                  </span>
                  {currentTurn === 'white' && !isGameOver && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F5B942] text-black text-[10px] font-bold">
                      {gameMode === 'local-friend'
                        ? (isHindi ? 'खिलाड़ी १ की बारी' : "Player 1's Turn")
                        : (isHindi ? 'आपकी बारी' : 'Your Turn')}
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-gray-400">
                  {isHindi ? 'भूमिका: श्वेत सेना • बंदी: ' : 'Role: White Army • Captures: '}{whiteCaptured.length}
                </div>
              </div>
            </div>

            {/* White captured pieces rack */}
            <div className="flex items-center gap-1 flex-wrap max-w-[200px] justify-end">
              {whiteCaptured.map((p, idx) => (
                <span
                  key={idx}
                  title={p}
                  className="w-6 h-6 rounded bg-white/10 flex items-center justify-center text-sm text-gray-200"
                >
                  {PIECE_SYMBOLS[p]?.symbol || '♟'}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Tactical Piece Guide & Move Ledger */}
        <div className="lg:col-span-4 space-y-4">
          {/* Piece Movement Reference Mini-Cards */}
          <div className="rounded-2xl border border-white/10 bg-[#071829] p-4 space-y-3">
            <h4 className="text-xs font-bold text-[#F5B942] uppercase tracking-wider flex items-center gap-2 border-b border-white/10 pb-2">
              <Crown className="w-3.5 h-3.5" />
              Chaturanga Traditional Army
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
                <span className="font-bold text-amber-300 flex items-center gap-1">
                  <span>♚</span> Raja (King)
                </span>
                <p className="text-[11px] text-gray-400">1 step any direction.</p>
              </div>

              <div className="p-2 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
                <span className="font-bold text-amber-300 flex items-center gap-1">
                  <span>♛</span> Mantri (Minister)
                </span>
                <p className="text-[11px] text-gray-400">1 step diagonally.</p>
              </div>

              <div className="p-2 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
                <span className="font-bold text-amber-300 flex items-center gap-1">
                  <span>♜</span> Ratha (Chariot)
                </span>
                <p className="text-[11px] text-gray-400">Orthogonal straight lines.</p>
              </div>

              <div className="p-2 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
                <span className="font-bold text-amber-300 flex items-center gap-1">
                  <span>♝</span> Gaja (Elephant)
                </span>
                <p className="text-[11px] text-gray-400">Jumps 2 steps diagonal!</p>
              </div>

              <div className="p-2 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
                <span className="font-bold text-amber-300 flex items-center gap-1">
                  <span>♞</span> Ashva (Horse)
                </span>
                <p className="text-[11px] text-gray-400">L-shape leap.</p>
              </div>

              <div className="p-2 rounded-xl bg-white/5 border border-white/5 space-y-0.5">
                <span className="font-bold text-amber-300 flex items-center gap-1">
                  <span>♟</span> Padati (Soldier)
                </span>
                <p className="text-[11px] text-gray-400">Forward 1, strikes diag.</p>
              </div>
            </div>
          </div>

          {/* Move History Ledger */}
          <div className="rounded-2xl border border-white/10 bg-[#071829] p-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center justify-between border-b border-white/10 pb-2">
              <span className="flex items-center gap-2">
                <Swords className="w-3.5 h-3.5 text-[#F5B942]" />
                Battle Chronicle
              </span>
              <span className="text-[11px] text-gray-400">
                {moveHistory.length} moves
              </span>
            </h4>

            <div className="h-48 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin text-xs text-gray-300">
              {moveHistory.length === 0 ? (
                <div className="h-full flex items-center justify-center text-gray-500 italic text-center">
                  Battle awaiting first move. Click a white piece to begin.
                </div>
              ) : (
                moveHistory.map((m, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-1.5 rounded-lg bg-white/5 border border-white/5 text-[11px]"
                  >
                    <span className="text-gray-400 font-mono">#{m.moveNumber}</span>
                    <span
                      className={`font-semibold ${
                        m.playerRole === 'white' ? 'text-amber-300' : 'text-blue-300'
                      }`}
                    >
                      {m.notation}
                    </span>
                    <span className="text-gray-400 text-[10px]">
                      {m.capturedPiece ? `x ${m.capturedPiece}` : '-'}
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

export default ChaturangaBoard;
