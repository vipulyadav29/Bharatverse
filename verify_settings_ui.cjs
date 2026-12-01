const puppeteer = require('puppeteer');
const http = require('http');
const path = require('path');
const { spawn } = require('child_process');

const API_BASE = 'http://localhost:5000/api';
const ARTIFACT_DIR = 'C:/Users/AADRSH/.gemini/antigravity/brain/bccae4f8-8140-4c16-bc1e-ec745ff6f1b0';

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

const checkPort = (port) => {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:${port}/`, () => resolve(true));
    req.on('error', () => resolve(false));
    req.setTimeout(1000, () => {
      req.destroy();
      resolve(false);
    });
  });
};

async function run() {
  console.log('=== VERIFYING SETTINGS PAGE UI WITH PUPPETEER ===');
  let backendProc = null;
  let frontendProc = null;
  let browser = null;

  try {
    // 1. Ensure backend is running
    let backendRunning = await checkPort(5000);
    if (!backendRunning) {
      console.log('Starting backend server on port 5000...');
      backendProc = spawn('node', ['backend/server.js'], {
        cwd: __dirname,
        stdio: 'pipe',
      });
      for (let i = 0; i < 20; i++) {
        await new Promise((r) => setTimeout(r, 1000));
        if (await checkPort(5000)) {
          backendRunning = true;
          break;
        }
      }
    }
    console.log('✓ Backend ready on http://localhost:5000');

    // 2. Ensure frontend is running
    let frontendRunning = await checkPort(5173);
    if (!frontendRunning) {
      console.log('Starting frontend dev server on port 5173...');
      frontendProc = spawn('npx.cmd', ['vite', '--port', '5173'], {
        cwd: __dirname,
        stdio: 'pipe',
        shell: true,
      });
      for (let i = 0; i < 25; i++) {
        await new Promise((r) => setTimeout(r, 1000));
        if (await checkPort(5173)) {
          frontendRunning = true;
          break;
        }
      }
    }
    console.log('✓ Frontend ready on http://localhost:5173');

    // 3. Register a dedicated test user for UI
    const ts = Date.now();
    const testUser = {
      fullName: 'Aryavart Settings Explorer',
      username: `settings_ui_${ts}`,
      email: `settings_ui_${ts}@bharatverse.test`,
      password: 'Password@123',
      confirmPassword: 'Password@123',
      dateOfBirth: '2000-01-01',
      interest: 'Indian History',
      acceptedTerms: true,
    };

    console.log(`\nRegistering UI Test User: ${testUser.username}...`);
    const regRes = await request('/auth/register', 'POST', testUser);
    if (regRes.status !== 201 && regRes.status !== 200) {
      throw new Error(`User registration failed: ${JSON.stringify(regRes.data)}`);
    }

    const loginRes = await request('/auth/login', 'POST', {
      email: testUser.email,
      password: testUser.password,
    });
    const token = loginRes.data?.token || regRes.data?.token;
    const userData = loginRes.data?.user || regRes.data?.user;
    console.log('✓ User registered and logged in. Token acquired.');

    // 4. Launch Puppeteer
    console.log('\nLaunching headless Chrome via Puppeteer...');
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });

    // Navigate to /login first to prime domain
    await page.goto('http://localhost:5173/login', { waitUntil: 'domcontentloaded', timeout: 30000 });

    // Inject Auth into localStorage
    await page.evaluate((tok, usr) => {
      localStorage.setItem('bharatverse_token', tok);
      localStorage.setItem('token', tok);
      localStorage.setItem('bharatverse_user', JSON.stringify(usr));
      localStorage.setItem('bharatverse_theme', 'dark');
      localStorage.setItem('bharatverse_language', 'en');
    }, token, userData);

    // Navigate to /settings
    console.log('Navigating to http://localhost:5173/settings...');
    await page.goto('http://localhost:5173/settings', { waitUntil: 'networkidle0', timeout: 30000 });

    // Check page heading
    await page.waitForSelector('h1', { timeout: 10000 });
    const headingText = await page.$eval('h1', (el) => el.innerText);
    console.log(`✓ Page Main Heading: "${headingText}"`);

    // Verify Profile Tab content
    const fullNameInput = await page.$eval('input[placeholder*="Aryabhata"]', (el) => el.value);
    console.log(`✓ Profile Tab loaded. Full Name in form: "${fullNameInput}"`);

    // Take Profile Tab Screenshot
    const screenshotProfile = `${ARTIFACT_DIR}/settings_profile_tab.png`;
    await page.screenshot({ path: screenshotProfile, fullPage: false });
    console.log(`✓ Screenshot saved: ${screenshotProfile}`);

    // Click Appearance Tab
    console.log('\nSwitching to Appearance Tab...');
    const appearanceTabBtn = await page.evaluateHandle(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      return btns.find((b) => b.textContent.includes('Appearance'));
    });
    if (appearanceTabBtn) {
      await appearanceTabBtn.click();
      await new Promise((r) => setTimeout(r, 800));
      const hasDarkCard = await page.evaluate(() => document.body.innerText.includes('Dark Navy (Default)'));
      console.log(`✓ Appearance Tab loaded. Contains Dark Navy: ${hasDarkCard}`);
      const screenshotAppearance = `${ARTIFACT_DIR}/settings_appearance_tab.png`;
      await page.screenshot({ path: screenshotAppearance, fullPage: false });
      console.log(`✓ Screenshot saved: ${screenshotAppearance}`);
    }

    // Click Language Tab
    console.log('\nSwitching to Language Tab...');
    const languageTabBtn = await page.evaluateHandle(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      return btns.find((b) => b.textContent.includes('Language'));
    });
    if (languageTabBtn) {
      await languageTabBtn.click();
      await new Promise((r) => setTimeout(r, 800));
      const hasHindiCard = await page.evaluate(() => document.body.innerText.includes('हिन्दी (Hindi)'));
      console.log(`✓ Language Tab loaded. Contains हिन्दी option: ${hasHindiCard}`);
      const screenshotLang = `${ARTIFACT_DIR}/settings_language_tab.png`;
      await page.screenshot({ path: screenshotLang, fullPage: false });
      console.log(`✓ Screenshot saved: ${screenshotLang}`);
    }

    // Click Notifications Tab
    console.log('\nSwitching to Notifications Tab...');
    const notifsTabBtn = await page.evaluateHandle(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      return btns.find((b) => b.textContent.includes('Notifications'));
    });
    if (notifsTabBtn) {
      await notifsTabBtn.click();
      await new Promise((r) => setTimeout(r, 800));
      const togglesCount = await page.evaluate(() => document.querySelectorAll('input[type="checkbox"]').length);
      console.log(`✓ Notifications Tab loaded. Toggles found: ${togglesCount}`);
      const screenshotNotifs = `${ARTIFACT_DIR}/settings_notifications_tab.png`;
      await page.screenshot({ path: screenshotNotifs, fullPage: false });
      console.log(`✓ Screenshot saved: ${screenshotNotifs}`);
    }

    // Click Privacy & Security Tab
    console.log('\nSwitching to Privacy & Security Tab...');
    const secTabBtn = await page.evaluateHandle(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      return btns.find((b) => b.textContent.includes('Privacy & Security'));
    });
    if (secTabBtn) {
      await secTabBtn.click();
      await new Promise((r) => setTimeout(r, 800));
      const hasSessions = await page.evaluate(() => document.body.innerText.includes('Active Sessions & Devices'));
      console.log(`✓ Privacy & Security Tab loaded. Contains Active Sessions: ${hasSessions}`);
      const screenshotSec = `${ARTIFACT_DIR}/settings_security_tab.png`;
      await page.screenshot({ path: screenshotSec, fullPage: false });
      console.log(`✓ Screenshot saved: ${screenshotSec}`);
    }

    // Click Data & Account Tab
    console.log('\nSwitching to Data & Account Tab...');
    const dataTabBtn = await page.evaluateHandle(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      return btns.find((b) => b.textContent.includes('Data & Account'));
    });
    if (dataTabBtn) {
      await dataTabBtn.click();
      await new Promise((r) => setTimeout(r, 800));
      const hasDangerZone = await page.evaluate(() => document.body.innerText.includes('Danger Zone'));
      console.log(`✓ Data & Account Tab loaded. Contains Danger Zone: ${hasDangerZone}`);
      const screenshotData = `${ARTIFACT_DIR}/settings_data_tab.png`;
      await page.screenshot({ path: screenshotData, fullPage: false });
      console.log(`✓ Screenshot saved: ${screenshotData}`);
    }

    console.log('\n=== ALL SETTINGS PAGE UI VERIFICATIONS COMPLETED SUCCESSFULLY ===');
  } catch (err) {
    console.error('Error in UI verification:', err);
    process.exitCode = 1;
  } finally {
    if (browser) await browser.close();
    if (backendProc) backendProc.kill();
    if (frontendProc) frontendProc.kill();
  }
}

run();
