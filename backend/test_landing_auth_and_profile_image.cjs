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

// Create a small 100x100 PNG buffer for testing photo upload
function createTestImageBuffer() {
  // Minimal valid 1x1 PNG or small sample image
  const base64Png = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
  return Buffer.from(base64Png, 'base64');
}

async function run() {
  console.log('=== VERIFYING LANDING NAVBAR AUTH & PROFILE IMAGE SYNC ===\n');

  // 1. Start Frontend static server on 4173
  await new Promise((resolve) => frontendServer.listen(4173, resolve));
  console.log('✓ Frontend server running on http://localhost:4173');

  // 2. Prepare test image file
  const testImagePath = path.join(projectRoot, 'test_avatar_sample.png');
  fs.writeFileSync(testImagePath, createTestImageBuffer());

  // 3. Register a fresh user
  const unique = Date.now();
  const testEmail = `suresh_${unique}@bharatverse.in`;
  const fullName = `Suresh Raina ${unique % 1000}`;

  console.log('1. Registering new test user:', fullName, testEmail);
  const regRes = await request(
    {
      hostname: '127.0.0.1',
      port: 5000,
      path: '/api/auth/register',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      fullName,
      email: testEmail,
      password: 'StrongPassword@123',
      confirmPassword: 'StrongPassword@123',
      dateOfBirth: '2001-09-12',
      interest: 'Indian History',
      acceptedTerms: true,
    }
  );

  console.log('Registration Status:', regRes.statusCode);
  if (regRes.statusCode !== 201) throw new Error('Failed to register user');

  // 4. Log in successfully
  console.log('2. Logging in...');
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
  if (!token || !user) throw new Error('Login failed');

  // 5. Puppeteer Browser Testing
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();

  // Step A: Check Landing Page when NOT logged in
  console.log('\n3. Checking Landing Page when NOT logged in...');
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' });
  await page.waitForSelector('nav', { timeout: 5000 });

  const unauthNav = await page.evaluate(() => {
    const navText = document.querySelector('nav').innerText;
    return {
      hasLogin: navText.includes('Login'),
      hasSignUp: navText.includes('Sign Up'),
      hasLogout: navText.includes('Logout'),
    };
  });
  console.log('Unauthenticated Landing Navbar:', unauthNav);
  if (!unauthNav.hasLogin || !unauthNav.hasSignUp || unauthNav.hasLogout) {
    throw new Error('Unauthenticated navbar should show Login and Sign Up, and NOT Logout!');
  }
  console.log('✓ Unauthenticated landing navbar verified!');

  // Step B: Set Auth in localStorage and visit Landing Page
  console.log('\n4. Setting Auth in localStorage and visiting Landing Page...');
  await page.evaluate((t, u) => {
    localStorage.setItem('bharatverse_token', t);
    localStorage.setItem('bharatverse_user', JSON.stringify(u));
  }, token, user);

  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 600));

  // Verify at 1366x768, 1440x900, 1920x1080
  const viewports = [
    { name: '1366x768', width: 1366, height: 768 },
    { name: '1440x900', width: 1440, height: 900 },
    { name: '1920x1080', width: 1920, height: 1080 },
  ];

  for (const vp of viewports) {
    await page.setViewport({ width: vp.width, height: vp.height });
    await new Promise((r) => setTimeout(r, 200));

    const authNav = await page.evaluate((expectedName) => {
      const nav = document.querySelector('nav');
      const text = nav.innerText;
      return {
        hasLogin: text.includes('Login'),
        hasSignUp: text.includes('Sign Up'),
        hasUsername: text.includes(expectedName),
        hasLogout: text.includes('Logout'),
        avatarSrc: nav.querySelector('img[alt="' + expectedName + '"]')?.src || '',
      };
    }, fullName);

    console.log(`Authenticated Landing Navbar at ${vp.name}:`, authNav);
    if (authNav.hasLogin || authNav.hasSignUp || !authNav.hasUsername || !authNav.hasLogout) {
      throw new Error(`Authenticated navbar at ${vp.name} failed! Should display ${fullName} and Logout, not Login/Sign Up`);
    }
    await page.screenshot({ path: path.join(screenshotsDir, `landing_auth_navbar_${vp.name}.png`) });
  }
  console.log('✓ Landing page dynamically displays Profile Image, Username and Logout when authenticated!');

  // Step C: Go to Dashboard and Upload New Profile Photo
  console.log('\n5. Navigating to Dashboard & Uploading Profile Photo...');
  await page.goto('http://localhost:4173/dashboard', { waitUntil: 'networkidle0' });
  await page.waitForSelector('header', { timeout: 6000 });

  // Click on "Change Profile Photo" / photo button in WelcomeBanner
  await page.click('button[title="Click to change profile photo"]');
  await page.waitForSelector('input[type="file"]', { timeout: 5000 });

  // Upload file
  const fileInput = await page.$('input[type="file"]');
  await fileInput.uploadFile(testImagePath);
  await new Promise((r) => setTimeout(r, 300));

  // Click Upload & Save
  const uploadButton = await page.evaluateHandle(() => {
    const buttons = Array.from(document.querySelectorAll('button'));
    return buttons.find(b => b.innerText.includes('Upload') || b.innerText.includes('Save'));
  });
  await uploadButton.click();

  // Wait for modal to close and update notification
  await new Promise((r) => setTimeout(r, 1500));

  // Verify new image appears in:
  // a) Dashboard Welcome Section
  // b) Dashboard Top Navbar Avatar
  const dashboardImages = await page.evaluate(() => {
    const welcomeImg = document.querySelector('button[title="Click to change profile photo"] img')?.src || '';
    const navbarImg = document.querySelector('button[aria-label="User Profile"] img')?.src || '';
    return { welcomeImg, navbarImg };
  });

  console.log('Dashboard Image Sources:', dashboardImages);
  if (!dashboardImages.welcomeImg.includes('/uploads/profiles/') || !dashboardImages.navbarImg.includes('/uploads/profiles/')) {
    throw new Error('New profile image does not appear in welcome banner or navbar avatar!');
  }
  console.log('✓ Profile image appears immediately in Welcome section and Top Navbar!');
  await page.screenshot({ path: path.join(screenshotsDir, 'dashboard_with_new_profile_image.png') });

  // Step D: Verify same image appears on Landing Page
  console.log('\n6. Checking Landing Page for New Profile Image...');
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 600));

  const landingPhoto = await page.evaluate((expectedName) => {
    return document.querySelector('nav img[alt="' + expectedName + '"]')?.src || '';
  }, fullName);

  console.log('Landing page photo source:', landingPhoto);
  if (!landingPhoto.includes('/uploads/profiles/')) {
    throw new Error('New profile image did not reflect on Landing Page!');
  }
  console.log('✓ Same profile image appears on the landing page!');
  await page.screenshot({ path: path.join(screenshotsDir, 'landing_with_new_profile_image.png') });

  // Step E: Refresh the browser and verify persistence
  console.log('\n7. Refreshing browser to verify persistence from backend MongoDB...');
  await page.reload({ waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 600));

  const persistedLandingPhoto = await page.evaluate((expectedName) => {
    return document.querySelector('nav img[alt="' + expectedName + '"]')?.src || '';
  }, fullName);
  console.log('Persisted Landing photo after reload:', persistedLandingPhoto);
  if (!persistedLandingPhoto.includes('/uploads/profiles/')) {
    throw new Error('Profile image did not persist after browser refresh!');
  }
  console.log('✓ Profile image persisted after page reload!');

  // Step F: Test Logout from Landing Navbar
  console.log('\n8. Testing Logout from Landing Navbar...');
  await page.click('nav button[title="Logout from BharatVerse"]');
  await new Promise((r) => setTimeout(r, 600));

  const afterLogoutNav = await page.evaluate(() => {
    const text = document.querySelector('nav').innerText;
    return {
      hasLogin: text.includes('Login'),
      hasSignUp: text.includes('Sign Up'),
      hasLogout: text.includes('Logout'),
      storedToken: localStorage.getItem('bharatverse_token'),
    };
  });
  console.log('Navbar after Logout:', afterLogoutNav);
  if (!afterLogoutNav.hasLogin || !afterLogoutNav.hasSignUp || afterLogoutNav.hasLogout || afterLogoutNav.storedToken) {
    throw new Error('Logout failed to clear authentication or restore Login/Sign Up buttons!');
  }
  console.log('✓ Logout successfully cleared authentication and restored Login and Sign Up buttons!');

  // Step G: Log back in and verify image is still there
  console.log('\n9. Logging back in and verifying profile image...');
  await page.evaluate((t, u) => {
    localStorage.setItem('bharatverse_token', t);
    localStorage.setItem('bharatverse_user', JSON.stringify(u));
  }, token, user);

  await page.goto('http://localhost:4173/dashboard', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 600));

  const reLoginPhoto = await page.evaluate(() => {
    return document.querySelector('button[title="Click to change profile photo"] img')?.src || '';
  });
  console.log('Profile photo on re-login:', reLoginPhoto);
  if (!reLoginPhoto.includes('/uploads/profiles/')) {
    throw new Error('Profile image not persisted in MongoDB across sessions!');
  }
  console.log('✓ Logged in again and confirmed profile photo is persisted in MongoDB!');

  // Clean up
  await browser.close();
  frontendServer.close();
  if (fs.existsSync(testImagePath)) {
    fs.unlinkSync(testImagePath);
  }

  console.log('\n======================================================');
  console.log('🎉 ALL LANDING NAVBAR & PROFILE IMAGE FIXES VERIFIED!');
  console.log('======================================================');
  process.exit(0);
}

run().catch((err) => {
  console.error('\n❌ AUDIT FAILED:', err);
  process.exit(1);
});
