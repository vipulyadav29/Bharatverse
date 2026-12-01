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

async function runVerification() {
  console.log('====================================================');
  console.log('   BHARATQUEST (PAGE 06) FULL-STACK VERIFICATION    ');
  console.log('====================================================\n');

  // 1. Spawn backend server
  console.log('[Step 1] Starting BharatVerse Backend Server...');
  const serverProcess = spawn('node', ['server.js'], {
    cwd: path.join(projectRoot, 'backend'),
    stdio: 'pipe',
    shell: true,
  });

  serverProcess.stdout.on('data', (d) => {
    const msg = d.toString().trim();
    if (msg.includes('MongoDB') || msg.includes('Seed') || msg.includes('BharatVerse API')) {
      console.log('  [Server]:', msg);
    }
  });

  serverProcess.stderr.on('data', (d) => {
    console.error('  [Server Err]:', d.toString().trim());
  });

  // Wait for server to boot and connect to MongoDB
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Server boot timeout after 15s')), 15000);
    const checkInterval = setInterval(async () => {
      try {
        const res = await request('/health');
        if (res.status === 200 && res.data.database === 'connected') {
          clearTimeout(timeout);
          clearInterval(checkInterval);
          resolve();
        }
      } catch {
        // waiting
      }
    }, 600);
  });

  console.log('✓ Backend API server is online and connected to MongoDB!\n');

  try {
    // 2. Verify Health
    console.log('[Step 2] Testing GET /api/health...');
    const health = await request('/health');
    if (health.status !== 200 || !health.data.success) {
      throw new Error(`Health check failed: ${JSON.stringify(health)}`);
    }
    console.log('✓ Health check passed. DB status:', health.data.database);

    // 3. Verify Quests catalog (>= 30 quests)
    console.log('\n[Step 3] Testing GET /api/quests...');
    const allQuests = await request('/quests');
    if (allQuests.status !== 200 || allQuests.data.count < 30) {
      throw new Error(`Expected at least 30 quests, got ${allQuests.data.count}`);
    }
    console.log(`✓ Retrieved ${allQuests.data.count} quests from MongoDB (Requirement: >= 30).`);

    // 4. Verify Quest Categories
    console.log('\n[Step 4] Testing GET /api/quests/categories...');
    const categories = await request('/quests/categories');
    if (categories.status !== 200 || categories.data.count < 6) {
      throw new Error(`Expected 6 categories, got ${categories.data.count}`);
    }
    console.log(`✓ Retrieved ${categories.data.count} categories with dynamic counts:`);
    categories.data.data.forEach((c) => {
      console.log(`   - ${c.name} (${c.era}): ${c.questCount} quests available`);
    });

    // 5. Verify Featured Quest (The Lost Scroll of Nalanda)
    console.log('\n[Step 5] Testing GET /api/quests/featured...');
    const featured = await request('/quests/featured');
    if (featured.status !== 200 || !featured.data.data) {
      throw new Error('Failed to retrieve featured quest');
    }
    const feat = featured.data.data;
    console.log(`✓ Featured Quest: "${feat.title}"`);
    console.log(`   Category: ${feat.category} | Difficulty: ${feat.difficulty} | Duration: ${feat.duration || feat.estimatedDuration}`);
    console.log(`   Stages Count: ${feat.challenges?.length || feat.stages?.length}`);

    // Verify correctAnswer is hidden in public fetch
    const stage1 = (feat.challenges || feat.stages)[0];
    if (stage1.correctAnswer) {
      throw new Error('Security flaw: correctAnswer is exposed in public quest fetch!');
    }
    console.log('✓ Security verified: correctAnswer is NOT exposed in public quest endpoints.');

    // 6. Verify Recommended Quests (4 cards)
    console.log('\n[Step 6] Testing GET /api/quests/recommended...');
    const recRes = await request('/quests/recommended');
    if (recRes.status !== 200 || recRes.data.count < 4) {
      throw new Error(`Expected 4 recommended quests, got ${recRes.data.count}`);
    }
    console.log(`✓ Retrieved ${recRes.data.count} recommended quests matching screenshot:`);
    recRes.data.data.forEach((q, idx) => {
      console.log(`   ${idx + 1}. "${q.title}" (${q.category}, ${q.difficulty}, ${q.duration || q.estimatedDuration})`);
    });

    // 7. Verify Category Filtering
    console.log('\n[Step 7] Testing category filtering on GET /api/quests?category=Puzzle...');
    const puzzleQuests = await request('/quests?category=Puzzle');
    if (puzzleQuests.status !== 200 || puzzleQuests.data.count === 0) {
      throw new Error('Puzzle filter returned 0 quests');
    }
    console.log(`✓ Puzzle filter returned ${puzzleQuests.data.count} quests.`);

    // 8. Verify Authentication Protection
    console.log('\n[Step 8] Testing JWT protection on /api/quests/progress/me...');
    const unauthProgress = await request('/quests/progress/me');
    if (unauthProgress.status !== 401) {
      throw new Error(`Expected 401 Unauthorized for missing token, got ${unauthProgress.status}`);
    }
    console.log('✓ JWT middleware successfully blocked unauthenticated request with 401.');

    // 9. Register/Login User 1 (Aadrsh) and User 2 (Suresh)
    console.log('\n[Step 9] Provisioning User 1 (Aadrsh) and User 2 (Suresh)...');
    const timestamp = Date.now();

    // User 1
    const user1Email = `aadrsh_test_${timestamp}@bharatverse.test`;
    const user1Pass = 'Password@123';
    const reg1 = await request('/auth/register', 'POST', {
      fullName: 'Aadrsh Chaurasiya',
      email: user1Email,
      password: user1Pass,
      confirmPassword: user1Pass,
      dateOfBirth: '2003-05-15',
      interest: 'Indian History',
      acceptedTerms: true,
    });
    if (reg1.status !== 201) throw new Error(`User 1 registration failed: ${JSON.stringify(reg1)}`);
    const login1 = await request('/auth/login', 'POST', { email: user1Email, password: user1Pass, userType: 'student' });
    if (login1.status !== 200 || !login1.data.token) throw new Error(`User 1 login failed: ${JSON.stringify(login1)}`);
    const token1 = login1.data.token;
    console.log(`✓ User 1 registered & logged in: Aadrsh Chaurasiya (${user1Email})`);

    // User 2
    const user2Email = `suresh_test_${timestamp}@bharatverse.test`;
    const user2Pass = 'Password@123';
    const reg2 = await request('/auth/register', 'POST', {
      fullName: 'Suresh Raina',
      email: user2Email,
      password: user2Pass,
      confirmPassword: user2Pass,
      dateOfBirth: '2001-11-27',
      interest: 'Indian Monuments',
      acceptedTerms: true,
    });
    if (reg2.status !== 201) throw new Error(`User 2 registration failed: ${JSON.stringify(reg2)}`);
    const login2 = await request('/auth/login', 'POST', { email: user2Email, password: user2Pass, userType: 'student' });
    if (login2.status !== 200 || !login2.data.token) throw new Error(`User 2 login failed: ${JSON.stringify(login2)}`);
    const token2 = login2.data.token;
    console.log(`✓ User 2 registered & logged in: Suresh Raina (${user2Email})`);

    // 10. User 1 Starts "The Lost Scroll of Nalanda"
    console.log('\n[Step 10] User 1 starts quest: "The Lost Scroll of Nalanda"...');
    const nalandaSlug = 'the-lost-scroll-of-nalanda';
    const startRes = await request(`/quests/${nalandaSlug}/start`, 'POST', {}, token1);
    if (startRes.status !== 200 || !startRes.data.success) {
      throw new Error(`Failed to start quest: ${JSON.stringify(startRes)}`);
    }
    console.log('✓ Quest initialized. Current stage:', startRes.data.progress.currentStage);

    // 11. Test Incorrect Answer Validation
    console.log('\n[Step 11] Testing incorrect answer on Stage 1...');
    const wrongAns = await request(`/quests/${nalandaSlug}/answer`, 'POST', {
      stage: 1,
      answer: 'Dharmaganja Outer Gateway',
    }, token1);
    if (wrongAns.status !== 200 || wrongAns.data.isCorrect !== false) {
      throw new Error(`Expected isCorrect: false, got: ${JSON.stringify(wrongAns)}`);
    }
    console.log('✓ Backend correctly identified wrong answer. Explanation provided:', wrongAns.data.explanation.slice(0, 60) + '...');

    // 12. Complete all 4 stages of Nalanda with correct answers
    console.log('\n[Step 12] Solving all 4 stages of Nalanda Quest...');
    const answers = [
      { stage: 1, ans: 'Ratnodadhi (Ocean of Jewels)' },
      { stage: 2, ans: 'Xuanzang (Hiuen Tsang)' },
      { stage: 3, ans: 'Shunya (The Concept of Zero)' },
      { stage: 4, ans: 'Sushruta Samhita' },
    ];

    for (const item of answers) {
      const res = await request(`/quests/${nalandaSlug}/answer`, 'POST', {
        stage: item.stage,
        answer: item.ans,
      }, token1);
      if (res.status !== 200 || !res.data.isCorrect) {
        throw new Error(`Stage ${item.stage} answer was not accepted as correct: ${JSON.stringify(res)}`);
      }
      console.log(`   ✓ Stage ${item.stage} passed! Awarded +${res.data.xpAwarded} points. Next stage: ${res.data.currentStage}`);
    }

    // 13. User 1 Completes Quest & Claims Rewards
    console.log('\n[Step 13] Completing quest and claiming rewards...');
    const compRes = await request(`/quests/${nalandaSlug}/complete`, 'POST', {}, token1);
    if (compRes.status !== 200 || !compRes.data.success) {
      throw new Error(`Failed to complete quest: ${JSON.stringify(compRes)}`);
    }
    console.log(`✓ Quest completed! XP earned: +${compRes.data.xpEarned} XP. Total user XP: ${compRes.data.totalUserXP}`);
    console.log(`   Badges unlocked: ${compRes.data.newBadges?.join(', ')}`);

    // 14. Verify Duplicate Reward Prevention
    console.log('\n[Step 14] Testing duplicate completion reward prevention...');
    const duplicateComp = await request(`/quests/${nalandaSlug}/complete`, 'POST', {}, token1);
    if (duplicateComp.status !== 200 || duplicateComp.data.alreadyCompleted !== true) {
      throw new Error(`Duplicate completion was not prevented: ${JSON.stringify(duplicateComp)}`);
    }
    console.log('✓ Duplicate XP award successfully prevented. Message:', duplicateComp.data.message);

    // 15. Verify User Isolation: User 1 vs User 2
    console.log('\n[Step 15] Verifying User Isolation between User 1 (Aadrsh) and User 2 (Suresh)...');
    const u1Progress = await request('/quests/progress/me', 'GET', null, token1);
    const u2Progress = await request('/quests/progress/me', 'GET', null, token2);

    console.log(`   User 1 (Aadrsh): Completed Quests = ${u1Progress.data.data.completedQuests}, XP = ${u1Progress.data.data.totalXP}, Rank = #${u1Progress.data.data.globalRank}`);
    console.log(`   User 2 (Suresh): Completed Quests = ${u2Progress.data.data.completedQuests}, XP = ${u2Progress.data.data.totalXP}, Rank = #${u2Progress.data.data.globalRank}`);

    if (u1Progress.data.data.completedQuests < 1 || u2Progress.data.data.completedQuests !== 0) {
      throw new Error('User isolation failure: User 2 is not isolated from User 1 progress!');
    }
    console.log('✓ User Isolation verified: User 1 and User 2 maintain strictly separate quest records and stats.');

    // 16. Verify AI Quest Guide
    console.log('\n[Step 16] Testing AI Quest Guide endpoint: POST /api/ai/quest-guide...');
    const aiRes = await request('/ai/quest-guide', 'POST', {
      message: 'Tell me about Chola Dynasty.',
    }, token1);
    if (aiRes.status !== 200 || !aiRes.data.reply) {
      throw new Error(`AI Guide failed: ${JSON.stringify(aiRes)}`);
    }
    console.log('✓ AI Quest Guide responded with provider:', aiRes.data.provider);
    console.log('   Reply sample:', aiRes.data.reply.slice(0, 100) + '...\n');

    // 17. Verify Leaderboard
    console.log('[Step 17] Testing Global Leaderboard: GET /api/quests/leaderboard...');
    const leadRes = await request('/quests/leaderboard?limit=5', 'GET', null, token1);
    if (leadRes.status !== 200 || leadRes.data.leaderboard.length === 0) {
      throw new Error('Leaderboard returned 0 records');
    }
    console.log('✓ Leaderboard returned real database users:');
    leadRes.data.leaderboard.forEach((p) => {
      console.log(`   #${p.rank} ${p.username} (${p.fullName}) - ${p.totalXP} XP ${p.isCurrentUser ? '[YOU]' : ''}`);
    });

    console.log('\n====================================================');
    console.log('  ALL BHARATQUEST VERIFICATION CHECKS PASSED! (17/17)');
    console.log('====================================================\n');
  } finally {
    // Cleanup server
    try {
      serverProcess.kill();
    } catch {
      // ignore
    }
  }
}

runVerification()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('\n❌ VERIFICATION TEST FAILED:', err);
    process.exit(1);
  });
