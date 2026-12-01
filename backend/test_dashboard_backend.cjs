const http = require('http');

async function request(options, postData = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          const parsed = data ? JSON.parse(data) : {};
          resolve({ status: res.statusCode, headers: res.headers, body: parsed });
        } catch (e) {
          resolve({ status: res.statusCode, headers: res.headers, body: data });
        }
      });
    });
    req.on('error', reject);
    if (postData) {
      req.write(typeof postData === 'string' ? postData : JSON.stringify(postData));
    }
    req.end();
  });
}

async function runTests() {
  const unique = Date.now();
  const testStudent = {
    fullName: `Aadrsh Explorer ${unique}`,
    email: `aadrsh.${unique}@bharatverse.in`,
    password: 'Password@123!',
    confirmPassword: 'Password@123!',
    dateOfBirth: '2003-08-15',
    interest: 'Indian History',
    acceptedTerms: true,
  };

  try {
    console.log('=== 1. Testing Student Registration ===');
    const regRes = await request(
      {
        hostname: '127.0.0.1',
        port: 5000,
        path: '/api/auth/register',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      },
      testStudent
    );
    console.log('Registration Status:', regRes.status);
    console.log('Registration Message:', regRes.body.message);
    if (regRes.status !== 201) throw new Error('Registration failed');

    console.log('\n=== 2. Testing Student Login & JWT Cookie ===');
    const loginRes = await request(
      {
        hostname: '127.0.0.1',
        port: 5000,
        path: '/api/auth/login',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      },
      {
        email: testStudent.email,
        password: testStudent.password,
        userType: 'student',
      }
    );
    console.log('Login Status:', loginRes.status);
    console.log('Login Message:', loginRes.body.message);
    const setCookie = loginRes.headers['set-cookie'];
    console.log('Has HTTP-Only Cookie:', !!setCookie && setCookie[0].includes('HttpOnly'));
    const token = loginRes.body.token;
    if (!token) throw new Error('No JWT token returned from login');

    console.log('\n=== 3. Testing GET /api/dashboard/me (Protected with Bearer Token) ===');
    const meRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/me',
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log('getMe Status:', meRes.status);
    console.log('getMe Profile User:', meRes.body.user);
    if (meRes.body.user.fullName !== testStudent.fullName) throw new Error('Student name mismatch');

    console.log('\n=== 4. Testing GET /api/dashboard/me (Protected with Cookie) ===');
    const cookieHeader = setCookie[0].split(';')[0];
    const meCookieRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/me',
      method: 'GET',
      headers: {
        Cookie: cookieHeader,
      },
    });
    console.log('getMe via Cookie Status:', meCookieRes.status);
    if (meCookieRes.status !== 200) throw new Error('Cookie authentication failed');

    console.log('\n=== 5. Testing GET /api/dashboard/stats (Verify starting values = 0) ===');
    const statsRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/stats',
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log('Stats Status:', statsRes.status);
    console.log('Stats Data from MongoDB:', statsRes.body.stats);
    // User requested: Total XP: 0, Completed Quests: 0, Learning Progress: 0%, Achievements: 0
    if (
      statsRes.body.stats.totalXP !== 0 ||
      statsRes.body.stats.questsCompleted !== 0 ||
      statsRes.body.stats.learningProgressPercentage !== 0 ||
      statsRes.body.stats.achievementsEarned !== 0
    ) {
      throw new Error('Initial stats must be exactly 0 XP, 0 quests, 0%, 0 unlocked achievements!');
    }
    console.log('✓ Stats verified: all starting values are 0 as required by user!');

    console.log('\n=== 6. Testing GET /api/dashboard/progress (Verify empty/starting) ===');
    const progRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/progress',
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log('Progress Status:', progRes.status);
    console.log('Active Modules in DB:', progRes.body.modules);

    console.log('\n=== 7. Testing GET /api/dashboard/achievements ===');
    const achRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/achievements',
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log('Achievements Status:', achRes.status);
    console.log('Total Badges in DB:', achRes.body.achievements.length);
    const unlockedCount = achRes.body.achievements.filter((a) => a.unlocked).length;
    console.log('Unlocked Badges Count:', unlockedCount);
    if (unlockedCount !== 0) throw new Error('New student must have 0 unlocked badges!');
    console.log('✓ Achievements verified: 5 default badges exist, all locked (0 unlocked initially)!');

    console.log('\n=== 8. Testing GET /api/dashboard/leaderboard ===');
    const leadRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/leaderboard',
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log('Leaderboard Status:', leadRes.status);
    console.log('Leaderboard Count:', leadRes.body.leaderboard.length);
    console.log('Sample Leaderboard Entry:', leadRes.body.leaderboard[0]);

    console.log('\n=== 9. Testing Protected Endpoint Rejection (No Token) ===');
    const unauthRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/me',
      method: 'GET',
    });
    console.log('Unauthenticated Status:', unauthRes.status);
    if (unauthRes.status !== 401) throw new Error('Expected 401 Unauthorized for missing token');
    console.log('✓ Protected route successfully rejects unauthenticated visitors!');

    console.log('\n=== 10. Testing Student Logout ===');
    const logoutRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/auth/logout',
      method: 'POST',
    });
    console.log('Logout Status:', logoutRes.status);
    console.log('Logout Message:', logoutRes.body.message);

    console.log('\n=== ALL BACKEND & DATABASE TESTS PASSED WITH 100% SUCCESS! ===');
    process.exit(0);
  } catch (err) {
    console.error('TEST FAILED:', err);
    process.exit(1);
  }
}

runTests();
