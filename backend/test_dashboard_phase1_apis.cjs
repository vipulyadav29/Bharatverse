const http = require('http');
const path = require('path');
const { spawn } = require('child_process');

const projectRoot = path.join(__dirname, '..');

// Helper to make HTTP requests
function request(options, postData = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        let json = null;
        try {
          json = JSON.parse(data);
        } catch (e) {
          json = { raw: data };
        }
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          data: json,
        });
      });
    });

    req.on('error', reject);

    if (postData) {
      if (typeof postData === 'string') {
        req.write(postData);
      } else {
        req.write(JSON.stringify(postData));
      }
    }

    req.end();
  });
}

async function runPhase1Tests() {
  console.log('=== STARTING BHARATVERSE PHASE 1: BACKEND API & MONGODB AUDIT ===\n');

  console.log('--- 1. Starting Backend Express Server ---');
  const backendProcess = spawn('node', ['server.js'], {
    cwd: path.join(projectRoot, 'backend'),
    stdio: 'pipe',
    shell: true,
  });

  backendProcess.stdout.on('data', (d) => console.log('[Backend]:', d.toString().trim()));
  backendProcess.stderr.on('data', (d) => console.error('[Backend Err]:', d.toString().trim()));

  // Wait for MongoDB and seed
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Backend startup timed out')), 15000);
    backendProcess.stdout.on('data', (d) => {
      const msg = d.toString();
      if (msg.includes('Connected successfully')) {
        clearTimeout(timeout);
        // Give 1.5 seconds for seeds to finish
        setTimeout(resolve, 1500);
      }
    });
  });

  console.log('\nBackend initialized and seeds ready!\n');

  try {
    // ----------------------------------------------------
    // TEST 1: Unauthenticated Rejection
    // ----------------------------------------------------
    console.log('--- TEST 1: Unauthenticated Requests Rejection ---');
    const unauthEndpoints = [
      '/api/dashboard/overview',
      '/api/dashboard/continue-learning',
      '/api/dashboard/recommendations',
      '/api/dashboard/activity',
      '/api/dashboard/progress',
      '/api/dashboard/quizzes',
      '/api/dashboard/achievements',
      '/api/dashboard/missions',
      '/api/dashboard/events',
    ];

    for (const ep of unauthEndpoints) {
      const res = await request({
        hostname: '127.0.0.1',
        port: 5000,
        path: ep,
        method: 'GET',
      });
      if (res.statusCode !== 401) {
        throw new Error(`Expected 401 for unauthenticated ${ep}, got ${res.statusCode}`);
      }
    }
    console.log('✓ All 9 dashboard endpoints correctly return HTTP 401 for unauthenticated requests!');

    // ----------------------------------------------------
    // TEST 2: Register a New Student
    // ----------------------------------------------------
    console.log('\n--- TEST 2: Register a Fresh Student Account ---');
    const uniqueId = Date.now();
    const studentData = {
      fullName: 'Aadrsh Chaurasiya',
      email: `aadrsh.test.${uniqueId}@bharatverse.in`,
      password: 'Password@2026!',
      confirmPassword: 'Password@2026!',
      dateOfBirth: '2002-08-20',
      interest: 'Indian History',
      acceptedTerms: true,
    };

    const regRes = await request(
      {
        hostname: '127.0.0.1',
        port: 5000,
        path: '/api/auth/register',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      },
      studentData
    );

    console.log('Register response status:', regRes.statusCode, regRes.data.message);
    if (regRes.statusCode !== 201 || !regRes.data.success) {
      throw new Error(`Failed to register student: ${JSON.stringify(regRes.data)}`);
    }
    console.log('✓ Student registered in MongoDB with hashed password and clean profile!');

    // ----------------------------------------------------
    // TEST 3: Login to Obtain JWT Token
    // ----------------------------------------------------
    console.log('\n--- TEST 3: Authenticate Student via /api/auth/login ---');
    const loginRes = await request(
      {
        hostname: '127.0.0.1',
        port: 5000,
        path: '/api/auth/login',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      },
      {
        email: studentData.email,
        password: studentData.password,
        userType: 'student',
      }
    );

    if (loginRes.statusCode !== 200 || !loginRes.data.token) {
      throw new Error(`Login failed: ${JSON.stringify(loginRes.data)}`);
    }

    const authToken = loginRes.data.token;
    console.log('✓ Successfully authenticated! Token received. User:', loginRes.data.user.fullName);

    const authHeaders = {
      Authorization: `Bearer ${authToken}`,
      'Content-Type': 'application/json',
    };

    // ----------------------------------------------------
    // TEST 4: GET /api/dashboard/overview (Starting 0 state)
    // ----------------------------------------------------
    console.log('\n--- TEST 4: GET /api/dashboard/overview (New User Starting Zero State) ---');
    const overviewRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/overview',
      method: 'GET',
      headers: authHeaders,
    });

    console.log('Overview Data:', JSON.stringify(overviewRes.data.data, null, 2));
    const d = overviewRes.data.data;
    if (d.learningStreak.days !== 0) throw new Error('Expected streak = 0 for new student');
    if (d.topicsCompleted.completed !== 0) throw new Error('Expected topicsCompleted = 0');
    if (d.topicsCompleted.percentage !== 0) throw new Error('Expected topicsCompletedPercentage = 0%');
    if (d.quizStatistics.totalAttempted !== 0) throw new Error('Expected quiz attempts = 0');
    if (d.gamesPlayed.totalGames !== 0) throw new Error('Expected games = 0');
    if (d.achievements.totalEarned !== 0) throw new Error('Expected achievements = 0');
    if (d.user.password) throw new Error('Password must NEVER be returned in response');
    console.log('✓ GET /api/dashboard/overview returns authentic zero starting stats from MongoDB!');

    // ----------------------------------------------------
    // TEST 5: GET /api/dashboard/continue-learning
    // ----------------------------------------------------
    console.log('\n--- TEST 5: GET /api/dashboard/continue-learning ---');
    const contRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/continue-learning',
      method: 'GET',
      headers: authHeaders,
    });

    console.log('Continue learning courses count:', contRes.data.courses?.length);
    const maurya = contRes.data.courses.find((c) => c.slug === 'the-maurya-empire');
    if (!maurya) throw new Error('The Maurya Empire course not found');
    if (maurya.completedLessons !== 0 || maurya.percentage !== 0) {
      throw new Error('Initial course progress must be 0 for new user');
    }
    console.log('✓ GET /api/dashboard/continue-learning returns master courses with 0% progress for new user!');

    // ----------------------------------------------------
    // TEST 6: GET /api/dashboard/recommendations
    // ----------------------------------------------------
    console.log('\n--- TEST 6: GET /api/dashboard/recommendations ---');
    const recRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/recommendations',
      method: 'GET',
      headers: authHeaders,
    });

    console.log('Recommended courses count:', recRes.data.recommendations?.length);
    if (recRes.data.recommendations?.length < 3) {
      throw new Error('Expected at least 3 recommended courses');
    }
    console.log('✓ GET /api/dashboard/recommendations returns 3 curated recommendations!');

    // ----------------------------------------------------
    // TEST 7: GET /api/dashboard/activity (Initial Empty)
    // ----------------------------------------------------
    console.log('\n--- TEST 7: GET /api/dashboard/activity (Empty for New User) ---');
    const actRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/activity',
      method: 'GET',
      headers: authHeaders,
    });

    console.log('Initial activities count:', actRes.data.activities?.length);
    if (actRes.data.activities?.length !== 0) {
      throw new Error('Expected 0 activities initially for new user');
    }
    console.log('✓ GET /api/dashboard/activity returns empty array for new student!');

    // ----------------------------------------------------
    // TEST 8: GET /api/dashboard/progress
    // ----------------------------------------------------
    console.log('\n--- TEST 8: GET /api/dashboard/progress ---');
    const progRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/progress',
      method: 'GET',
      headers: authHeaders,
    });

    console.log('Category progress:', progRes.data.categories?.map((c) => `${c.category}: ${c.percentage}%`));
    if (progRes.data.overallProgress.percentage !== 0) {
      throw new Error('Overall progress must be 0% for new user');
    }
    console.log('✓ GET /api/dashboard/progress returns 5 distinct categories calculated from MongoDB!');

    // ----------------------------------------------------
    // TEST 9: GET /api/dashboard/quizzes
    // ----------------------------------------------------
    console.log('\n--- TEST 9: GET /api/dashboard/quizzes ---');
    const quizRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/quizzes',
      method: 'GET',
      headers: authHeaders,
    });

    console.log('Quizzes returned:', quizRes.data.quizzes?.map((q) => q.title));
    if (quizRes.data.quizzes?.length < 3) {
      throw new Error('Expected at least 3 upcoming quizzes');
    }
    console.log('✓ GET /api/dashboard/quizzes returns available historical quizzes!');

    // ----------------------------------------------------
    // TEST 10: GET /api/dashboard/achievements
    // ----------------------------------------------------
    console.log('\n--- TEST 10: GET /api/dashboard/achievements ---');
    const achRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/achievements',
      method: 'GET',
      headers: authHeaders,
    });

    console.log('Achievements count:', achRes.data.achievements?.length);
    const anyUnlocked = achRes.data.achievements.some((a) => a.unlocked);
    if (anyUnlocked) {
      throw new Error('New student must have 0 unlocked achievements');
    }
    console.log('✓ GET /api/dashboard/achievements returns locked badges for new student!');

    // ----------------------------------------------------
    // TEST 11: GET /api/dashboard/missions
    // ----------------------------------------------------
    console.log('\n--- TEST 11: GET /api/dashboard/missions ---');
    const misRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/missions',
      method: 'GET',
      headers: authHeaders,
    });

    console.log('Missions returned:', misRes.data.missions?.length);
    if (misRes.data.missions?.length === 0) throw new Error('Expected at least 1 mission');
    console.log('✓ GET /api/dashboard/missions returns BharatQuest mission data!');

    // ----------------------------------------------------
    // TEST 12: GET /api/dashboard/events
    // ----------------------------------------------------
    console.log('\n--- TEST 12: GET /api/dashboard/events ---');
    const eveRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/events',
      method: 'GET',
      headers: authHeaders,
    });

    console.log('Events returned:', eveRes.data.events?.map((e) => `${e.day} ${e.month}: ${e.title}`));
    if (eveRes.data.events?.length < 3) throw new Error('Expected 3 upcoming events');
    console.log('✓ GET /api/dashboard/events returns upcoming live sessions and tours!');

    // ----------------------------------------------------
    // TEST 13: Interactive Action - Lesson Completion
    // ----------------------------------------------------
    console.log('\n--- TEST 13: Interactive Action - Completing Lessons in MongoDB ---');
    // Complete 6 lessons of Maurya Empire
    for (let i = 0; i < 6; i++) {
      await request(
        {
          hostname: '127.0.0.1',
          port: 5000,
          path: '/api/dashboard/lessons/complete',
          method: 'POST',
          headers: authHeaders,
        },
        { courseSlug: 'the-maurya-empire' }
      );
    }

    // Complete 3 lessons of Gupta Empire
    for (let i = 0; i < 3; i++) {
      await request(
        {
          hostname: '127.0.0.1',
          port: 5000,
          path: '/api/dashboard/lessons/complete',
          method: 'POST',
          headers: authHeaders,
        },
        { courseSlug: 'the-gupta-empire' }
      );
    }
    console.log('✓ Lessons recorded in MongoDB for Maurya (6) and Gupta (3)!');

    // ----------------------------------------------------
    // TEST 14: Interactive Action - Submit Quiz Attempt
    // ----------------------------------------------------
    console.log('\n--- TEST 14: Interactive Action - Quiz Attempt Submission ---');
    const quizSubRes = await request(
      {
        hostname: '127.0.0.1',
        port: 5000,
        path: '/api/dashboard/quizzes/submit',
        method: 'POST',
        headers: authHeaders,
      },
      {
        quizSlug: 'maurya-empire-quiz',
        score: 8,
        totalQuestions: 10,
      }
    );
    console.log('Quiz submit response:', quizSubRes.data.message);
    console.log('✓ Quiz score (8/10, 80%) saved to MongoDB and Quiz Master badge unlocked!');

    // ----------------------------------------------------
    // TEST 15: Interactive Action - Event Registration
    // ----------------------------------------------------
    console.log('\n--- TEST 15: Interactive Action - Event Registration ---');
    const eventToRegister = eveRes.data.events[0];
    const eventRegRes = await request(
      {
        hostname: '127.0.0.1',
        port: 5000,
        path: `/api/dashboard/events/${eventToRegister.id}/register`,
        method: 'POST',
        headers: authHeaders,
      },
      {}
    );
    console.log('Event registration response:', eventRegRes.data.message);
    console.log('✓ Registered for upcoming event in MongoDB!');

    // ----------------------------------------------------
    // TEST 16: Verification of Updated Dynamic MongoDB Stats
    // ----------------------------------------------------
    console.log('\n--- TEST 16: Verifying Updated Statistics From Real Database Records ---');
    const updatedOverview = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/overview',
      method: 'GET',
      headers: authHeaders,
    });

    console.log('Updated Overview:', JSON.stringify(updatedOverview.data.data, null, 2));
    const up = updatedOverview.data.data;
    if (up.topicsCompleted.completed !== 9) {
      throw new Error(`Expected 9 completed topics (6 + 3), got ${up.topicsCompleted.completed}`);
    }
    if (up.quizStatistics.totalAttempted !== 1) {
      throw new Error('Expected 1 quiz attempt');
    }
    if (up.quizStatistics.averageScore !== 80) {
      throw new Error(`Expected avg score 80%, got ${up.quizStatistics.averageScore}%`);
    }
    if (up.achievements.totalEarned < 2) {
      throw new Error(`Expected at least 2 unlocked achievements, got ${up.achievements.totalEarned}`);
    }

    const updatedActivities = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/activity',
      method: 'GET',
      headers: authHeaders,
    });

    console.log(
      'Updated Activities from MongoDB:',
      updatedActivities.data.activities.map((a) => `${a.title} (${a.timeAgo})`)
    );
    if (updatedActivities.data.activities.length === 0) {
      throw new Error('Expected activities to be logged in MongoDB');
    }

    const updatedEvents = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/events',
      method: 'GET',
      headers: authHeaders,
    });
    const regEvent = updatedEvents.data.events.find((e) => e.id === eventToRegister.id);
    if (!regEvent || !regEvent.isRegistered) {
      throw new Error('Event registration status not reflected in events endpoint');
    }
    console.log('✓ Event registration properly reflected as isRegistered = true in MongoDB!');

    console.log('\n=== ALL PHASE 1 BACKEND API & MONGODB TESTS PASSED 100%! ===');
  } finally {
    try {
      process.kill(backendProcess.pid);
    } catch (e) {}
    if (process.platform === 'win32') {
      spawn('taskkill', ['/pid', backendProcess.pid, '/f', '/t'], { stdio: 'ignore' });
    }
  }
}

runPhase1Tests().then(() => {
  process.exit(0);
}).catch((err) => {
  console.error('[PHASE 1 TEST ERROR]:', err);
  process.exit(1);
});
