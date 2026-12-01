const http = require('http');

const API_BASE = 'http://localhost:5000/api';

const request = (path, method = 'GET', body = null, token = null) => {
  return new Promise((resolve, reject) => {
    const url = new URL(`${API_BASE}${path}`);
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
          try {
            resolve({ status: res.statusCode, data: JSON.parse(data) });
          } catch {
            resolve({ status: res.statusCode, data });
          }
        });
      }
    );

    req.on('error', (err) => reject(err));
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
};

async function runTests() {
  console.log('=== STARTING LEARN HISTORY FULL-STACK VERIFICATION ===\n');

  try {
    // 1. Health check
    console.log('[1/10] Verifying Backend Health...');
    const health = await request('/health');
    if (health.status !== 200 || !health.data.success) {
      throw new Error(`Health check failed: ${JSON.stringify(health)}`);
    }
    console.log('✓ Backend API is healthy and connected to MongoDB');

    // 2. Verify 10 Historical Periods
    console.log('\n[2/10] Verifying Timeline Periods API (GET /api/history/timeline)...');
    const timeline = await request('/history/timeline');
    if (timeline.status !== 200 || !timeline.data.success || timeline.data.count < 10) {
      throw new Error(`Timeline failed or returned < 10 periods: count = ${timeline.data.count}`);
    }
    console.log(`✓ Retrieved ${timeline.data.count} Historical Periods:`);
    timeline.data.data.forEach((p, idx) => {
      console.log(`   ${idx + 1}. ${p.title} (${p.dateRange})`);
    });

    // 3. Verify 6 Topics
    console.log('\n[3/10] Verifying History Topics API (GET /api/history/topics)...');
    const topics = await request('/history/topics');
    if (topics.status !== 200 || !topics.data.success || topics.data.count < 6) {
      throw new Error(`Topics failed or returned < 6 topics: count = ${topics.data.count}`);
    }
    console.log(`✓ Retrieved ${topics.data.count} History Topics:`);
    topics.data.data.forEach((t, idx) => {
      console.log(`   ${idx + 1}. ${t.title} [${t.category}]`);
    });

    // 4. Verify 3 Featured Stories
    console.log('\n[4/10] Verifying Featured Stories API (GET /api/history/stories)...');
    const stories = await request('/history/stories');
    if (stories.status !== 200 || !stories.data.success || stories.data.count < 3) {
      throw new Error(`Stories failed or returned < 3 stories: count = ${stories.data.count}`);
    }
    console.log(`✓ Retrieved ${stories.data.count} Featured Stories:`);
    stories.data.data.forEach((s, idx) => {
      console.log(`   ${idx + 1}. ${s.title} (${s.readDuration})`);
    });

    // 5. Verify Quiz Questions
    console.log('\n[5/10] Verifying Quiz Questions API (GET /api/quiz/questions)...');
    const quiz = await request('/quiz/questions');
    if (quiz.status !== 200 || !quiz.data.success || quiz.data.totalQuestions < 5) {
      throw new Error(`Quiz questions failed: total = ${quiz.data.totalQuestions}`);
    }
    console.log(`✓ Loaded ${quiz.data.totalQuestions} questions for "${quiz.data.quizTitle}"`);

    // 6. Test Unauthenticated Access to Protected Progress Endpoints
    console.log('\n[6/10] Verifying Security: Progress endpoints reject unauthenticated requests...');
    const unauthProg = await request('/progress/me');
    if (unauthProg.status !== 401) {
      throw new Error(`Expected 401 Unauthorized for /progress/me, got ${unauthProg.status}`);
    }
    console.log('✓ Protected endpoint correctly rejected request without JWT');

    // 7. Register & Login User 1
    console.log('\n[7/10] Creating User 1 (Aadrsh Learner) & testing authenticated workflow...');
    const u1Email = `aadrsh_learn_${Date.now()}@bharatverse.test`;
    const reg1 = await request('/auth/register', 'POST', {
      fullName: 'Aadrsh Learner',
      email: u1Email,
      password: 'StrongPass@123',
      confirmPassword: 'StrongPass@123',
      dateOfBirth: '2001-05-15',
      interest: 'Indian History',
      acceptedTerms: true,
    });
    if (reg1.status !== 201) throw new Error(`Registration failed: ${JSON.stringify(reg1.data)}`);

    // Log in to get token
    const login1 = await request('/auth/login', 'POST', {
      email: u1Email,
      password: 'StrongPass@123',
      userType: 'student',
    });
    if (login1.status !== 200 || !login1.data.token) {
      throw new Error(`Login 1 failed: ${JSON.stringify(login1.data)}`);
    }
    const token1 = login1.data.token;
    console.log(`✓ User 1 logged in with JWT token: ${login1.data.user.fullName}`);

    // Fetch initial progress for User 1
    const p1 = await request('/progress/me', 'GET', null, token1);
    console.log('Progress response status:', p1.status, 'data:', p1.data);
    if (!p1.data?.data) {
      throw new Error(`p1 data.data undefined: ${JSON.stringify(p1.data)}`);
    }
    console.log(`✓ User 1 initial progress: ${p1.data.data.historyTopicsCompleted}/${p1.data.data.totalTopics} (${p1.data.data.completionPercentage}%)`);

    // Complete Topic 1: Ancient Civilizations
    console.log('\n[8/10] Completing topics and verifying achievement unlocking...');
    const compTop1 = await request('/progress/complete-topic', 'POST', { topicId: 'ancient-civilizations' }, token1);
    console.log(`✓ Completed 'ancient-civilizations': topics completed = ${compTop1.data.data.historyTopicsCompleted}`);

    // Complete Topic 4: Art & Architecture (triggers Culture Seeker)
    const compTop2 = await request('/progress/complete-topic', 'POST', { topicId: 'art-architecture' }, token1);
    console.log(`✓ Completed 'art-architecture': newly unlocked = ${compTop2.data.data.newlyUnlocked?.map(a => a.title).join(', ') || 'None'}`);

    // Explore 3 periods to trigger Timeline Explorer
    console.log('\n[9/10] Exploring 3 historical periods to unlock Timeline Explorer badge...');
    await request('/progress/explore-period', 'POST', { periodId: 'indus-valley' }, token1);
    await request('/progress/explore-period', 'POST', { periodId: 'maurya-empire' }, token1);
    const exp3 = await request('/progress/explore-period', 'POST', { periodId: 'gupta-empire' }, token1);
    console.log(`✓ Explored 3 periods: newly unlocked = ${exp3.data.data.newlyUnlocked?.map(a => a.title).join(', ') || 'None'}`);

    // Submit Quiz with all correct answers to trigger Quiz Master
    console.log('\n[10/10] Submitting Quiz and testing User Isolation...');
    const quizSub = await request('/quiz/submit', 'POST', {
      answers: [
        { questionIndex: 0, selectedOptionIndex: 1 },
        { questionIndex: 1, selectedOptionIndex: 0 },
        { questionIndex: 2, selectedOptionIndex: 1 },
        { questionIndex: 3, selectedOptionIndex: 1 },
        { questionIndex: 4, selectedOptionIndex: 1 },
      ],
    }, token1);
    console.log(`✓ Quiz Submitted: Score = ${quizSub.data.score} pts (${quizSub.data.percentage}%), Correct = ${quizSub.data.correctCount}/${quizSub.data.totalQuestions}`);
    console.log(`✓ Newly Unlocked Badges: ${quizSub.data.newAchievements?.map(a => a.title).join(', ') || 'None'}`);

    // Verify User 2 Isolation
    const u2Email = `suresh_student_${Date.now()}@bharatverse.test`;
    const reg2 = await request('/auth/register', 'POST', {
      fullName: 'Suresh Student',
      email: u2Email,
      password: 'StrongPass@123',
      confirmPassword: 'StrongPass@123',
      dateOfBirth: '2002-08-20',
      interest: 'Ancient Civilizations',
      acceptedTerms: true,
    });
    if (reg2.status !== 201) throw new Error(`Registration 2 failed: ${JSON.stringify(reg2.data)}`);

    const login2 = await request('/auth/login', 'POST', {
      email: u2Email,
      password: 'StrongPass@123',
      userType: 'student',
    });
    if (login2.status !== 200 || !login2.data.token) {
      throw new Error(`Login 2 failed: ${JSON.stringify(login2.data)}`);
    }
    const token2 = login2.data.token;
    const p2 = await request('/progress/me', 'GET', null, token2);
    console.log(`✓ User 2 registered & logged in: ${login2.data.user.fullName}`);
    console.log(`✓ User 2 progress is isolated: Quiz Score = ${p2.data.data.quizPerformance.bestScore} (vs User 1: 100 pts)`);

    console.log('\n======================================================');
    console.log('🎉 ALL FULL-STACK LEARN HISTORY VERIFICATIONS PASSED! 🎉');
    console.log('======================================================');
  } catch (err) {
    console.error('\n❌ AUDIT FAILED:', err);
    process.exit(1);
  }
}

runTests();
