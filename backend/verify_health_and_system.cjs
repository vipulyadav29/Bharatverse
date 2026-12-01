const http = require('http');
const path = require('path');
const { spawn } = require('child_process');

const projectRoot = 'c:\\Users\\AADRSH\\OneDrive\\Desktop\\sem_project';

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

async function verifyAll() {
  console.log('=== STARTING BHARATVERSE HEALTH & SYSTEM AUDIT ===\n');

  console.log('--- Starting Backend Server ---');
  const backendProcess = spawn('node', ['server.js'], {
    cwd: path.join(projectRoot, 'backend'),
    stdio: 'pipe',
    shell: true,
  });

  backendProcess.stdout.on('data', (d) => console.log('[Backend]:', d.toString().trim()));
  backendProcess.stderr.on('data', (d) => console.error('[Backend Err]:', d.toString().trim()));

  // Wait for MongoDB and seed ready
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Backend startup timed out')), 15000);
    backendProcess.stdout.on('data', (d) => {
      const msg = d.toString();
      if (msg.includes('Connected successfully')) {
        clearTimeout(timeout);
        setTimeout(resolve, 1500);
      }
    });
  });

  try {
    // ----------------------------------------------------
    // CHECK 1: GET /api/health and GET / (MongoDB connection status)
    // ----------------------------------------------------
    console.log('\n--- CHECK 1: Health Check Endpoints (/api/health and /) ---');
    const healthRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/health',
      method: 'GET',
    });

    console.log('GET /api/health Response:', JSON.stringify(healthRes.data, null, 2));
    if (healthRes.statusCode !== 200) {
      throw new Error(`Expected HTTP 200, got ${healthRes.statusCode}`);
    }
    if (healthRes.data.success !== true) throw new Error('Expected success: true');
    if (healthRes.data.message !== 'BharatVerse API is running') {
      throw new Error(`Expected message "BharatVerse API is running", got "${healthRes.data.message}"`);
    }
    if (healthRes.data.database !== 'connected') {
      throw new Error(`Expected database "connected", got "${healthRes.data.database}"`);
    }
    console.log('✓ GET /api/health returns exact required format with live database state: "connected"!');

    // Check root GET /
    const rootRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/',
      method: 'GET',
    });
    console.log('GET / Response:', JSON.stringify(rootRes.data, null, 2));
    if (rootRes.statusCode !== 200 || rootRes.data.database !== 'connected') {
      throw new Error('Root http://localhost:5000 failed to return healthy status');
    }
    console.log('✓ Opening http://localhost:5000 now cleanly returns healthy API status instead of 404!');

    // ----------------------------------------------------
    // CHECK 2: CORS Configuration Verification
    // ----------------------------------------------------
    console.log('\n--- CHECK 2: CORS Configuration Verification ---');
    const corsOptionsRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/health',
      method: 'OPTIONS',
      headers: {
        Origin: 'http://localhost:5173',
        'Access-Control-Request-Method': 'GET',
        'Access-Control-Request-Headers': 'Authorization, Content-Type',
      },
    });

    console.log('CORS Preflight Headers:', {
      'access-control-allow-origin': corsOptionsRes.headers['access-control-allow-origin'],
      'access-control-allow-credentials': corsOptionsRes.headers['access-control-allow-credentials'],
    });

    if (
      corsOptionsRes.headers['access-control-allow-origin'] !== 'http://localhost:5173' ||
      corsOptionsRes.headers['access-control-allow-credentials'] !== 'true'
    ) {
      throw new Error('CORS preflight validation failed');
    }
    console.log('✓ CORS correctly reflects caller origin and permits credentials!');

    // ----------------------------------------------------
    // CHECK 3: JWT Authentication & Protected Rejection
    // ----------------------------------------------------
    console.log('\n--- CHECK 3: JWT Authentication & Protected Route Rejection ---');
    const unauthRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/overview',
      method: 'GET',
    });

    console.log('Unauthenticated /api/dashboard/overview status:', unauthRes.statusCode);
    if (unauthRes.statusCode !== 401) {
      throw new Error(`Expected 401 for unauthenticated request, got ${unauthRes.statusCode}`);
    }
    console.log('✓ Unauthenticated request properly rejected with HTTP 401!');

    // Register a test student
    const uniqueId = Date.now();
    const testStudent = {
      fullName: 'Aadrsh Verified Explorer',
      email: `aadrsh.verified.${uniqueId}@bharatverse.in`,
      password: 'Password@2026!',
      confirmPassword: 'Password@2026!',
      dateOfBirth: '2000-01-01',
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
      testStudent
    );
    if (regRes.statusCode !== 201) throw new Error('Registration failed');

    // Login to obtain JWT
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

    if (loginRes.statusCode !== 200 || !loginRes.data.token) {
      throw new Error('Login failed to return token');
    }
    const token = loginRes.data.token;
    console.log('✓ Successfully authenticated! JWT token received.');

    // ----------------------------------------------------
    // CHECK 4: GET /api/dashboard/overview with JWT
    // ----------------------------------------------------
    console.log('\n--- CHECK 4: GET /api/dashboard/overview with JWT Authorization ---');
    const overviewRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/dashboard/overview',
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log('GET /api/dashboard/overview Data:', JSON.stringify(overviewRes.data, null, 2));
    if (overviewRes.statusCode !== 200) {
      throw new Error(`Expected HTTP 200, got ${overviewRes.statusCode}`);
    }
    const d = overviewRes.data.data;
    if (d.user.fullName !== testStudent.fullName) {
      throw new Error('User full name mismatch');
    }
    if (typeof d.learningStreak.days !== 'number') throw new Error('Invalid streak');
    if (typeof d.topicsCompleted.percentage !== 'number') throw new Error('Invalid topics percentage');
    if (typeof d.quizStatistics.averageScore !== 'number') throw new Error('Invalid quiz averageScore');
    if (typeof d.achievements.totalEarned !== 'number') throw new Error('Invalid achievements');

    console.log('✓ GET /api/dashboard/overview verified with live MongoDB data!');

    console.log('\n=== ALL 5 VERIFICATION CHECKS PASSED 100% SUCCESSFULLY! ===');
  } finally {
    try {
      backendProcess.kill();
    } catch (e) {}
    if (process.platform === 'win32') {
      spawn('taskkill', ['/pid', backendProcess.pid, '/f', '/t'], { stdio: 'ignore' });
    }
  }
}

verifyAll().then(() => {
  process.exit(0);
}).catch((err) => {
  console.error('[VERIFICATION AUDIT ERROR]:', err);
  process.exit(1);
});
