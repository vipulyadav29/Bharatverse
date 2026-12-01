const puppeteer = require('puppeteer');
const http = require('http');
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');

const projectRoot = path.join(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const screenshotsDir = path.join(projectRoot, 'test_screenshots_fixes');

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

function request(options, postData = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        let json = null;
        try {
          json = JSON.parse(data);
        } catch {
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

async function run() {
  console.log('=== VERIFYING BHARATVERSE FIXES ===\n');

  // 1. Start Backend Server on port 5001
  console.log('1. Starting Backend Server on port 5001...');
  const backendProcess = spawn('node', ['server.js'], {
    cwd: path.join(projectRoot, 'backend'),
    stdio: 'pipe',
    shell: true,
    env: { ...process.env, PORT: '5001' },
  });

  backendProcess.stdout.on('data', (d) => console.log('[Backend]:', d.toString().trim()));
  backendProcess.stderr.on('data', (d) => console.error('[Backend Err]:', d.toString().trim()));

  // Wait for backend to be ready
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Backend timeout')), 15000);
    const interval = setInterval(async () => {
      try {
        const res = await request({ host: 'localhost', port: 5001, path: '/api/health', method: 'GET' });
        if (res.statusCode === 200) {
          clearInterval(interval);
          clearTimeout(timer);
          resolve();
        }
      } catch {}
    }, 500);
  });

  console.log('✓ Backend is up and healthy on http://localhost:5001');

  // 2. Start Frontend Server on port 4173
  await new Promise((resolve) => frontendServer.listen(4173, resolve));
  console.log('✓ Frontend static server running on http://localhost:4173');

  // 3. Test Backend Auth & Notifications Endpoints directly
  console.log('\n--- 2. Testing Notifications Backend API ---');
  // First, register or login a test user
  const email = `audit_${Date.now()}@bharatverse.in`;
  const registerRes = await request(
    {
      host: 'localhost',
      port: 5001,
      path: '/api/auth/register',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      fullName: 'Vikramaditya Audit',
      email,
      password: 'StrongPassword123!',
      confirmPassword: 'StrongPassword123!',
      dateOfBirth: '2000-01-01',
      interest: 'Ancient Civilizations',
      acceptedTerms: true,
    }
  );

  console.log('Register status:', registerRes.statusCode);
  const token = registerRes.data.token;
  const user = registerRes.data.user;

  if (!token) {
    throw new Error('Failed to obtain JWT token for test user');
  }

  // Get notifications
  const notifRes = await request({
    host: 'localhost',
    port: 5001,
    path: '/api/dashboard/notifications',
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  console.log('GET Notifications status:', notifRes.statusCode);
  console.log('Notifications count:', notifRes.data.count, 'Unread count:', notifRes.data.unreadCount);
  if (notifRes.statusCode !== 200 || notifRes.data.unreadCount < 1) {
    throw new Error('Notifications API did not return seeded notifications');
  }
  console.log('✓ Backend Notifications GET is working properly');

  // Mark all read
  const markReadRes = await request({
    host: 'localhost',
    port: 5001,
    path: '/api/dashboard/notifications/read-all',
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  console.log('PUT Mark all read status:', markReadRes.statusCode, 'New unread count:', markReadRes.data.unreadCount);
  if (markReadRes.statusCode !== 200 || markReadRes.data.unreadCount !== 0) {
    throw new Error('Mark all read failed');
  }
  console.log('✓ Backend Notifications Mark All As Read is working properly');

  // 4. Puppeteer Browser Testing across all viewports
  console.log('\n--- 3. Testing Frontend UI, Sidebar, Dropdowns & Theme Switch with Puppeteer ---');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.evaluateOnNewDocument(() => {
    window.__BHARATVERSE_API_URL__ = 'http://localhost:5001/api';
  });

  // Set auth credentials in localStorage before visiting
  await page.goto('http://localhost:4173/login', { waitUntil: 'networkidle0' });
  await page.evaluate((t, u) => {
    localStorage.setItem('bharatverse_token', t);
    localStorage.setItem('bharatverse_user', JSON.stringify(u));
  }, token, user);

  // Navigate to Dashboard
  await page.goto('http://localhost:4173/dashboard', { waitUntil: 'networkidle0' });
  await page.waitForSelector('header', { timeout: 5000 });

  const viewports = [
    { name: '1366x768', width: 1366, height: 768 },
    { name: '1440x900', width: 1440, height: 900 },
    { name: '1920x1080', width: 1920, height: 1080 },
    { name: '768x1024', width: 768, height: 1024 },
    { name: '375x667', width: 375, height: 667 },
  ];

  for (const vp of viewports) {
    await page.setViewport({ width: vp.width, height: vp.height });
    await new Promise((r) => setTimeout(r, 400));
    console.log(`Testing viewport: ${vp.name}...`);

    // Verify Sidebar Items (desktop: 1366, 1440, 1920)
    if (vp.width >= 1024) {
      const sidebarLinks = await page.evaluate(() => {
        const links = Array.from(document.querySelectorAll('aside nav a'));
        return links.map((l) => ({
          text: l.innerText.trim(),
          href: l.getAttribute('href'),
        }));
      });

      console.log(`  Sidebar items count: ${sidebarLinks.length}`);
      console.log(`  First sidebar item: "${sidebarLinks[0]?.text}" -> ${sidebarLinks[0]?.href}`);
      console.log(`  Second sidebar item: "${sidebarLinks[1]?.text}" -> ${sidebarLinks[1]?.href}`);

      if (!sidebarLinks[0]?.text.includes('Home') || sidebarLinks[0]?.href !== '/') {
        throw new Error(`Home option is not first in sidebar! Found: ${sidebarLinks[0]?.text}`);
      }
      if (!sidebarLinks[1]?.text.includes('Dashboard') || sidebarLinks[1]?.href !== '/dashboard') {
        throw new Error(`Dashboard option is not second in sidebar! Found: ${sidebarLinks[1]?.text}`);
      }
    }

    await page.screenshot({ path: path.join(screenshotsDir, `dashboard_dark_${vp.name}.png`) });
  }

  // Set desktop viewport for interaction testing
  await page.setViewport({ width: 1440, height: 900 });

  // TEST PROFILE DROPDOWN
  console.log('\n--- 4. Testing Profile Dropdown ---');
  // Click profile trigger
  await page.click('button[aria-label="User Profile"]');
  await new Promise((r) => setTimeout(r, 400));

  const profileContent = await page.evaluate(() => {
    const dropdown = document.querySelector('div[aria-label="User Profile"] + div, button[aria-label="User Profile"] + div');
    if (!dropdown) return null;
    return {
      text: dropdown.innerText,
      hasMyProfile: dropdown.innerText.includes('My Profile'),
      hasMyDashboard: dropdown.innerText.includes('My Dashboard'),
      hasAccountSettings: dropdown.innerText.includes('Account Settings'),
      hasLogout: dropdown.innerText.includes('Logout'),
      hasUsername: dropdown.innerText.includes('Vikramaditya Audit'),
    };
  });

  console.log('Profile dropdown state:', profileContent);
  if (!profileContent?.hasMyDashboard || !profileContent?.hasUsername || !profileContent?.hasLogout) {
    throw new Error('Profile dropdown did not display required dynamic user data and links!');
  }
  await page.screenshot({ path: path.join(screenshotsDir, 'profile_dropdown_open.png') });
  console.log('✓ Profile dropdown successfully opens with dynamic MongoDB data');

  // Test close on Escape
  await page.keyboard.press('Escape');
  await new Promise((r) => setTimeout(r, 300));
  const isProfileClosed = await page.evaluate(() => {
    return document.querySelectorAll('button[aria-label="User Profile"] + div').length === 0;
  });
  console.log('Profile closed on Escape:', isProfileClosed);
  if (!isProfileClosed) throw new Error('Profile dropdown did not close on Escape key');

  // TEST NOTIFICATIONS DROPDOWN
  console.log('\n--- 5. Testing Notification Dropdown ---');
  await page.click('button[aria-label="View notifications"]');
  await new Promise((r) => setTimeout(r, 400));

  const notifContent = await page.evaluate(() => {
    const dropdown = document.querySelector('button[aria-label="View notifications"] + div');
    if (!dropdown) return null;
    return {
      text: dropdown.innerText,
      hasHeading: dropdown.innerText.includes('NOTIFICATIONS') || dropdown.innerText.includes('Notifications'),
      hasViewAll: dropdown.innerText.includes('View All Notifications'),
      itemsCount: dropdown.querySelectorAll('.space-y-2 > div').length,
    };
  });

  console.log('Notifications dropdown state:', notifContent);
  if (!notifContent?.hasHeading || !notifContent?.hasViewAll) {
    throw new Error('Notification dropdown did not open with heading and items!');
  }
  await page.screenshot({ path: path.join(screenshotsDir, 'notifications_dropdown_open.png') });
  console.log('✓ Notifications dropdown successfully opens with real backend data');

  // Click outside to close notification dropdown
  await page.click('header');
  await new Promise((r) => setTimeout(r, 300));
  const isNotifClosed = await page.evaluate(() => {
    return document.querySelectorAll('button[aria-label="View notifications"] + div').length === 0;
  });
  console.log('Notifications closed on clicking outside:', isNotifClosed);

  // TEST MUTUAL EXCLUSIVITY
  console.log('\n--- 6. Testing Mutual Exclusivity ---');
  await page.click('button[aria-label="User Profile"]');
  await new Promise((r) => setTimeout(r, 200));
  await page.click('button[aria-label="View notifications"]');
  await new Promise((r) => setTimeout(r, 200));

  const exclusivityCheck = await page.evaluate(() => {
    const profileOpen = document.querySelectorAll('button[aria-label="User Profile"] + div').length > 0;
    const notifOpen = document.querySelectorAll('button[aria-label="View notifications"] + div').length > 0;
    return { profileOpen, notifOpen };
  });
  console.log('Mutual exclusivity check:', exclusivityCheck);
  if (exclusivityCheck.profileOpen && exclusivityCheck.notifOpen) {
    throw new Error('Profile and Notification dropdowns cannot be open simultaneously!');
  }
  console.log('✓ Profile and Notification dropdowns are strictly mutually exclusive');

  // TEST THEME SWITCHING (DARK -> LIGHT -> DARK) & PERSISTENCE
  console.log('\n--- 7. Testing Application-Wide Theme Switch & Persistence ---');
  // Check initial dark theme
  const initialTheme = await page.evaluate(() => document.documentElement.classList.contains('light') ? 'light' : 'dark');
  console.log('Initial theme:', initialTheme);

  // Click theme toggle button
  await page.click('button[aria-label="Toggle color theme"]');
  await new Promise((r) => setTimeout(r, 400));

  const afterSwitchTheme = await page.evaluate(() => ({
    htmlClass: document.documentElement.className,
    bodyBg: window.getComputedStyle(document.body).backgroundColor,
    storedTheme: localStorage.getItem('bharatverse_theme'),
  }));

  console.log('After theme switch to Light:', afterSwitchTheme);
  if (!afterSwitchTheme.htmlClass.includes('light') || afterSwitchTheme.storedTheme !== 'light') {
    throw new Error('Theme toggle failed to activate Light mode or persist to localStorage!');
  }
  await page.screenshot({ path: path.join(screenshotsDir, 'dashboard_light_1440x900.png') });
  console.log('✓ Switched to Light mode across entire application');

  // Test persistence across browser refresh
  console.log('Testing persistence across page refresh...');
  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 500));

  const afterReloadTheme = await page.evaluate(() => ({
    htmlClass: document.documentElement.className,
    storedTheme: localStorage.getItem('bharatverse_theme'),
  }));
  console.log('Theme after reload:', afterReloadTheme);
  if (!afterReloadTheme.htmlClass.includes('light') || afterReloadTheme.storedTheme !== 'light') {
    throw new Error('Light mode did not persist after browser refresh!');
  }
  console.log('✓ Selected theme persisted perfectly after browser refresh');

  // Switch back to Dark mode
  await page.click('button[aria-label="Toggle color theme"]');
  await new Promise((r) => setTimeout(r, 400));
  const restoredDark = await page.evaluate(() => localStorage.getItem('bharatverse_theme'));
  console.log('Restored dark theme in storage:', restoredDark);

  // TEST HOME NAVIGATION
  console.log('\n--- 8. Testing Sidebar Home & Dashboard Navigation ---');
  await page.click('aside nav a[href="/"]');
  await page.waitForNavigation({ waitUntil: 'networkidle0' });
  const currentUrl = page.url();
  console.log('Navigated to URL:', currentUrl);
  if (!currentUrl.endsWith(':4173/')) {
    throw new Error(`Home navigation failed, unexpected URL: ${currentUrl}`);
  }
  console.log('✓ Home option in sidebar navigated cleanly to "/" landing page');

  // Clean up
  await browser.close();
  frontendServer.close();
  backendProcess.kill();
  if (process.platform === 'win32') {
    spawn('taskkill', ['/pid', backendProcess.pid, '/f', '/t']);
  }

  console.log('\n======================================================');
  console.log('🎉 ALL BHARATVERSE NAVBAR, SIDEBAR & THEME TESTS PASSED!');
  console.log('======================================================');
  process.exit(0);
}

run().catch((err) => {
  console.error('\n❌ AUDIT FAILED:', err);
  process.exit(1);
});
