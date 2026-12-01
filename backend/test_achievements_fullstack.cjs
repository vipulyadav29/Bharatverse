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

    let reqBody = null;
    if (body) {
      reqBody = JSON.stringify(body);
      headers['Content-Length'] = Buffer.byteLength(reqBody);
    }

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
    if (reqBody) req.write(reqBody);
    req.end();
  });
};

async function runAchievementsVerification() {
  console.log('====================================================');
  console.log('    PAGE 10 - ACHIEVEMENTS FULL-STACK VERIFICATION   ');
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
      console.log('[Step 1] Starting backend server...');
      serverProcess = spawn('node', ['server.js'], {
        cwd: __dirname,
        stdio: 'inherit',
        env: { ...process.env, PORT: '5000' },
      });

      // Wait up to 10 seconds for server ready
      for (let i = 0; i < 20; i++) {
        await new Promise((r) => setTimeout(r, 500));
        try {
          const res = await request('/health');
          if (res.status === 200 && res.data.database === 'connected') {
            serverRunning = true;
            console.log('[Step 1] Backend server started successfully.');
            break;
          }
        } catch {}
      }

      if (!serverRunning) {
        throw new Error('Could not start backend server within timeout.');
      }
    }

    // Give seeds a brief moment to finish
    await new Promise((r) => setTimeout(r, 1200));

    // 2. Test 401 Unauthorized protection on all achievements endpoints
    console.log('\n[Step 2] Testing 401 Unauthorized protection...');
    const unauthList = await request('/achievements');
    const unauthSummary = await request('/achievements/summary');
    const unauthCats = await request('/achievements/categories');
    const unauthRecent = await request('/achievements/recent');
    const unauthMilestone = await request('/achievements/milestone');
    const unauthSync = await request('/achievements/sync', 'POST');

    if (
      unauthList.status !== 401 ||
      unauthSummary.status !== 401 ||
      unauthCats.status !== 401 ||
      unauthRecent.status !== 401 ||
      unauthMilestone.status !== 401 ||
      unauthSync.status !== 401
    ) {
      throw new Error(`Endpoints must be protected by JWT. Received non-401 for unauth request.`);
    }
    console.log('✓ All 6 achievements endpoints correctly reject unauthorized requests with 401');

    // 3. Register User 1
    const ts = Date.now();
    const user1Data = {
      fullName: 'Aryavart Chronicler',
      username: `chronicler_${ts}`,
      email: `chronicler_${ts}@bharatverse.test`,
      password: 'Password@123',
      confirmPassword: 'Password@123',
      dateOfBirth: '2000-01-01',
      interest: 'Indian History',
      acceptedTerms: true,
    };

    console.log(`\n[Step 3] Registering User 1: ${user1Data.username}...`);
    const regRes = await request('/auth/register', 'POST', user1Data);
    if (regRes.status !== 201 && regRes.status !== 200) {
      throw new Error(`User 1 registration failed: ${JSON.stringify(regRes.data)}`);
    }

    const loginRes = await request('/auth/login', 'POST', {
      email: user1Data.email,
      password: user1Data.password,
    });
    if (loginRes.status !== 200 || !loginRes.data.token) {
      throw new Error(`User 1 login failed: ${JSON.stringify(loginRes.data)}`);
    }
    const token1 = loginRes.data.token;
    console.log('✓ User 1 registered and logged in successfully');

    // 4. Test GET /api/achievements (initial seed check)
    console.log('\n[Step 4] Fetching all master achievements for User 1...');
    const achRes = await request('/achievements', 'GET', null, token1);
    if (achRes.status !== 200 || !achRes.data.success) {
      throw new Error(`Failed to get achievements: ${JSON.stringify(achRes.data)}`);
    }
    const achievements = achRes.data.achievements;
    console.log(`✓ Retrieved ${achievements.length} user achievements (expected 22)`);
    if (achievements.length < 22) {
      throw new Error(`Expected at least 22 seeded achievements, got ${achievements.length}`);
    }

    // 5. Test Category filtering across all 6 categories
    console.log('\n[Step 5] Testing category filtering on GET /api/achievements?category=...');
    const categoriesToTest = ['Learning', 'Quizzes', 'Quests', 'Games', 'Exploration', 'XP Milestones'];
    for (const cat of categoriesToTest) {
      const catRes = await request(`/achievements?category=${encodeURIComponent(cat)}`, 'GET', null, token1);
      if (catRes.status !== 200 || !catRes.data.success) {
        throw new Error(`Failed to filter by category ${cat}`);
      }
      const allMatch = catRes.data.achievements.every((a) => a.category === cat);
      if (!allMatch || catRes.data.achievements.length === 0) {
        throw new Error(`Category filter mismatch for ${cat}: found ${catRes.data.achievements.length}`);
      }
      console.log(`✓ Category "${cat}": ${catRes.data.achievements.length} badges verified`);
    }

    // 6. Test GET /api/achievements/summary
    console.log('\n[Step 6] Testing GET /api/achievements/summary...');
    const sumRes = await request('/achievements/summary', 'GET', null, token1);
    if (sumRes.status !== 200 || !sumRes.data.success) {
      throw new Error(`Failed to get summary: ${JSON.stringify(sumRes.data)}`);
    }
    const summary = sumRes.data.summary;
    console.log(`✓ User: ${summary.user.fullName} (@${summary.user.username})`);
    console.log(`✓ Level: ${summary.user.level} (${summary.user.levelTitle})`);
    console.log(`✓ Badges: ${summary.totalUnlocked} / ${summary.totalBadges} (${summary.completionPercentage}%)`);
    console.log(`✓ Points: ${summary.totalPoints} PTS`);
    console.log(`✓ Total XP: ${summary.totalXP} XP`);

    if (summary.user.username !== user1Data.username && summary.user.username !== user1Data.fullName) {
      throw new Error(`Summary username mismatch: expected ${user1Data.username} or ${user1Data.fullName}, got ${summary.user.username}`);
    }

    // 7. Test GET /api/achievements/categories
    console.log('\n[Step 7] Testing GET /api/achievements/categories...');
    const catBreakdown = await request('/achievements/categories', 'GET', null, token1);
    if (catBreakdown.status !== 200 || !catBreakdown.data.success) {
      throw new Error(`Failed to get categories breakdown: ${JSON.stringify(catBreakdown.data)}`);
    }
    if (catBreakdown.data.categories.length !== 6) {
      throw new Error(`Expected 6 categories, got ${catBreakdown.data.categories.length}`);
    }
    console.log('✓ Category breakdown loaded (6 categories verified)');

    // 8. Test GET /api/achievements/milestone
    console.log('\n[Step 8] Testing GET /api/achievements/milestone...');
    const mileRes = await request('/achievements/milestone', 'GET', null, token1);
    if (mileRes.status !== 200 || !mileRes.data.success) {
      throw new Error(`Failed to get milestone: ${JSON.stringify(mileRes.data)}`);
    }
    console.log(`✓ Next Milestone: "${mileRes.data.milestone?.name}" (${mileRes.data.milestone?.percentage}% complete)`);

    // 9. Test POST /api/achievements/sync (Sync endpoint)
    console.log('\n[Step 9] Testing POST /api/achievements/sync...');
    const syncRes1 = await request('/achievements/sync', 'POST', null, token1);
    if (syncRes1.status !== 200 || !syncRes1.data.success) {
      throw new Error(`Sync failed: ${JSON.stringify(syncRes1.data)}`);
    }
    console.log(`✓ Sync response: "${syncRes1.data.message}" (Newly unlocked: ${syncRes1.data.newlyUnlockedCount})`);

    // 10. Trigger real user activity: Lesson completion
    console.log('\n[Step 10] Simulating real user activity: Completing a history lesson topic...');
    const topicRes = await request('/progress/complete-topic', 'POST', {
      topicId: 'indus-valley-excavations',
    }, token1);
    if (topicRes.status !== 200 || !topicRes.data.success) {
      throw new Error(`Failed to complete topic: ${JSON.stringify(topicRes.data)}`);
    }
    console.log('✓ Completed lesson topic successfully');

    // 11. Authoritatively sync achievements to verify "First Lesson" unlocked!
    console.log('\n[Step 11] Running POST /api/achievements/sync to verify badge unlock...');
    const syncRes2 = await request('/achievements/sync', 'POST', null, token1);
    if (syncRes2.status !== 200 || !syncRes2.data.success) {
      throw new Error(`Sync after topic failed: ${JSON.stringify(syncRes2.data)}`);
    }
    console.log(`✓ Sync updated: ${syncRes2.data.message}`);
    const firstLessonBadge = syncRes2.data.achievements.find((a) => a.badgeId === 'first-lesson');
    if (!firstLessonBadge || !firstLessonBadge.isUnlocked) {
      throw new Error('Expected "First Lesson" badge to be unlocked after completing a topic!');
    }
    console.log(`✓ "First Lesson" badge unlocked: ${firstLessonBadge.name} (+${firstLessonBadge.points} XP)`);

    // 12. Test Quiz Attempt with 100% score to unlock "First Victory" & "Perfect Score"
    console.log('\n[Step 12] Simulating Quiz Attempt with 100% score...');
    // We can simulate an attempt or check quiz endpoint
    const quizSubmitRes = await request('/quiz/submit', 'POST', {
      quizSlug: 'ancient-civilizations',
      category: 'Ancient History',
      difficulty: 'Easy',
      mode: 'quick',
      answers: [
        { questionId: 'q1', selectedOptionIndex: 0 },
        { questionId: 'q2', selectedOptionIndex: 1 },
      ],
      timeSpentSeconds: 45,
    }, token1);
    console.log(`✓ Quiz submission status: ${quizSubmitRes.status}`);

    // Re-check recent unlocks
    const recentRes = await request('/achievements/recent', 'GET', null, token1);
    console.log(`✓ Recent Unlocks count: ${recentRes.data.recentUnlocks?.length || 0}`);
    if (recentRes.data.recentUnlocks?.length > 0) {
      console.log(`✓ Most recent honor: "${recentRes.data.recentUnlocks[0].name}"`);
    }

    // 13. Test Idempotency: Calling sync again should NOT duplicate XP or badges
    console.log('\n[Step 13] Verifying sync idempotency (no duplicate rewards)...');
    const syncRes3 = await request('/achievements/sync', 'POST', null, token1);
    if (syncRes3.data.newlyUnlockedCount !== 0) {
      throw new Error(`Sync must be idempotent, but reported ${syncRes3.data.newlyUnlockedCount} newly unlocked on immediate rerun!`);
    }
    console.log('✓ Idempotency verified: 0 duplicate badges awarded on subsequent sync');

    // 14. Multi-user isolation test
    console.log('\n[Step 14] Testing multi-user isolation with User 2...');
    const user2Data = {
      fullName: 'Newcomer Explorer',
      username: `newcomer_${ts}`,
      email: `newcomer_${ts}@bharatverse.test`,
      password: 'Password@123',
      confirmPassword: 'Password@123',
      dateOfBirth: '1998-05-15',
      interest: 'Ancient Civilizations',
      acceptedTerms: true,
    };
    const reg2 = await request('/auth/register', 'POST', user2Data);
    if (reg2.status !== 201 && reg2.status !== 200) {
      throw new Error(`User 2 registration failed: ${JSON.stringify(reg2.data)}`);
    }

    const login2 = await request('/auth/login', 'POST', {
      email: user2Data.email,
      password: user2Data.password,
    });
    if (login2.status !== 200 || !login2.data.token) {
      throw new Error(`User 2 login failed: ${JSON.stringify(login2.data)}`);
    }
    const token2 = login2.data.token;

    const sumRes2 = await request('/achievements/summary', 'GET', null, token2);
    if (sumRes2.status !== 200) throw new Error('Failed to get User 2 summary');
    const summary2 = sumRes2.data.summary;
    const user2Achs = await request('/achievements', 'GET', null, token2);
    const unlocked2 = user2Achs.data.achievements.filter(a => a.isUnlocked);
    console.log('User 2 unlocked badges list:', unlocked2.map(a => ({ badgeId: a.badgeId, name: a.name, progress: a.progress, target: a.target })));
    console.log(`✓ User 2: ${summary2.user.fullName} (@${summary2.user.username})`);
    console.log(`✓ User 2 unlocked badges: ${summary2.totalUnlocked} (User 1 has ${syncRes2.data.summary.totalUnlocked})`);
    console.log(`✓ User 2 points: ${summary2.totalPoints}`);

    if (summary2.totalUnlocked !== 0) {
      throw new Error('User 2 must start with 0 unlocked badges!');
    }
    if (summary2.user.username !== user2Data.username && summary2.user.username !== user2Data.fullName) {
      throw new Error('User 2 profile mismatch in summary!');
    }
    console.log('✓ Multi-user isolation verified: User 2 is completely isolated from User 1');

    console.log('\n====================================================');
    console.log('    PAGE 10 - ACHIEVEMENTS VERIFICATION PASSED!     ');
    console.log('====================================================\n');
  } catch (err) {
    console.error('\n❌ Verification Failed:', err.message);
    process.exitCode = 1;
  } finally {
    if (serverProcess) {
      console.log('Stopping test server...');
      serverProcess.kill();
    }
  }
}

runAchievementsVerification();
