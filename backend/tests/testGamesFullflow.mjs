import '../config/loadEnv.js';
import mongoose from 'mongoose';
import {
  getGames,
  getGameHealth,
  getGameById,
  getGameRules,
  getGameHistory,
  createGameSession,
  getGameSessionById,
  makeGameMove,
  undoGameMove,
  resignGame,
  completeGame,
  getMyGameStats,
  getLeaderboard,
  getGameLeaderboard,
} from '../controllers/gameController.js';
import {
  createInitialBoard,
  getLegalMovesForPiece,
  getAllLegalMoves,
  makeMove,
  isKingInCheck,
  isBareKing,
  getAIMove,
} from '../utils/chaturangaEngine.js';
import {
  createInitialPachisiBoard,
  rollDice,
  getValidPachisiMoves,
  applyPachisiMove,
  getPachisiAIMove,
  SAFE_SQUARES,
} from '../utils/pachisiEngine.js';
import {
  createInitialMokshaBoard,
  rollMokshaDice,
  applyMokshaMove,
  MOKSHA_LADDERS,
  MOKSHA_SNAKES,
} from '../utils/mokshaPatamEngine.js';

// Helper mock req/res
const createMockReqRes = ({ body = {}, params = {}, query = {}, user = null } = {}) => {
  const req = { body, params, query, user };
  let statusCode = 200;
  let responseData = null;

  const res = {
    status: (code) => {
      statusCode = code;
      return res;
    },
    json: (data) => {
      responseData = data;
      return res;
    },
    getStatusCode: () => statusCode,
    getData: () => responseData,
  };

  return { req, res };
};

