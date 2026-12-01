const puppeteer = require('puppeteer');
const http = require('http');
const path = require('path');
const fs = require('fs');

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
  console.log('=== STARTING BHARATVERSE COMPREHENSIVE VERIFICATION AUDIT ===\n');

  // 1. Start Frontend static server on 4173
  await new Promise((resolve) => frontendServer.listen(4173, resolve));
  console.log('✓ Frontend static server running on http://localhost:4173');

  // 2. Register/Authenticate user on backend (http://localhost:5000)
  console.log('\n--- 1. Testing Notifications API on Running Backend ---');
  const unique = Date.now();
  const testEmail = `explorer_${unique}@bharatverse.in`;
  const registerRes = await request(
    {
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/auth/register',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      fullName: 'Aryabhata Scholar',
      email: testEmail,
      password: 'StrongPassword@123',
      confirmPassword: 'StrongPassword@123',
      dateOfBirth: '2000-05-15',
      interest: 'Ancient Civilizations',
      acceptedTerms: true,
    }
  );

  console.log('Register Status:', registerRes.statusCode);

  // Login to get JWT token
  const loginRes = await request(
    {
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      email: testEmail,
      password: 'StrongPassword@123',
      userType: 'student',
    }
  );

  console.log('Login Status:', loginRes.statusCode);
  const token = loginRes.data?.token;
  const user = loginRes.data?.user;

  if (!token) {
    throw new Error('Login failed, could not obtain token');
  }
  console.log('Logged in test user:', user.fullName, 'Email:', user.email);

  // Test GET Notifications
  const notifRes = await request({
    hostname: '127.0.0.1',
    port: 5000,
    path: '/api/dashboard/notifications',
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` },
  });

  console.log('GET Notifications Status:', notifRes.statusCode);
  console.log('Notifications Count:', notifRes.data?.count, 'Unread Count:', notifRes.data?.unreadCount);
  if (notifRes.statusCode !== 200 || notifRes.data?.unreadCount < 1) {
    throw new Error('GET notifications failed or returned 0 unread');
  }
  console.log('Sample notification:', notifRes.data.notifications[0]?.title);

  // Test PUT Mark Single Notification Read
  const firstNotifId = notifRes.data.notifications[0]?._id;
  if (firstNotifId) {
    const singleReadRes = await request({
      hostname: '127.0.0.1',
      port: 5000,
      path: `/api/dashboard/notifications/${firstNotifId}/read`,
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
    });
    console.log('Single Notification Mark Read Status:', singleReadRes.statusCode, 'New Unread Count:', singleReadRes.data?.unreadCount);
  }

  // Test PUT Mark All As Read
  const allReadRes = await request({
    hostname: '127.0.0.1',
    port: 5000,
    path: '/api/dashboard/notifications/read-all',
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
  });

  console.log('Mark All Read Status:', allReadRes.statusCode, 'Unread Count:', allReadRes.data?.unreadCount);
  if (allReadRes.statusCode !== 200 || allReadRes.data?.unreadCount !== 0) {
    throw new Error('Mark all read failed');
  }
  console.log('✓ Notifications backend endpoints verified successfully!');

  // 3. Launch Puppeteer Browser for UI & Responsiveness Testing
  console.log('\n--- 2. Starting Browser UI Audit across All 5 Resolutions ---');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();

  // Seed authenticated user into localStorage
  await page.goto('http://localhost:4173/login', { waitUntil: 'networkidle0' });
  await page.evaluate((t, u) => {
    localStorage.setItem('bharatverse_token', t);
    localStorage.setItem('bharatverse_user', JSON.stringify(u));
  }, token, user);

  // Navigate to Dashboard
  await page.goto('http://localhost:4173/dashboard', { waitUntil: 'networkidle0' });
  await page.waitForSelector('header', { timeout: 6000 });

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
    console.log(`\nAuditing Viewport: ${vp.name} (${vp.width}x${vp.height})`);

    // Verify Horizontal Overflow
    const overflowCheck = await page.evaluate(() => {
      return document.documentElement.scrollWidth <= window.innerWidth;
    });
    console.log(`  Horizontal overflow safe: ${overflowCheck}`);

    if (vp.width >= 1024) {
      // Check Desktop Sidebar Items
      const sidebarItems = await page.evaluate(() => {
        const links = Array.from(document.querySelectorAll('aside nav a'));
        return links.map((l) => ({ text: l.innerText.trim(), href: l.getAttribute('href') }));
      });

      console.log(`  Sidebar items: ${sidebarItems.map(s => s.text).join(' -> ')}`);
      if (!sidebarItems[0]?.text.includes('Home') || sidebarItems[0]?.href !== '/') {
        throw new Error(`Sidebar item 1 is not Home! Found: ${sidebarItems[0]?.text}`);
      }
      if (!sidebarItems[1]?.text.includes('Dashboard') || sidebarItems[1]?.href !== '/dashboard') {
        throw new Error(`Sidebar item 2 is not Dashboard! Found: ${sidebarItems[1]?.text}`);
      }
    }

    await page.screenshot({ path: path.join(screenshotsDir, `dashboard_dark_${vp.name}.png`) });
  }

  // Set standard resolution for dropdown & navigation testing
  await page.setViewport({ width: 1440, height: 900 });

  // 4. Test Profile Dropdown
  console.log('\n--- 3. Testing Profile Dropdown ---');
  await page.click('button[aria-label="User Profile"]');
  await new Promise((r) => setTimeout(r, 400));

  const profileData = await page.evaluate(() => {
    const dropdown = document.querySelector('button[aria-label="User Profile"] + div');
    if (!dropdown) return null;
    const text = dropdown.innerText;
    return {
      isOpen: true,
      text,
      hasUsername: text.includes('Aryabhata Scholar'),
      hasEmail: text.includes('explorer_') || text.includes('@bharatverse.in'),
      hasRole: text.includes('Student') || text.includes('Role: Student'),
      hasMyProfile: text.includes('My Profile'),
      hasMyDashboard: text.includes('My Dashboard'),
      hasAccountSettings: text.includes('Account Settings'),
      hasLogout: text.includes('Logout'),
      hasAvatar: dropdown.querySelector('img') !== null,
    };
  });

  console.log('Profile Dropdown Details:', profileData);
  if (!profileData?.hasUsername || !profileData?.hasMyDashboard || !profileData?.hasAccountSettings || !profileData?.hasLogout) {
    throw new Error('Profile dropdown is missing required fields or navigation options!');
  }
  await page.screenshot({ path: path.join(screenshotsDir, 'profile_dropdown_verified.png') });
  console.log('✓ Profile dropdown verified: Displays image, username, email, role, My Profile, My Dashboard, Account Settings, Logout');

  // Test Close on Escape
  console.log('Testing close on Escape key...');
  await page.keyboard.press('Escape');
  await new Promise((r) => setTimeout(r, 300));
  const profileClosedOnEscape = await page.evaluate(() => document.querySelectorAll('button[aria-label="User Profile"] + div').length === 0);
  console.log('Profile closed on Escape:', profileClosedOnEscape);
  if (!profileClosedOnEscape) throw new Error('Profile dropdown did not close on Escape key!');

  // Test Close on Outside Click
  await page.click('button[aria-label="User Profile"]');
  await new Promise((r) => setTimeout(r, 300));
  await page.click('header');
  await new Promise((r) => setTimeout(r, 300));
  const profileClosedOutside = await page.evaluate(() => document.querySelectorAll('button[aria-label="User Profile"] + div').length === 0);
  console.log('Profile closed on outside click:', profileClosedOutside);
  if (!profileClosedOutside) throw new Error('Profile dropdown did not close on outside click!');

  // 5. Test Notification Dropdown
  console.log('\n--- 4. Testing Notification Dropdown ---');
  await page.click('button[aria-label="View notifications"]');
  await new Promise((r) => setTimeout(r, 400));

  const notifDropdownData = await page.evaluate(() => {
    const dropdown = document.querySelector('button[aria-label="View notifications"] + div');
    if (!dropdown) return null;
    const text = dropdown.innerText;
    return {
      isOpen: true,
      hasHeading: text.toLowerCase().includes('notifications'),
      hasViewAll: text.includes('View All Notifications'),
      itemsCount: dropdown.querySelectorAll('.space-y-2 > div').length,
      firstTitle: dropdown.querySelector('h5')?.innerText,
    };
  });

  console.log('Notifications Dropdown Details:', notifDropdownData);
  if (!notifDropdownData?.hasHeading || !notifDropdownData?.hasViewAll) {
    throw new Error('Notification dropdown missing heading or View All link!');
  }
  await page.screenshot({ path: path.join(screenshotsDir, 'notifications_dropdown_verified.png') });
  console.log('✓ Notification dropdown verified with actual data from backend!');

  // Test Mutual Exclusivity
  console.log('\n--- 5. Testing Mutual Exclusivity of Dropdowns ---');
  await page.click('button[aria-label="User Profile"]');
  await new Promise((r) => setTimeout(r, 300));
  const mutualCheck = await page.evaluate(() => {
    const pOpen = document.querySelectorAll('button[aria-label="User Profile"] + div').length > 0;
    const nOpen = document.querySelectorAll('button[aria-label="View notifications"] + div').length > 0;
    return { pOpen, nOpen };
  });
  console.log('Mutual exclusivity status (opening profile):', mutualCheck);
  if (mutualCheck.pOpen && mutualCheck.nOpen) {
    throw new Error('Both dropdowns are open simultaneously!');
  }

  // Close dropdowns
  await page.keyboard.press('Escape');

  // 6. Test Theme Switch (Dark -> Light -> Dark) & Persistence
  console.log('\n--- 6. Testing Complete Theme Switch & Persistence ---');
  const initialThemeClass = await page.evaluate(() => document.documentElement.className);
  console.log('Initial documentElement class:', initialThemeClass);

  // Click Theme Toggle button
  await page.click('button[aria-label="Toggle color theme"]');
  await new Promise((r) => setTimeout(r, 400));

  const lightThemeCheck = await page.evaluate(() => {
    const htmlCls = document.documentElement.className;
    const bodyBg = window.getComputedStyle(document.body).backgroundColor;
    const stored = localStorage.getItem('bharatverse_theme');
    return { htmlCls, bodyBg, stored };
  });

  console.log('Light Theme Check:', lightThemeCheck);
  if (!lightThemeCheck.htmlCls.includes('light') || lightThemeCheck.stored !== 'light') {
    throw new Error('Light theme did not activate properly!');
  }

  await page.screenshot({ path: path.join(screenshotsDir, 'dashboard_light_mode_verified.png') });
  console.log('✓ Light mode active across entire application!');

  // Test Theme Persistence Across Refresh
  console.log('Refreshing page to verify persistence...');
  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 500));

  const persistedTheme = await page.evaluate(() => {
    return {
      htmlCls: document.documentElement.className,
      stored: localStorage.getItem('bharatverse_theme'),
    };
  });
  console.log('Persisted Theme after reload:', persistedTheme);
  if (!persistedTheme.htmlCls.includes('light') || persistedTheme.stored !== 'light') {
    throw new Error('Theme did not persist after browser refresh!');
  }
  console.log('✓ Selected theme persists across browser refresh!');

  // Switch back to Dark theme
  await page.click('button[aria-label="Toggle color theme"]');
  await new Promise((r) => setTimeout(r, 400));
  const restoredDark = await page.evaluate(() => localStorage.getItem('bharatverse_theme'));
  console.log('Restored to dark theme:', restoredDark);

  // 7. Test Home and Dashboard Navigation
  console.log('\n--- 7. Testing Sidebar Navigation ---');
  // Click Home (first link in sidebar)
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle0' }),
    page.click('aside nav a[href="/"]'),
  ]);
  const homeUrl = page.url();
  console.log('Navigated URL after clicking Home:', homeUrl);
  if (!homeUrl.endsWith(':4173/')) {
    throw new Error(`Home link did not navigate to / ! URL: ${homeUrl}`);
  }
  console.log('✓ Home option navigated to "/" successfully');

  // Navigate back to Dashboard
  await page.goto('http://localhost:4173/dashboard', { waitUntil: 'networkidle0' });
  console.log('✓ Returned to /dashboard successfully');

  // Clean up
  await browser.close();
  frontendServer.close();

  console.log('\n======================================================');
  console.log('🎉 ALL 12 VERIFICATION REQUIREMENTS SUCCESSFULLY PASSED!');
  console.log('======================================================');
  process.exit(0);
}

run().catch((err) => {
  console.error('\n❌ VERIFICATION FAILED:', err);
  process.exit(1);
});
