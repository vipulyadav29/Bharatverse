const puppeteer = require('puppeteer');
const http = require('http');
const path = require('path');
const { spawn } = require('child_process');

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
      { method, headers },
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

async function run() {
  console.log('=== VERIFYING ACHIEVEMENTS UI WITH PUPPETEER ===');
  let backendProc = null;
  let frontendProc = null;
  let browser = null;

  try {
    // 1. Ensure backend is running
    let backendRunning = false;
    try {
      const ping = await request('/health');
      if (ping.status === 200 && ping.data.database === 'connected') {
        backendRunning = true;
        console.log('✓ Backend already running on http://localhost:5000');
      }
    } catch {}

    if (!backendRunning) {
      console.log('Starting backend server...');
      backendProc = spawn('node', ['server.js'], {
        cwd: path.resolve(__dirname, 'backend'),
        stdio: 'inherit',
        env: { ...process.env, PORT: '5000' },
      });

      for (let i = 0; i < 20; i++) {
        await new Promise((r) => setTimeout(r, 600));
        try {
          const res = await request('/health');
          if (res.status === 200 && res.data.database === 'connected') {
            backendRunning = true;
            console.log('✓ Backend started successfully.');
            break;
          }
        } catch {}
      }
      if (!backendRunning) throw new Error('Could not start backend server');
    }

    // 2. Ensure frontend is running
    let frontendRunning = false;
    try {
      await new Promise((resolve, reject) => {
        const req = http.get('http://localhost:5173', (res) => {
          if (res.statusCode < 500) resolve();
          else reject(new Error('Frontend error'));
        });
        req.on('error', reject);
      });
      frontendRunning = true;
      console.log('✓ Frontend already running on http://localhost:5173');
    } catch {}

    if (!frontendRunning) {
      console.log('Starting Vite preview/dev on http://localhost:5173...');
      frontendProc = spawn('npx.cmd', ['vite', '--port', '5173', '--host', '127.0.0.1'], {
        cwd: __dirname,
        stdio: 'inherit',
        shell: true,
      });

      for (let i = 0; i < 25; i++) {
        await new Promise((r) => setTimeout(r, 600));
        try {
          await new Promise((resolve, reject) => {
            const req = http.get('http://127.0.0.1:5173', (res) => {
              if (res.statusCode < 500) resolve();
              else reject(new Error('Frontend error'));
            });
            req.on('error', reject);
          });
          frontendRunning = true;
          console.log('✓ Frontend ready on http://127.0.0.1:5173');
          break;
        } catch {}
      }
      if (!frontendRunning) throw new Error('Could not start frontend server');
    }

    // 3. Register and login test user
    const ts = Date.now();
    const testUser = {
      fullName: 'Vikramaditya Scholar',
      username: `vikram_${ts}`,
      email: `vikram_${ts}@bharatverse.test`,
      password: 'Password@123',
      confirmPassword: 'Password@123',
      dateOfBirth: '2001-08-15',
      interest: 'Indian History',
      acceptedTerms: true,
    };

    console.log(`Registering test user: ${testUser.username}...`);
    await request('/auth/register', 'POST', testUser);
    const loginRes = await request('/auth/login', 'POST', {
      email: testUser.email,
      password: testUser.password,
    });
    if (!loginRes.data.token) throw new Error('Login failed for test user');
    const token = loginRes.data.token;
    const authUser = loginRes.data.user;

    // Simulate progress: complete 1 lesson topic and 1 100% quiz attempt
    console.log('Simulating lesson topic completion and quiz for user...');
    await request('/progress/complete-topic', 'POST', { topicId: 'ancient-civilizations' }, token);
    await request('/quiz/submit', 'POST', {
      quizSlug: 'ancient-civilizations',
      category: 'Ancient History',
      difficulty: 'Easy',
      mode: 'quick',
      answers: [{ questionId: 'q1', selectedOptionIndex: 0 }],
      timeSpentSeconds: 30,
    }, token);

    // 4. Launch Puppeteer
    console.log('Launching headless browser...');
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });

    page.on('console', (msg) => console.log('[BROWSER CONSOLE]:', msg.text()));
    page.on('pageerror', (err) => console.log('[BROWSER PAGE ERROR]:', err.message));

    // Inject localStorage before navigation
    await page.goto('http://127.0.0.1:5173', { waitUntil: 'domcontentloaded' });
    await page.evaluate((tok, usr) => {
      localStorage.setItem('bharatverse_token', tok);
      localStorage.setItem('bharatverse_user', JSON.stringify(usr));
      localStorage.setItem('bharatverse_language', 'en');
      localStorage.setItem('i18nextLng', 'en');
    }, token, authUser);

    console.log('Navigating to http://127.0.0.1:5173/achievements...');
    await page.goto('http://127.0.0.1:5173/achievements', { waitUntil: 'networkidle0', timeout: 30000 });

    // Wait for content
    await page.waitForSelector('main', { timeout: 10000 });

    // Check if error message is present
    const errorEl = await page.$('.bg-red-950\\/40');
    if (errorEl) {
      const errorText = await page.evaluate((el) => el.innerText, errorEl);
      throw new Error(`Page rendered error banner: ${errorText}`);
    }
    console.log('✓ No error message displayed on page!');

    // Check heading & description
    const textContent = await page.evaluate(() => document.body.innerText);
    if (!textContent.includes('TROPHIES & MILESTONES') && !textContent.includes('Trophies & Milestones')) {
      throw new Error('Heading "TROPHIES & MILESTONES" not found on page');
    }
    console.log('✓ Found page heading: "TROPHIES & MILESTONES"');

    if (!textContent.includes('Track your quests, badges and heritage mastery across Bharat')) {
      throw new Error('Description text not found on page');
    }
    console.log('✓ Found description: "Track your quests, badges and heritage mastery across Bharat."');

    // Take initial screenshot
    await page.screenshot({
      path: path.resolve(__dirname, 'test_screenshots_fixes', 'achievements_verified.png'),
      fullPage: true,
    });
    console.log('✓ Saved screenshot to test_screenshots_fixes/achievements_verified.png');

    // 5. Test "Sync Achievements" button click
    console.log('Testing "Sync Achievements" button interaction...');
    const buttons = await page.$$('button');
    let syncBtn = null;
    for (const btn of buttons) {
      const text = await page.evaluate((b) => b.innerText, btn);
      if (text && (text.includes('Sync Achievements') || text.includes('उपलब्धियां सिंक करें'))) {
        syncBtn = btn;
        break;
      }
    }
    if (!syncBtn) throw new Error('"Sync Achievements" button not found');
    await syncBtn.click();

    // Wait for sync response and notification toast
    await page.waitForFunction(
      () => {
        const bodyText = document.body.innerText;
        return (
          bodyText.includes('Achievements synchronized') ||
          bodyText.includes('up to date') ||
          bodyText.includes('उपलब्धियां') ||
          bodyText.includes('अद्यतित') ||
          bodyText.includes('unlocked')
        );
      },
      { timeout: 10000 }
    );
    console.log('✓ "Sync Achievements" button successfully executed and displayed live success notification!');

    // Take synced screenshot
    await page.screenshot({
      path: path.resolve(__dirname, 'test_screenshots_fixes', 'achievements_synced.png'),
      fullPage: false,
    });
    console.log('✓ Saved synced screenshot to test_screenshots_fixes/achievements_synced.png');

    console.log('\n====================================================');
    console.log('  ALL BHARATVERSE ACHIEVEMENTS VERIFICATIONS PASSED!  ');
    console.log('====================================================\n');
  } catch (err) {
    console.error('\n❌ UI Verification Error:', err);
    process.exitCode = 1;
  } finally {
    if (browser) await browser.close();
    if (frontendProc) frontendProc.kill();
    if (backendProc) backendProc.kill();
  }
}

run();