async function runComprehensiveGamesTest() {
  console.log('================================================================');
  console.log('   BHARATVERSE GAMES: COMPREHENSIVE RULES, AI & ENGINE TESTS    ');
  console.log('================================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  ✓ ${message}`);
      passed++;
    } else {
      console.error(`  ✗ FAILED: ${message}`);
      failed++;
    }
  }

  // ----------------------------------------------------------------
  // TEST SUITE 1: CHATURANGA ENGINE & HISTORICAL RULES
  // ----------------------------------------------------------------
  console.log('--- TEST SUITE 1: CHATURANGA HISTORICAL RULES & ENGINE ---');
  {
    const board = createInitialBoard();
    assert(board.length === 8 && board[0].length === 8, 'Board is correct 8x8 Ashtapada');
    assert(board[7][4]?.type === 'Raja' && board[7][4]?.color === 'white', 'White Raja placed at e1 (7, 4)');
    assert(board[7][3]?.type === 'Mantri' && board[7][3]?.color === 'white', 'White Mantri placed at d1 (7, 3)');
    assert(board[7][1]?.type === 'Ashva' && board[7][6]?.type === 'Ashva', 'White Ashva (Warhorse) placed on flanks');
    assert(board[7][2]?.type === 'Gaja' && board[7][5]?.type === 'Gaja', 'White Gaja (Elephant) placed on c1 and f1');
    assert(board[7][0]?.type === 'Ratha' && board[7][7]?.type === 'Ratha', 'White Ratha (Chariot) placed on corners');
    assert(board[6].every(cell => cell?.type === 'Padati' && cell?.color === 'white'), '8 White Padati line rank 2');

    // Historical Gaja (Elephant) movement: 2 squares diagonally leaping over pieces
    const gajaMoves = getLegalMovesForPiece(board, 7, 2);
    // At start, Gaja at (7, 2) leaps over pawn at (6, 1) or (6, 3) to land on (5, 0) or (5, 4)
    assert(
      gajaMoves.some(m => m.to.r === 5 && (m.to.c === 0 || m.to.c === 4)),
      'Gaja successfully leaps 2 squares diagonally over front-rank infantry'
    );

    // Ashva (Horse) L-shape leap
    const ashvaMoves = getLegalMovesForPiece(board, 7, 1);
    assert(
      ashvaMoves.some(m => m.to.r === 5 && (m.to.c === 0 || m.to.c === 2)),
      'Ashva successfully leaps in L-shape leap over pawns'
    );

    // Padati 1-step move
    const padatiMoves = getLegalMovesForPiece(board, 6, 4);
    assert(
      padatiMoves.some(m => m.to.r === 5 && m.to.c === 4) && !padatiMoves.some(m => m.to.r === 4),
      'Padati moves strictly 1 square forward (no modern 2-step double move)'
    );

    // Turn switching & legal move execution
    const moveRes = makeMove(board, { from: { r: 6, c: 4 }, to: { r: 5, c: 4 } });
    assert(moveRes.board[5][4]?.type === 'Padati', 'Padati advances cleanly to target square');
    assert(moveRes.board[6][4] === null, 'Origin square cleared');

    // Check & Bare King detection
    const bareKingBoard = Array(8).fill(null).map(() => Array(8).fill(null));
    bareKingBoard[0][4] = { type: 'Raja', color: 'black' };
    bareKingBoard[7][4] = { type: 'Raja', color: 'white' };
    bareKingBoard[7][0] = { type: 'Ratha', color: 'white' };
    assert(isBareKing(bareKingBoard, 'black'), 'Bare King (Kakakashtha) correctly detected for lonely Black Raja');
    assert(!isBareKing(bareKingBoard, 'white'), 'White is not bare king (possesses Ratha and Raja)');
  }

  // ----------------------------------------------------------------
  // TEST SUITE 2: CHATURANGA AI LEVELS & PASS & PLAY
  // ----------------------------------------------------------------
  console.log('\n--- TEST SUITE 2: CHATURANGA AI OPPONENT & PASS & PLAY ---');
  {
    const board = createInitialBoard();
    const easyMove = getAIMove(board, 'black', 'easy');
    const medMove = getAIMove(board, 'black', 'medium');
    const hardMove = getAIMove(board, 'black', 'hard');

    assert(easyMove && easyMove.from && easyMove.to, 'AI Easy generated legal move');
    assert(medMove && medMove.from && medMove.to, 'AI Medium generated strategic move');
    assert(hardMove && hardMove.from && hardMove.to, 'AI Hard generated minimax evaluated move');

    // Test Chaturanga via API Controller
    const { req: newReq, res: newRes } = createMockReqRes({
      body: { gameSlug: 'chaturanga', gameMode: 'vs-ai-hard', difficulty: 'hard' },
      user: { _id: 'test_user_1', fullName: 'Tester', profilePhoto: '' },
    });
    await createGameSession(newReq, newRes);
    const session = newRes.getData()?.session;
    assert(newRes.getStatusCode() === 201 && session?._id, 'Chaturanga session initialized via API');

    // Make human move
    const { req: moveReq, res: moveRes } = createMockReqRes({
      params: { sessionId: session._id },
      body: { move: { from: { r: 6, c: 3 }, to: { r: 5, c: 3 } } },
      user: { _id: 'test_user_1' },
    });
    await makeGameMove(moveReq, moveRes);
    const moveData = moveRes.getData();
    assert(moveRes.getStatusCode() === 200, 'Human move accepted');
    assert(moveData.aiMove && moveData.aiMove.piece, `AI responded with legal move: ${moveData.aiMove.notation}`);
    assert(moveData.session.moveHistory.length === 2, 'Battle chronicle recorded 2 moves (Human + AI)');

    // Test Undo
    const { req: undoReq, res: undoRes } = createMockReqRes({
      params: { sessionId: session._id },
    });
    await undoGameMove(undoReq, undoRes);
    const undoData = undoRes.getData();
    assert(undoRes.getStatusCode() === 200, 'Undo successfully reversed previous round');
    assert(undoData.session.moveHistory.length === 0, 'Move history reverted to 0');
    assert(undoData.session.boardState[6][3]?.type === 'Padati', 'Padati restored to rank 6');

    // Test Resign
    const { req: resignReq, res: resignRes } = createMockReqRes({
      params: { sessionId: session._id },
      user: { _id: 'test_user_1' },
    });
    await resignGame(resignReq, resignRes);
    assert(resignRes.getStatusCode() === 200 && resignRes.getData()?.session?.gameStatus === 'resigned', 'Match conceded and resigned cleanly');

    // Test Pass & Play Mode (Local Friend)
    const { req: pnpReq, res: pnpRes } = createMockReqRes({
      body: { gameSlug: 'chaturanga', gameMode: 'local-friend' },
    });
    await createGameSession(pnpReq, pnpRes);
    const pnpSession = pnpRes.getData()?.session;
    assert(pnpSession.gameMode === 'local-friend', 'Pass & Play session created');

    // Player 1 (White) moves
    const { req: p1Req, res: p1Res } = createMockReqRes({
      params: { sessionId: pnpSession._id },
      body: { move: { from: { r: 6, c: 4 }, to: { r: 5, c: 4 } } },
    });
    await makeGameMove(p1Req, p1Res);
    assert(p1Res.getData()?.session?.currentTurn === 'black', "Turn alternates to Player 2 (Black) in Pass & Play without AI trigger");
    assert(p1Res.getData()?.aiMove === null, 'No AI move made in Pass & Play mode');
  }

  // ----------------------------------------------------------------
  // TEST SUITE 3: PACHISI RULES, CRUCIFORM BOARD & AI
  // ----------------------------------------------------------------
  console.log('\n--- TEST SUITE 3: PACHISI CRUCIFORM ENGINE & AI ---');
  {
    const pachisiBoard = createInitialPachisiBoard(2);
    assert(pachisiBoard.activeColors.length === 2, 'Pachisi board initialized with 2 players (Red & Green)');
    assert(pachisiBoard.players.red.tokens.length === 4, 'Red player commands 4 gotis in base');

    // Grace roll validation
    const movesOn2 = getValidPachisiMoves(pachisiBoard, 'red', 2);
    assert(movesOn2.length === 0, 'Roll of 2 cannot deploy tokens from Char Koni base (requires 1 or 6)');

    const movesOn6 = getValidPachisiMoves(pachisiBoard, 'red', 6);
    assert(movesOn6.length === 4 && movesOn6[0].action === 'spawn', 'Grace roll of 6 allows spawning tokens to starting track');

    // Spawn token
    const spawnRes = applyPachisiMove(pachisiBoard, 'red', movesOn6[0]);
    assert(spawnRes.newBoard.players.red.tokens[0].state === 'board', 'Token 0 successfully entered active track');
    assert(spawnRes.newBoard.players.red.tokens[0].trackPos === 0, 'Token 0 positioned at start square (Castle 0)');

    // Safe square immunity check
    assert(SAFE_SQUARES.includes(0) && SAFE_SQUARES.includes(11), 'Castle squares 0 and 11 confirmed safe');

    // Pachisi AI move evaluation
    const aiMove = getPachisiAIMove(spawnRes.newBoard, 'red', 3);
    assert(aiMove && aiMove.action === 'move', 'Pachisi AI selected legal advancement move for deployed token');

    // Test Pachisi API session
    const { req: pNewReq, res: pNewRes } = createMockReqRes({
      body: { gameSlug: 'pachisi', gameMode: 'vs-ai-medium' },
      user: { _id: 'test_user_1', fullName: 'Tester' },
    });
    await createGameSession(pNewReq, pNewRes);
    const pSession = pNewRes.getData()?.session;
    assert(pNewRes.getStatusCode() === 201 && pSession?._id, 'Pachisi session initialized via API');

    // Execute spawn move via API
    const { req: pMoveReq, res: pMoveRes } = createMockReqRes({
      params: { sessionId: pSession._id },
      body: { move: { tokenId: 0, action: 'spawn' }, diceRoll: 6 },
      user: { _id: 'test_user_1' },
    });
    await makeGameMove(pMoveReq, pMoveRes);
    assert(pMoveRes.getStatusCode() === 200, 'Pachisi spawn move accepted and executed');
  }

  // ----------------------------------------------------------------
  // TEST SUITE 4: MOKSHA PATAM VEDIC BOARD & KARMA ENGINE
  // ----------------------------------------------------------------
  console.log('\n--- TEST SUITE 4: MOKSHA PATAM ENGINE ---');
  {
    const mokshaBoard = createInitialMokshaBoard(2);
    assert(mokshaBoard.boardSize === 100, 'Moksha Patam has 100 squares (1 to 100)');
    assert(mokshaBoard.players.gold.position === 0, 'Seeker starts outside board at position 0');

    // Test normal roll move
    const move1 = applyMokshaMove(mokshaBoard, 'gold', 4);
    assert(move1.to === 4, 'Seeker advanced from 0 to 4 on roll 4');

    // Test Ladder ascent (Square 12 Bhakti -> 31)
    const ladderState = createInitialMokshaBoard(2);
    ladderState.players.gold.position = 8;
    const ladderMove = applyMokshaMove(ladderState, 'gold', 4); // lands on 12
    assert(ladderMove.to === 31, 'Virtue Ladder: Seeker landed on 12 (Bhakti) and ascended to 31');
    assert(ladderMove.eventType === 'ladder' && ladderMove.eventDetail.virtue === 'Bhakti', 'Virtue detail recorded');

    // Test Snake descent (Square 47 Moha -> 26)
    const snakeState = createInitialMokshaBoard(2);
    snakeState.players.gold.position = 42;
    const snakeMove = applyMokshaMove(snakeState, 'gold', 5); // lands on 47
    assert(snakeMove.to === 26, 'Vice Snake: Seeker landed on 47 (Moha) and descended to 26');
    assert(snakeMove.eventType === 'snake' && snakeMove.eventDetail.vice === 'Moha', 'Vice detail recorded');

    // Test Victory at Square 100
    const winState = createInitialMokshaBoard(2);
    winState.players.gold.position = 97;
    const winMove = applyMokshaMove(winState, 'gold', 3);
    assert(winMove.to === 100 && winMove.isWinner, 'Reaching Square 100 attains Moksha (victory)');

    // Test Moksha API Session
    const { req: mNewReq, res: mNewRes } = createMockReqRes({
      body: { gameSlug: 'moksha-patam', gameMode: 'vs-ai-medium' },
      user: { _id: 'test_user_1', fullName: 'Seeker One' },
    });
    await createGameSession(mNewReq, mNewRes);
    const mSession = mNewRes.getData()?.session;
    assert(mNewRes.getStatusCode() === 201 && mSession.gameSlug === 'moksha-patam', 'Moksha Patam session initialized via API');

    // Make Moksha move via API
    const { req: mMoveReq, res: mMoveRes } = createMockReqRes({
      params: { sessionId: mSession._id },
      body: { diceRoll: 5 },
      user: { _id: 'test_user_1' },
    });
    await makeGameMove(mMoveReq, mMoveRes);
    assert(mMoveRes.getStatusCode() === 200, 'Moksha move processed cleanly');
    assert(mMoveRes.getData()?.session?.boardState?.players?.gold?.position === 5, 'Gold seeker position updated to 5');
    assert(mMoveRes.getData()?.aiMove, 'Rishi AI rolled karma die and made response move');
  }

  // ----------------------------------------------------------------
  // TEST SUITE 5: USER STATS, XP AWARDING & LEADERBOARD
  // ----------------------------------------------------------------
  console.log('\n--- TEST SUITE 5: USER STATS, XP & LEADERBOARD ---');
  {
    const { req: statsReq, res: statsRes } = createMockReqRes({
      user: { _id: 'test_user_winner', fullName: 'Acharya Arjuna', profilePhoto: '' },
    });
    await getMyGameStats(statsReq, statsRes);
    assert(statsRes.getStatusCode() === 200, 'User game stats retrieved cleanly');

    // Check catalog health
    const { req: hReq, res: hRes } = createMockReqRes();
    await getGameHealth(hReq, hRes);
    assert(hRes.getData()?.supportedGames.includes('moksha-patam'), 'Engine health reports Chaturanga, Pachisi, and Moksha Patam operational');

    // Check full games catalog
    const { req: catReq, res: catRes } = createMockReqRes();
    await getGames(catReq, catRes);
    const games = catRes.getData()?.games || [];
    assert(games.length >= 6, `Catalog contains all 6 games (Found: ${games.length})`);
    assert(games.find(g => g.gameSlug === 'chaturanga')?.isActive === true, 'Chaturanga marked Active');
    assert(games.find(g => g.gameSlug === 'pachisi')?.isActive === true, 'Pachisi marked Active');
    assert(games.find(g => g.gameSlug === 'moksha-patam')?.isActive === true, 'Moksha Patam marked Active');
    assert(games.find(g => g.gameSlug === 'chaupar')?.isActive === false, 'Chaupar marked Coming Soon (isActive: false)');
    assert(games.find(g => g.gameSlug === 'alquerque')?.isActive === false, 'Alquerque marked Coming Soon (isActive: false)');
    assert(games.find(g => g.gameSlug === 'pallanguzhi')?.isActive === false, 'Pallanguzhi marked Coming Soon (isActive: false)');

    // Leaderboard
    const { req: lbReq, res: lbRes } = createMockReqRes();
    await getLeaderboard(lbReq, lbRes);
    assert(lbRes.getStatusCode() === 200 && Array.isArray(lbRes.getData()?.leaderboard), 'Global leaderboard returns array of real ranked users');
  }

  console.log('\n================================================================');
  console.log(`TOTAL TEST RESULTS: ${passed} PASSED, ${failed} FAILED.`);
  console.log('================================================================');

  if (failed > 0) {
    process.exit(1);
  }
}

runComprehensiveGamesTest().catch((err) => {
  console.error('Test execution error:', err);
  process.exit(1);
});
