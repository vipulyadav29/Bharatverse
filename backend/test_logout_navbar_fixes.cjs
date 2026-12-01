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
  console.log('=== VERIFYING NAVBAR AUTHENTICATION STATE & LOGOUT PURGE ===\n');

  // Start Frontend static server on 4173
  await new Promise((resolve) => frontendServer.listen(4173, resolve));
  console.log('✓ Frontend server running on http://localhost:4173');

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();

  // 1. Open website without logging in
  console.log('\n--- 1. Testing Guest User Navbar on Landing, Login, and Register Pages ---');
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 400));

  const landingGuest = await page.evaluate(() => {
    const text = document.querySelector('nav').innerText;
    return {
      hasLogin: text.includes('Login'),
      hasSignUp: text.includes('Sign Up'),
      hasAadrsh: text.includes('Aadrsh'),
      hasLogout: text.includes('Logout'),
    };
  });
  console.log('Landing Page Guest Navbar:', landingGuest);
  if (!landingGuest.hasLogin || !landingGuest.hasSignUp || landingGuest.hasAadrsh || landingGuest.hasLogout) {
    throw new Error('Landing guest navbar failed: must have Login & Sign Up, NO Aadrsh, NO Logout!');
  }
  await page.screenshot({ path: path.join(screenshotsDir, 'landing_guest_verified.png') });

  // Check /login as Guest
  await page.goto('http://localhost:4173/login', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 400));

  const loginGuest = await page.evaluate(() => {
    const header = document.querySelector('header');
    const text = header.innerText;
    return {
      hasLogin: text.includes('Login'),
      hasSignUp: text.includes('Sign Up'),
      hasAadrsh: text.includes('Aadrsh'),
      hasHistoryEnthusiast: text.includes('History Enthusiast'),
      hasLogout: text.includes('Logout') || text.includes('Sign Out'),
      hasNotifications: header.querySelectorAll('button[title="Notifications"]').length > 0,
      hasAvatar: header.querySelectorAll('img[alt*="Profile"]').length > 0,
    };
  });
  console.log('Login Page Guest Navbar:', loginGuest);
  if (loginGuest.hasAadrsh || loginGuest.hasHistoryEnthusiast || loginGuest.hasNotifications || loginGuest.hasAvatar) {
    throw new Error('Login page guest navbar still has hardcoded user info or notifications!');
  }
  if (!loginGuest.hasLogin || !loginGuest.hasSignUp) {
    throw new Error('Login page guest navbar must display Login and Sign Up buttons!');
  }
  await page.screenshot({ path: path.join(screenshotsDir, 'login_guest_navbar_verified.png') });
  console.log('✓ /login displays clean guest navbar without old user info or notifications');

  // Check /register as Guest
  await page.goto('http://localhost:4173/register', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 400));

  const registerGuest = await page.evaluate(() => {
    const header = document.querySelector('header');
    const text = header.innerText;
    return {
      hasLogin: text.includes('Login'),
      hasSignUp: text.includes('Sign Up'),
      hasAadrsh: text.includes('Aadrsh'),
      hasHistoryEnthusiast: text.includes('History Enthusiast'),
      hasNotifications: header.querySelectorAll('button[title="Notifications"]').length > 0,
    };
  });
  console.log('Register Page Guest Navbar:', registerGuest);
  if (registerGuest.hasAadrsh || registerGuest.hasHistoryEnthusiast || registerGuest.hasNotifications) {
    throw new Error('Register page guest navbar still has hardcoded user info or notifications!');
  }
  await page.screenshot({ path: path.join(screenshotsDir, 'register_guest_navbar_verified.png') });
  console.log('✓ /register displays clean guest navbar without old user info');

  // 2. Register & Log in with Account 1 (Chanakya)
  console.log('\n--- 2. Registering & Logging in with Account 1 ---');
  const unique1 = Date.now();
  const email1 = `chanakya_${unique1}@bharatverse.in`;
  const name1 = `Chanakya Pandit ${unique1 % 1000}`;

  await request(
    { hostname: '127.0.0.1', port: 5000, path: '/api/auth/register', method: 'POST', headers: { 'Content-Type': 'application/json' } },
    { fullName: name1, email: email1, password: 'Password@123', confirmPassword: 'Password@123', dateOfBirth: '1995-03-20', interest: 'Indian History', acceptedTerms: true }
  );

  const logRes1 = await request(
    { hostname: '127.0.0.1', port: 5000, path: '/api/auth/login', method: 'POST', headers: { 'Content-Type': 'application/json' } },
    { email: email1, password: 'Password@123', userType: 'student' }
  );

  const token1 = logRes1.data.token;
  const user1 = logRes1.data.user;

  // Set Auth in browser
  await page.evaluate((t, u) => {
    localStorage.setItem('bharatverse_token', t);
    localStorage.setItem('bharatverse_user', JSON.stringify(u));
  }, token1, user1);

  // Visit Landing page as Account 1
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 400));

  const auth1Check = await page.evaluate((n) => {
    const text = document.querySelector('nav').innerText;
    return {
      hasUser1: text.includes(n),
      hasLogout: text.includes('Logout'),
      hasLogin: text.includes('Login'),
      hasSignUp: text.includes('Sign Up'),
    };
  }, name1);
  console.log('Account 1 Landing Navbar:', auth1Check);
  if (!auth1Check.hasUser1 || !auth1Check.hasLogout || auth1Check.hasLogin || auth1Check.hasSignUp) {
    throw new Error('Account 1 navbar display failed!');
  }
  console.log('✓ Account 1 username and logout appear on landing page');

  // 3. Perform Logout
  console.log('\n--- 3. Testing Logout and Immediate Purge of State ---');
  await page.click('nav button[title="Logout from BharatVerse"]');
  await new Promise((r) => setTimeout(r, 600));

  const postLogoutLanding = await page.evaluate((n) => {
    const text = document.querySelector('nav').innerText;
    return {
      hasUser1: text.includes(n),
      hasAadrsh: text.includes('Aadrsh'),
      hasLogin: text.includes('Login'),
      hasSignUp: text.includes('Sign Up'),
      storedToken: localStorage.getItem('bharatverse_token'),
      storedUser: localStorage.getItem('bharatverse_user'),
    };
  }, name1);
  console.log('After Logout on Landing:', postLogoutLanding);
  if (postLogoutLanding.hasUser1 || postLogoutLanding.hasAadrsh || !postLogoutLanding.hasLogin || postLogoutLanding.storedToken || postLogoutLanding.storedUser) {
    throw new Error('Post-logout state still contains user information or token!');
  }
  console.log('✓ Immediate logout purge verified: token and user data completely wiped from storage and UI');

  // 4. Navigate to Login and Registration pages after logout
  console.log('\n--- 4. Navigating to /login and /register after logout ---');
  await page.goto('http://localhost:4173/login', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 400));

  const postLogoutLogin = await page.evaluate(() => {
    const text = document.querySelector('header').innerText;
    return {
      hasAadrsh: text.includes('Aadrsh'),
      hasChanakya: text.includes('Chanakya'),
      hasHistoryEnthusiast: text.includes('History Enthusiast'),
      hasLogin: text.includes('Login'),
      hasSignUp: text.includes('Sign Up'),
    };
  });
  console.log('Post-logout Login Navbar:', postLogoutLogin);
  if (postLogoutLogin.hasAadrsh || postLogoutLogin.hasChanakya || postLogoutLogin.hasHistoryEnthusiast || !postLogoutLogin.hasLogin) {
    throw new Error('Post-logout /login page navbar still showed previous user info!');
  }
  console.log('✓ Post-logout /login page verified: clean guest state with Login and Sign Up buttons');

  await page.goto('http://localhost:4173/register', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 400));

  const postLogoutRegister = await page.evaluate(() => {
    const text = document.querySelector('header').innerText;
    return {
      hasAadrsh: text.includes('Aadrsh'),
      hasChanakya: text.includes('Chanakya'),
      hasLogin: text.includes('Login'),
      hasSignUp: text.includes('Sign Up'),
    };
  });
  console.log('Post-logout Register Navbar:', postLogoutRegister);
  if (postLogoutRegister.hasAadrsh || postLogoutRegister.hasChanakya || !postLogoutRegister.hasSignUp) {
    throw new Error('Post-logout /register page navbar still showed previous user info!');
  }
  console.log('✓ Post-logout /register page verified: clean guest state');

  // 5. Log in with Account 2 (Harsha Vardhana)
  console.log('\n--- 5. Logging in with Account 2 (Second User) ---');
  const unique2 = Date.now() + 100;
  const email2 = `harsha_${unique2}@bharatverse.in`;
  const name2 = `King Harsha ${unique2 % 1000}`;

  await request(
    { hostname: '127.0.0.1', port: 5000, path: '/api/auth/register', method: 'POST', headers: { 'Content-Type': 'application/json' } },
    { fullName: name2, email: email2, password: 'Password@123', confirmPassword: 'Password@123', dateOfBirth: '1998-07-10', interest: 'Ancient Civilizations', acceptedTerms: true }
  );

  const logRes2 = await request(
    { hostname: '127.0.0.1', port: 5000, path: '/api/auth/login', method: 'POST', headers: { 'Content-Type': 'application/json' } },
    { email: email2, password: 'Password@123', userType: 'student' }
  );

  const token2 = logRes2.data.token;
  const user2 = logRes2.data.user;

  // Set Account 2 in browser
  await page.evaluate((t, u) => {
    localStorage.setItem('bharatverse_token', t);
    localStorage.setItem('bharatverse_user', JSON.stringify(u));
  }, token2, user2);

  // Visit Landing as Account 2
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 400));

  const auth2Check = await page.evaluate((n1, n2) => {
    const text = document.querySelector('nav').innerText;
    return {
      hasUser2: text.includes(n2),
      hasUser1: text.includes(n1),
      hasAadrsh: text.includes('Aadrsh'),
    };
  }, name1, name2);
  console.log('Account 2 Landing Navbar Check:', auth2Check);
  if (!auth2Check.hasUser2 || auth2Check.hasUser1 || auth2Check.hasAadrsh) {
    throw new Error('Account 2 navbar check failed! Account 1 or Aadrsh was still visible!');
  }
  console.log(`✓ Confirmed: Account 2 (${name2}) correctly displayed, Account 1 and Aadrsh completely absent!`);

  // Visit Dashboard as Account 2
  await page.goto('http://localhost:4173/dashboard', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 600));

  const dashboard2Check = await page.evaluate((n2) => {
    const headerText = document.querySelector('header').innerText;
    const bannerText = document.querySelector('main').innerText;
    return {
      headerHasUser2: headerText.includes(n2),
      bannerHasUser2: bannerText.includes(n2),
    };
  }, name2);
  console.log('Dashboard Account 2 Check:', dashboard2Check);
  if (!dashboard2Check.headerHasUser2 || !dashboard2Check.bannerHasUser2) {
    throw new Error('Account 2 was not displayed on dashboard!');
  }
  console.log('✓ Account 2 successfully loaded in Dashboard and Navbar');

  // Clean up
  await browser.close();
  frontendServer.close();

  console.log('\n======================================================');
  console.log('🎉 ALL NAVBAR AUTH STATE & LOGOUT AUDIT TESTS PASSED!');
  console.log('======================================================');
  process.exit(0);
}

run().catch((err) => {
  console.error('\n❌ AUDIT FAILED:', err);
  process.exit(1);
});
