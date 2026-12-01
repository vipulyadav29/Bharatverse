const http = require('http');
const path = require('path');
const { spawn } = require('child_process');

const projectRoot = path.resolve(__dirname, '..');
const API_BASE = 'http://localhost:5000/api';

const request = (endpoint, method = 'GET', body = null, token = null) => {
  return new Promise((resolve, reject) => {
    const url = new URL(`${API_BASE}${endpoint}`);
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const req = http.request(
      url,
      {
        method,
        headers,
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          let json = null;
          try {
            json = JSON.parse(data);
          } catch {
            json = { raw: data };
          }
          resolve({ status: res.statusCode, data: json });
        });
      }
    );

    req.on('error', (err) => reject(err));
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
};

async function runBharatGamesVerification() {
  console.log('====================================================');
  console.log('   BHARAT GAMES (PAGE 08) FULL-STACK VERIFICATION   ');
  console.log('====================================================\n');

  let serverProcess = null;

  try {
    // 1. Check or start server
    let serverRunning = false;
    try {
      const ping = await request('/health');
      if (ping.status === 200 && ping.data.database === 'connected') {
        serverRunning = true;
        console.log('[Step 1] Existing backend server detected and healthy.');
      }
    } catch {
      serverRunning = false;
    }

    if (!serverRunning) {
      console.log('[Step 1] Spawning BharatVerse Backend Server...');
      serverProcess = spawn('node', ['server.js'], {
        cwd: path.join(projectRoot, 'backend'),
        stdio: 'pipe',
        shell: true,
      });

      serverProcess.stdout.on('data', (d) => {
        const msg = d.toString().trim();
        if (msg.includes('MongoDB') || msg.includes('Seed') || msg.includes('Games') || msg.includes('Running')) {
          console.log('  [Server]:', msg);
        }
      });

      serverProcess.stderr.on('data', (d) => {
        console.error('  [Server Err]:', d.toString().trim());
      });

      await new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(new Error('Server boot timeout after 15s')), 15000);
        const checkInterval = setInterval(async () => {
          try {
            const res = await request('/health');
            if (res.status === 200 && res.data.database === 'connected') {
              clearInterval(checkInterval);
              clearTimeout(timeout);
              resolve();
            }
          } catch {
            // waiting for startup
          }
        }, 600);
      });
      console.log('  ✓ Backend Server connected and ready on http://localhost:5000\n');
    }

    // ----------------------------------------------------
    // TEST 1: Games Catalog Seeding & Fetch
    // ----------------------------------------------------
    console.log('[Test 1] Testing GET /api/games catalog...');
    const gamesRes = await request('/games');
    if (gamesRes.status !== 200 || !gamesRes.data.success || gamesRes.data.count < 2) {
      throw new Error(`Failed to fetch games catalog: ${JSON.stringify(gamesRes.data)}`);
    }

    console.log(`  ✓ Retrieved ${gamesRes.data.count} games from MongoDB:`);
    gamesRes.data.games.forEach((g) => {
      console.log(`    - ${g.gameName} (${g.gameSlug}): ${g.description}`);
    });

    // ----------------------------------------------------
    // TEST 2: Game History & Rules Endpoints
    // ----------------------------------------------------
    console.log('\n[Test 2] Testing GET /api/games/chaturanga/history & rules...');
    const histRes = await request('/games/chaturanga/history');
    if (histRes.status !== 200 || !histRes.data.history) {
      throw new Error(`Failed to fetch history: ${JSON.stringify(histRes.data)}`);
    }
    console.log(`  ✓ Chaturanga History: Origin=${histRes.data.history.origin}, Period=${histRes.data.history.period}`);
    console.log(`  ✓ Pieces Documented: ${histRes.data.history.piecesDescription?.length} piece definitions`);

    const rulesRes = await request('/games/chaturanga/rules');
    if (rulesRes.status !== 200 || !rulesRes.data.rules?.length) {
      throw new Error(`Failed to fetch rules: ${JSON.stringify(rulesRes.data)}`);
    }
    console.log(`  ✓ Chaturanga Rules: ${rulesRes.data.rules.length} rule points, ${rulesRes.data.tutorialSteps?.length} tutorial steps`);

    // ----------------------------------------------------
    // TEST 3: JWT Route Protection
    // ----------------------------------------------------
    console.log('\n[Test 3] Verifying JWT Route Protection on /api/games/sessions...');
    const unauthRes = await request('/games/sessions', 'POST', { gameSlug: 'chaturanga' });
    if (unauthRes.status === 401) {
      console.log('  ✓ Unauthenticated POST /api/games/sessions correctly rejected with 401 Unauthorized');
    } else {
      throw new Error(`Expected 401 Unauthorized, got ${unauthRes.status}`);
    }

    // ----------------------------------------------------
    // TEST 4: Register & Authenticate User 1 (Aadrsh)
    // ----------------------------------------------------
    console.log('\n[Test 4] Provisioning and Authenticating User 1 (Aadrsh Chaurasiya)...');
    const timestamp = Date.now();
    const user1Email = `aadrsh_gamer_${timestamp}@bharatverse.test`;
    const regRes = await request('/auth/register', 'POST', {
      fullName: 'Aadrsh Chaurasiya',
      email: user1Email,
      password: 'Password@123',
      confirmPassword: 'Password@123',
      dateOfBirth: '2001-08-20',
      interest: 'Traditional Games',
      acceptedTerms: true,
    });

    if (regRes.status !== 201 && regRes.status !== 200) {
      throw new Error(`User 1 registration failed: ${JSON.stringify(regRes.data)}`);
    }

    const loginRes = await request('/auth/login', 'POST', {
      email: user1Email,
      password: 'Password@123',
    });

    if (loginRes.status !== 200 || !loginRes.data.token) {
      throw new Error(`User 1 login failed: ${JSON.stringify(loginRes.data)}`);
    }
    const token1 = loginRes.data.token;
    console.log(`  ✓ User 1 authenticated: ${loginRes.data.user.fullName} (${user1Email})`);

    // ----------------------------------------------------
    // TEST 5: Initialize Chaturanga Game Session
    // ----------------------------------------------------
    console.log('\n[Test 5] Creating Chaturanga vs-ai-medium session...');
    const sessionRes = await request('/games/sessions', 'POST', {
      gameSlug: 'chaturanga',
      gameMode: 'vs-ai-medium',
      difficulty: 'medium',
    }, token1);

    if (sessionRes.status !== 201 || !sessionRes.data.session) {
      throw new Error(`Failed to create session: ${JSON.stringify(sessionRes.data)}`);
    }

    const session = sessionRes.data.session;
    console.log(`  ✓ Created Session ID: ${session._id}`);
    console.log(`  ✓ Board Dimensions: ${session.boardState.length}x${session.boardState[0].length} (Ashtapada)`);
    console.log(`  ✓ Current Turn: ${session.currentTurn}`);
    console.log(`  ✓ Players: ${session.players[0].username} (White) vs ${session.players[1].username} (Black)`);

    // ----------------------------------------------------
    // TEST 6: Execute Legal Move (White Padati Forward)
    // ----------------------------------------------------
    console.log('\n[Test 6] Executing Legal Move: Padati from (6, 4) to (5, 4)...');
    const moveRes = await request(`/games/sessions/${session._id}/move`, 'POST', {
      move: {
        from: { r: 6, c: 4 },
        to: { r: 5, c: 4 },
      },
    }, token1);

    if (moveRes.status !== 200 || !moveRes.data.success) {
      throw new Error(`Move failed: ${JSON.stringify(moveRes.data)}`);
    }

    console.log(`  ✓ Player Move confirmed: Padati to [5,4]`);
    if (moveRes.data.aiMove) {
      console.log(`  ✓ AI Opponent Response: ${moveRes.data.aiMove.notation}`);
    }
    console.log(`  ✓ Moves in chronicle: ${moveRes.data.session.moveHistory.length}`);

    // ----------------------------------------------------
    // TEST 7: Illegal Move Rejection
    // ----------------------------------------------------
    console.log('\n[Test 7] Testing Server-Side Illegal Move Rejection...');
    // Attempting to move King across 4 squares (illegal)
    const illegalMoveRes = await request(`/games/sessions/${session._id}/move`, 'POST', {
      move: {
        from: { r: 7, c: 4 },
        to: { r: 3, c: 4 },
      },
    }, token1);

    if (illegalMoveRes.status === 400) {
      console.log(`  ✓ Server successfully rejected illegal move with 400: "${illegalMoveRes.data.message}"`);
    } else {
      throw new Error(`Expected 400 for illegal move, got ${illegalMoveRes.status}`);
    }

    // ----------------------------------------------------
    // TEST 8: Test Move Undo
    // ----------------------------------------------------
    console.log('\n[Test 8] Testing Undo Move...');
    const undoRes = await request(`/games/sessions/${session._id}/undo`, 'POST', {}, token1);
    if (undoRes.status !== 200 || !undoRes.data.success) {
      throw new Error(`Undo failed: ${JSON.stringify(undoRes.data)}`);
    }
    console.log(`  ✓ Move undone. Current turn: ${undoRes.data.session.currentTurn}, moves remaining: ${undoRes.data.session.moveHistory.length}`);

    // ----------------------------------------------------
    // TEST 9: Test Match Resign & Points Recording
    // ----------------------------------------------------
    console.log('\n[Test 9] Testing Match Resignation & Stats Recording...');
    const resignRes = await request(`/games/sessions/${session._id}/resign`, 'POST', {}, token1);
    if (resignRes.status !== 200 || !resignRes.data.success) {
      throw new Error(`Resign failed: ${JSON.stringify(resignRes.data)}`);
    }
    console.log(`  ✓ Match resigned. Status: ${resignRes.data.session.gameStatus}, Winner: ${resignRes.data.session.winnerRole}`);

    // ----------------------------------------------------
    // TEST 10: Pachisi Session & Dice Roll
    // ----------------------------------------------------
    console.log('\n[Test 10] Initializing Pachisi Session...');
    const pachisiSessionRes = await request('/games/sessions', 'POST', {
      gameSlug: 'pachisi',
      gameMode: 'vs-ai-medium',
    }, token1);

    if (pachisiSessionRes.status !== 201 || !pachisiSessionRes.data.session) {
      throw new Error(`Pachisi session creation failed: ${JSON.stringify(pachisiSessionRes.data)}`);
    }

    const pSession = pachisiSessionRes.data.session;
    console.log(`  ✓ Pachisi Session ID: ${pSession._id}`);
    console.log(`  ✓ Active Colors: ${pSession.boardState.activeColors.join(', ')}`);
    console.log(`  ✓ Red Tokens in Base: ${pSession.boardState.players.red.tokens.length}`);

    // Test Pachisi Move (Grace spawn with roll of 6)
    console.log('  -> Executing Pachisi Grace Roll spawn for Token 0...');
    const pMoveRes = await request(`/games/sessions/${pSession._id}/move`, 'POST', {
      move: { tokenId: 0, action: 'spawn' },
      diceRoll: 6,
    }, token1);

    if (pMoveRes.status !== 200 || !pMoveRes.data.success) {
      throw new Error(`Pachisi move failed: ${JSON.stringify(pMoveRes.data)}`);
    }
    console.log(`  ✓ Token 0 deployed to starting square! Status: ${pMoveRes.data.session.boardState.players.red.tokens[0].state}`);

    // ----------------------------------------------------
    // TEST 11: Player Statistics Endpoint
    // ----------------------------------------------------
    console.log('\n[Test 11] Fetching GET /api/games/stats/me...');
    const statsRes = await request('/games/stats/me', 'GET', null, token1);
    if (statsRes.status !== 200 || !statsRes.data.stats) {
      throw new Error(`Failed to fetch stats: ${JSON.stringify(statsRes.data)}`);
    }

    const stats = statsRes.data.stats;
    console.log(`  ✓ User Statistics: TotalGames=${stats.totalGames}, Points=${stats.totalPoints}, Rank=#${stats.rank}`);
    console.log(`  ✓ Recent Games Recorded: ${stats.recentGames?.length}`);

    // ----------------------------------------------------
    // TEST 12: Global Leaderboard
    // ----------------------------------------------------
    console.log('\n[Test 12] Fetching GET /api/games/leaderboard...');
    const lbRes = await request('/games/leaderboard');
    if (lbRes.status !== 200 || !lbRes.data.leaderboard) {
      throw new Error(`Failed to fetch leaderboard: ${JSON.stringify(lbRes.data)}`);
    }

    console.log(`  ✓ Dynamic Leaderboard: ${lbRes.data.count} registered champions:`);
    lbRes.data.leaderboard.slice(0, 5).forEach((entry) => {
      console.log(`    #${entry.rank} ${entry.username} - ${entry.totalPoints} Points (${entry.gamesWon} Wins)`);
    });

    // ----------------------------------------------------
    // TEST 13: Multi-User Isolation (User 2 Suresh)
    // ----------------------------------------------------
    console.log('\n[Test 13] Verifying Multi-User Isolation with User 2 (Suresh)...');
    const user2Email = `suresh_gamer_${timestamp}@bharatverse.test`;
    await request('/auth/register', 'POST', {
      fullName: 'Suresh Raina',
      email: user2Email,
      password: 'Password@123',
      confirmPassword: 'Password@123',
      dateOfBirth: '2002-11-27',
      interest: 'Traditional Games',
      acceptedTerms: true,
    });

    const loginRes2 = await request('/auth/login', 'POST', {
      email: user2Email,
      password: 'Password@123',
    });
    const token2 = loginRes2.data.token;

    const statsRes2 = await request('/games/stats/me', 'GET', null, token2);
    console.log(`  ✓ User 2 (${loginRes2.data.user.fullName}) retrieved own isolated stats: TotalGames=${statsRes2.data.stats.totalGames}, Points=${statsRes2.data.stats.totalPoints}`);

    if (statsRes2.data.stats.userId.toString() === stats.userId.toString()) {
      throw new Error('User isolation failure: User 2 has User 1 stats document!');
    }
    console.log('  ✓ Multi-User Data Isolation strictly enforced across MongoDB collections.');

    console.log('\n====================================================');
    console.log('   ALL BHARAT GAMES FULL-STACK TESTS PASSED (13/13) ');
    console.log('====================================================\n');
  } finally {
    if (serverProcess) {
      console.log('[Teardown] Shutting down verification server process...');
      try {
        serverProcess.kill('SIGINT');
      } catch {
        // ignore
      }
    }
  }
}

runBharatGamesVerification()
  .then(() => {
    process.exit(0);
  })
  .catch((err) => {
    console.error('\n❌ VERIFICATION TEST FAILED:', err);
    process.exit(1);
  });
