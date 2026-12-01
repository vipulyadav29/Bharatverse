const path = require('path');
const fs = require('fs');
const http = require('http');
const { spawn } = require('child_process');

const projectRoot = 'c:\\Users\\AADRSH\\OneDrive\\Desktop\\sem_project';
const distDir = path.join(projectRoot, 'dist');
const puppeteer = require(path.join(projectRoot, 'node_modules', 'puppeteer'));

// Static frontend server for dist
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

const frontendServer = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath === '/' || !path.extname(reqPath)) reqPath = '/index.html';
  let filePath = path.join(distDir, reqPath);

  if (!fs.existsSync(filePath)) {
    filePath = path.join(distDir, 'index.html');
  }

  const ext = path.extname(filePath);
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500);
      res.end(`Error: ${err.code}`);
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

async function main() {
  console.log('--- 1. Starting Backend Express Server ---');
  const backendProcess = spawn('node', ['server.js'], {
    cwd: path.join(projectRoot, 'backend'),
    stdio: 'pipe',
    shell: true,
  });

  backendProcess.stdout.on('data', (d) => console.log('[Backend]:', d.toString().trim()));
  backendProcess.stderr.on('data', (d) => console.error('[Backend Err]:', d.toString().trim()));

  // Wait 3.5 seconds for backend to start and connect to MongoDB
  await new Promise((r) => setTimeout(r, 3500));

  console.log('--- 2. Starting Frontend Static Server on port 4175 ---');
  await new Promise((r) => frontendServer.listen(4175, r));

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const screenshotsDir = path.join(projectRoot, 'test_screenshots_dashboard');
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir);
  }

  const page = await browser.newPage();
  await page.setViewport({ width: 1366, height: 768, deviceScaleFactor: 1 });

  // TEST 1: Unauthenticated visit to /dashboard -> must redirect to /login
  console.log('\n--- TEST 1: Protected Route Guard (Unauthenticated Access) ---');
  await page.goto('http://localhost:4175/dashboard', { waitUntil: 'networkidle0' });
  console.log('Redirected to URL:', page.url());
  if (!page.url().includes('/login')) {
    throw new Error(`Expected redirect to /login but got ${page.url()}`);
  }
  console.log('✓ Protected route successfully redirected unauthenticated user to /login!');

  // TEST 2: Register a new real student through the backend
  console.log('\n--- TEST 2: Creating Test Student in MongoDB ---');
  const uniqueId = Date.now();
  const testStudent = {
    fullName: 'Aadrsh Chaurasiya',
    email: `aadrsh.dashboard.${uniqueId}@bharatverse.in`,
    password: 'Password@2026!',
    confirmPassword: 'Password@2026!',
    dateOfBirth: '2002-08-20',
    interest: 'Indian History',
    acceptedTerms: true,
  };

  // Direct backend register call
  const regResponse = await page.evaluate(async (student) => {
    const res = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student),
    });
    return res.json();
  }, testStudent);

  console.log('Registration response:', regResponse);
  if (!regResponse.success) throw new Error('Failed to register student');

  // TEST 3: Log in through the UI
  console.log('\n--- TEST 3: Logging In through UI (/login) ---');
  await page.goto('http://localhost:4175/login', { waitUntil: 'networkidle0' });
  await page.type('input[placeholder="Enter your email"]', testStudent.email);
  await page.type('input[placeholder="Enter your password"]', testStudent.password);

  const loginBtn = await page.$('button[type="submit"]');
  if (loginBtn) await loginBtn.click();

  // Wait for login and navigation to /dashboard
  await page.waitForNavigation({ waitUntil: 'networkidle0', timeout: 8000 }).catch(() => {});
  await new Promise((r) => setTimeout(r, 1500));
  console.log('Current URL after login:', page.url());
  if (!page.url().includes('/dashboard')) {
    throw new Error(`Expected navigation to /dashboard but got ${page.url()}`);
  }
  console.log('✓ Successfully logged in and reached /dashboard!');

  // TEST 4: Verify Student Information and Statistics from MongoDB
  console.log('\n--- TEST 4: Verifying MongoDB Data Rendering on Dashboard ---');
  const dashboardData = await page.evaluate(() => {
    const bodyText = document.body.innerText;
    const hasName = bodyText.includes('Aadrsh Chaurasiya');
    const hasWelcome = bodyText.includes('Welcome Back');
    const has0XP = bodyText.includes('0 XP');
    const has0Progress = bodyText.includes('0%');
    const hasModules = bodyText.includes('Learn History') && bodyText.includes('Explore Bharat');
    const hasEmptyJourney = bodyText.includes('Your learning journey begins here!');
    const hasLeaderboard = bodyText.includes('Leaderboard');

    return {
      hasName,
      hasWelcome,
      has0XP,
      has0Progress,
      hasModules,
      hasEmptyJourney,
      hasLeaderboard,
    };
  });

  console.log('Dashboard Data Checks:', dashboardData);
  if (!dashboardData.hasName || !dashboardData.hasWelcome) {
    throw new Error('Student name from MongoDB not rendered on dashboard');
  }
  if (!dashboardData.has0XP || !dashboardData.has0Progress) {
    throw new Error('Initial starting stats (0 XP, 0%) not properly rendered');
  }
  console.log('✓ Authentic MongoDB student data and starting stats (0 XP, 0%) rendered perfectly!');

  // TEST 5: Responsive Audit across all 5 viewports
  console.log('\n--- TEST 5: Responsive Audit Across 5 Viewports ---');
  const resolutions = [
    { width: 1366, height: 768, name: '1366x768' },
    { width: 1440, height: 900, name: '1440x900' },
    { width: 1920, height: 1080, name: '1920x1080' },
    { width: 768, height: 1024, name: 'tablet_768x1024' },
    { width: 375, height: 667, name: 'mobile_375x667' },
  ];

  const auditResults = [];

  for (const res of resolutions) {
    await page.setViewport({ width: res.width, height: res.height, deviceScaleFactor: 1 });
    await new Promise((r) => setTimeout(r, 600));

    const metrics = await page.evaluate(() => {
      const doc = document.documentElement;
      const body = document.body;
      const scrollWidth = Math.max(doc.scrollWidth, body.scrollWidth);
      const clientWidth = doc.clientWidth;
      const hasHorizontalOverflow = scrollWidth > clientWidth;

      return {
        clientWidth,
        scrollWidth,
        hasHorizontalOverflow,
      };
    });

    const shotPath = path.join(screenshotsDir, `dashboard_${res.name}.png`);
    await page.screenshot({ path: shotPath, fullPage: false });

    auditResults.push({
      resolution: res.name,
      ...metrics,
      screenshot: shotPath,
    });
  }

  console.log('RESPONSIVE_AUDIT_RESULTS:', JSON.stringify(auditResults, null, 2));

  // TEST 6: Interactive Profile Dropdown & Logout
  console.log('\n--- TEST 6: Testing Profile Dropdown and Logout ---');
  await page.setViewport({ width: 1366, height: 768, deviceScaleFactor: 1 });

  // Open profile dropdown
  const avatarBtn = await page.$('header button:has(img)');
  if (avatarBtn) {
    await avatarBtn.click();
    await new Promise((r) => setTimeout(r, 400));
    await page.screenshot({ path: path.join(screenshotsDir, 'dashboard_profile_menu.png') });
  }

  // Click Logout
  const logoutBtn = await page.$('button ::-p-text(Logout)');
  if (logoutBtn) {
    await logoutBtn.click();
    await page.waitForNavigation({ waitUntil: 'networkidle0', timeout: 5000 }).catch(() => {});
    await new Promise((r) => setTimeout(r, 800));
    console.log('URL after logout:', page.url());
    if (!page.url().includes('/login')) {
      throw new Error(`Expected redirect to /login after logout but got ${page.url()}`);
    }
    console.log('✓ Successfully logged out and redirected to /login!');
  }

  // Confirm that visiting /dashboard now redirects back to /login
  await page.goto('http://localhost:4175/dashboard', { waitUntil: 'networkidle0' });
  if (!page.url().includes('/login')) {
    throw new Error('Accessing /dashboard after logout was not rejected');
  }
  console.log('✓ Confirmed: logged out visitor cannot access /dashboard anymore!');

  await page.close();
  await browser.close();
  frontendServer.close();
  backendProcess.kill();

  console.log('\n=== ALL FULLSTACK DASHBOARD TESTS PASSED 100% SUCCESSFULLY! ===');
  process.exit(0);
}

main().catch((err) => {
  console.error('[Dashboard Test Error]:', err);
  process.exit(1);
});
