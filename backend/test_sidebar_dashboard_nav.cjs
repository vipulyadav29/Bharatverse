const puppeteer = require('puppeteer');
const http = require('http');
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');

const projectRoot = path.join(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const screenshotsDir = path.join(projectRoot, 'test_screenshots_dashboard');

if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
}

// Simple static server for dist/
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

async function runTest() {
  console.log('=== STARTING SIDEBAR DASHBOARD NAVIGATION AUDIT ===\n');

  console.log('--- 1. Starting Backend Express Server ---');
  const backendProcess = spawn('node', ['server.js'], {
    cwd: path.join(projectRoot, 'backend'),
    stdio: 'pipe',
    shell: true,
  });

  backendProcess.stdout.on('data', (d) => console.log('[Backend]:', d.toString().trim()));
  backendProcess.stderr.on('data', (d) => console.error('[Backend Err]:', d.toString().trim()));

  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Backend startup timed out')), 15000);
    backendProcess.stdout.on('data', (d) => {
      const msg = d.toString();
      if (msg.includes('Connected successfully')) {
        clearTimeout(timeout);
        resolve();
      }
    });
  });
  console.log('Backend connected and ready!');

  console.log('--- 2. Starting Frontend Static Server on port 4175 ---');
  await new Promise((r) => frontendServer.listen(4175, r));

  // Launch browser
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1366, height: 768, deviceScaleFactor: 1 });

    // Clear cookies & storage initially
    await page.goto('http://localhost:4175/login', { waitUntil: 'networkidle0' });
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
    const client = await page.target().createCDPSession();
    await client.send('Network.clearBrowserCookies');

    // TEST 1: Inspect Login Page Sidebar
    console.log('\n--- TEST 1: Inspecting Login Page Sidebar ---');
    await page.goto('http://localhost:4175/login', { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 600));

    const loginSidebarItems = await page.evaluate(() => {
      const aside = document.querySelector('aside');
      if (!aside) return null;
      const links = Array.from(aside.querySelectorAll('a'));
      return links.map(l => ({
        text: l.innerText.trim(),
        href: l.getAttribute('href')
      }));
    });

    console.log('Login Sidebar Items:', loginSidebarItems);
    const homeIndexLogin = loginSidebarItems.findIndex(i => i.text === 'Home');
    const dashIndexLogin = loginSidebarItems.findIndex(i => i.text === 'Dashboard');

    if (dashIndexLogin === -1) {
      throw new Error('Dashboard link not found in LoginSidebar');
    }
    if (dashIndexLogin !== homeIndexLogin + 1) {
      throw new Error(`Dashboard link is at index ${dashIndexLogin}, expected index ${homeIndexLogin + 1} (immediately below Home)`);
    }
    if (loginSidebarItems[dashIndexLogin].href !== '/dashboard') {
      throw new Error(`Dashboard href is ${loginSidebarItems[dashIndexLogin].href}, expected /dashboard`);
    }
    console.log('✓ LoginSidebar contains Dashboard immediately below Home pointing to /dashboard!');

    // Check 1366x768 overflow on login page
    const loginOverflow = await page.evaluate(() => {
      return {
        scrollWidth: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
        clientWidth: document.documentElement.clientWidth,
      };
    });
    console.log('Login Page width at 1366x768:', loginOverflow);
    if (loginOverflow.scrollWidth > loginOverflow.clientWidth) {
      throw new Error('Horizontal overflow detected on Login page');
    }
    console.log('✓ Login page has zero horizontal overflow at 1366x768!');

    const loginShot = path.join(screenshotsDir, 'login_sidebar_dashboard.png');
    await page.screenshot({ path: loginShot, fullPage: false });

    // TEST 2: Inspect Register Page Sidebar
    console.log('\n--- TEST 2: Inspecting Register Page Sidebar ---');
    await page.goto('http://localhost:4175/register', { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 600));

    const registerSidebarItems = await page.evaluate(() => {
      const aside = document.querySelector('aside');
      if (!aside) return null;
      const links = Array.from(aside.querySelectorAll('a'));
      return links.map(l => ({
        text: l.innerText.trim(),
        href: l.getAttribute('href')
      }));
    });

    console.log('Register Sidebar Items:', registerSidebarItems);
    const homeIndexReg = registerSidebarItems.findIndex(i => i.text === 'Home');
    const dashIndexReg = registerSidebarItems.findIndex(i => i.text === 'Dashboard');

    if (dashIndexReg === -1) {
      throw new Error('Dashboard link not found in RegisterSidebar');
    }
    if (dashIndexReg !== homeIndexReg + 1) {
      throw new Error(`Dashboard link is at index ${dashIndexReg}, expected index ${homeIndexReg + 1} (immediately below Home)`);
    }
    if (registerSidebarItems[dashIndexReg].href !== '/dashboard') {
      throw new Error(`Dashboard href is ${registerSidebarItems[dashIndexReg].href}, expected /dashboard`);
    }
    console.log('✓ RegisterSidebar contains Dashboard immediately below Home pointing to /dashboard!');

    // Check 1366x768 overflow on register page
    const regOverflow = await page.evaluate(() => {
      return {
        scrollWidth: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
        clientWidth: document.documentElement.clientWidth,
      };
    });
    console.log('Register Page width at 1366x768:', regOverflow);
    if (regOverflow.scrollWidth > regOverflow.clientWidth) {
      throw new Error('Horizontal overflow detected on Register page');
    }
    console.log('✓ Register page has zero horizontal overflow at 1366x768!');

    const regShot = path.join(screenshotsDir, 'register_sidebar_dashboard.png');
    await page.screenshot({ path: regShot, fullPage: false });

    // TEST 3: Click Dashboard when unauthenticated
    console.log('\n--- TEST 3: Clicking Dashboard while Unauthenticated ---');
    await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('aside a'));
      const dashLink = links.find(l => l.innerText.trim() === 'Dashboard');
      if (dashLink) dashLink.click();
    });
    await new Promise((r) => setTimeout(r, 1200));
    console.log('Current URL after unauthenticated Dashboard click:', page.url());
    if (!page.url().includes('/login')) {
      throw new Error('Unauthenticated click on Dashboard should redirect to /login');
    }
    const bannerText = await page.evaluate(() => document.body.innerText);
    const hasNotice = bannerText.includes('Sign In Required') || bannerText.includes('Please sign in to access');
    console.log('Notice displayed to user:', hasNotice);
    console.log('✓ Protected route successfully intercepted unauthenticated user and redirected to /login!');

    // TEST 4: Log in and verify direct access to Dashboard
    console.log('\n--- TEST 4: Logging in and accessing Dashboard ---');
    const uniqueId = Date.now();
    const testStudent = {
      fullName: 'Shivaji Rao',
      email: `shivaji.${uniqueId}@bharatverse.in`,
      password: 'Password@2026!',
      confirmPassword: 'Password@2026!',
      dateOfBirth: '2001-05-15',
      interest: 'Indian History',
      acceptedTerms: true,
    };

    const regRes = await page.evaluate(async (student) => {
      const res = await fetch('http://127.0.0.1:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student),
      });
      return res.json();
    }, testStudent);

    console.log('Test student registration result:', regRes.success);

    // Fill login form
    await page.type('input[placeholder="Enter your email"]', testStudent.email);
    await page.type('input[placeholder="Enter your password"]', testStudent.password);
    
    const submitBtn = await page.$('button[type="submit"]');
    if (submitBtn) await submitBtn.click();

    await page.waitForNavigation({ waitUntil: 'networkidle0', timeout: 8000 }).catch(() => {});
    await new Promise((r) => setTimeout(r, 1500));

    console.log('URL after logging in:', page.url());
    if (!page.url().includes('/dashboard')) {
      throw new Error(`Expected /dashboard after login, got ${page.url()}`);
    }
    console.log('✓ Successfully arrived at Student Dashboard after authenticating!');

    // TEST 5: While authenticated, navigate back to /login and click Dashboard
    console.log('\n--- TEST 5: While Authenticated, Clicking Dashboard from /login ---');
    await page.goto('http://localhost:4175/login', { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 600));

    await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('aside a'));
      const dashLink = links.find(l => l.innerText.trim() === 'Dashboard');
      if (dashLink) dashLink.click();
    });
    await new Promise((r) => setTimeout(r, 800));
    console.log('URL after clicking Dashboard while authenticated:', page.url());
    if (!page.url().includes('/dashboard')) {
      throw new Error(`Expected direct navigation to /dashboard, got ${page.url()}`);
    }
    console.log('✓ While authenticated, clicking Dashboard navigates straight to Student Dashboard!');

    // TEST 6: Check other existing links still work (e.g., Home)
    console.log('\n--- TEST 6: Verifying other sidebar links (Home) ---');
    await page.goto('http://localhost:4175/login', { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 600));
    await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('aside a'));
      const homeLink = links.find(l => l.innerText.trim() === 'Home');
      if (homeLink) homeLink.click();
    });
    await new Promise((r) => setTimeout(r, 800));
    console.log('URL after clicking Home:', page.url());
    if (page.url() !== 'http://localhost:4175/') {
      throw new Error(`Expected navigation to Home (/), got ${page.url()}`);
    }
    console.log('✓ Existing navigation links continue functioning flawlessly!');

    console.log('\n=== ALL SIDEBAR DASHBOARD NAVIGATION TESTS PASSED 100%! ===');
  } finally {
    await browser.close();
    frontendServer.close();
    try {
      process.kill(backendProcess.pid);
    } catch (e) {}
    // In Windows, also kill child processes if necessary
    if (process.platform === 'win32') {
      spawn('taskkill', ['/pid', backendProcess.pid, '/f', '/t'], { stdio: 'ignore' });
    }
  }
}

runTest().then(() => {
  process.exit(0);
}).catch((err) => {
  console.error('[TEST SUITE ERROR]:', err);
  process.exit(1);
});
