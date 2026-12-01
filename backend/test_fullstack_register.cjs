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

  // Wait 3 seconds for backend to start and connect to MongoDB
  await new Promise((r) => setTimeout(r, 3000));

  console.log('--- 2. Starting Frontend Static Server on port 4175 ---');
  await new Promise((r) => frontendServer.listen(4175, r));

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const screenshotsDir = path.join(projectRoot, 'test_screenshots_register');
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir);
  }

  const resolutions = [
    { width: 1366, height: 768, name: '1366x768' },
    { width: 1440, height: 900, name: '1440x900' },
    { width: 1920, height: 1080, name: '1920x1080' },
    { width: 768, height: 1024, name: 'tablet_768x1024' },
    { width: 375, height: 667, name: 'mobile_375x667' },
  ];

  const responsiveResults = [];

  for (const res of resolutions) {
    const page = await browser.newPage();
    await page.setViewport({ width: res.width, height: res.height, deviceScaleFactor: 1 });
    await page.goto('http://localhost:4175/register', { waitUntil: 'networkidle0' });

    const metrics = await page.evaluate(() => {
      const doc = document.documentElement;
      const body = document.body;
      const scrollWidth = Math.max(doc.scrollWidth, body.scrollWidth);
      const clientWidth = doc.clientWidth;
      const hasHorizontalOverflow = scrollWidth > clientWidth;

      const form = document.querySelector('form');
      return {
        clientWidth,
        scrollWidth,
        hasHorizontalOverflow,
        formVisible: !!form,
      };
    });

    const shotPath = path.join(screenshotsDir, `register_${res.name}.png`);
    await page.screenshot({ path: shotPath, fullPage: false });

    responsiveResults.push({
      resolution: res.name,
      ...metrics,
      screenshot: shotPath,
    });

    await page.close();
  }

  console.log('RESPONSIVE_AUDIT_RESULTS:', JSON.stringify(responsiveResults, null, 2));

  // --- 3. End-to-End Functional & Security Testing on 1366x768 ---
  console.log('--- 3. Testing Interactions on 1366x768 (User Laptop) ---');
  const page = await browser.newPage();
  await page.setViewport({ width: 1366, height: 768, deviceScaleFactor: 1 });
  await page.goto('http://localhost:4175/register', { waitUntil: 'networkidle0' });

  // TEST A: Admin button click -> security notice
  console.log('Running Test A: Admin security notice...');
  const adminBtn = await page.$('button ::-p-text(Admin)');
  if (adminBtn) await adminBtn.click();
  await new Promise((r) => setTimeout(r, 400));
  await page.screenshot({ path: path.join(screenshotsDir, 'register_admin_notice.png') });

  // Switch back to Student
  const studentBtn = await page.$('button ::-p-text(Student / Explorer)');
  if (studentBtn) await studentBtn.click();
  await new Promise((r) => setTimeout(r, 300));

  // TEST B: Empty submission -> field error messages
  console.log('Running Test B: Empty submission validation...');
  const submitBtn = await page.$('button[type="submit"]');
  if (submitBtn) await submitBtn.click();
  await new Promise((r) => setTimeout(r, 400));
  await page.screenshot({ path: path.join(screenshotsDir, 'register_validation_errors.png') });

  // TEST C: Fill valid user data
  console.log('Running Test C: Real registration submission to MongoDB...');
  const uniqueId = Date.now();
  const testEmail = `aadrsh.explorer.${uniqueId}@bharatverse.in`;

  await page.type('input[placeholder="Enter your full name"]', 'Aadrsh Chaurasiya');
  await page.type('input[placeholder="Enter your email"]', testEmail);
  await page.type('input[placeholder="Create a strong password"]', 'Heritage@2026!');
  await page.type('input[placeholder="Confirm your password"]', 'Heritage@2026!');

  // Date of Birth
  const dobInput = await page.$('input[type="date"]');
  if (dobInput) {
    await dobInput.evaluate((el) => {
      el.value = '2002-08-20';
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }

  // Select Interest
  await page.select('select', 'Indian History');

  // Accept Terms Checkbox
  const termsCheckbox = await page.$('form button:has(svg)');
  if (termsCheckbox) await termsCheckbox.click();

  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({ path: path.join(screenshotsDir, 'register_filled_form.png') });

  // Submit form to backend
  if (submitBtn) await submitBtn.click();
  console.log('Form submitted, waiting for backend response...');
  await new Promise((r) => setTimeout(r, 1000));
  await page.screenshot({ path: path.join(screenshotsDir, 'register_success_banner.png') });

  // Wait for redirect to /login
  await new Promise((r) => setTimeout(r, 2000));
  console.log('Redirected URL:', page.url());
  await page.screenshot({ path: path.join(screenshotsDir, 'register_redirected_to_login.png') });

  // TEST D: Test duplicate email rejection
  console.log('Running Test D: Duplicate email rejection test...');
  await page.goto('http://localhost:4175/register', { waitUntil: 'networkidle0' });
  await page.type('input[placeholder="Enter your full name"]', 'Aadrsh Chaurasiya');
  await page.type('input[placeholder="Enter your email"]', testEmail); // SAME EMAIL
  await page.type('input[placeholder="Create a strong password"]', 'Heritage@2026!');
  await page.type('input[placeholder="Confirm your password"]', 'Heritage@2026!');
  if (dobInput) {
    const dob2 = await page.$('input[type="date"]');
    await dob2.evaluate((el) => {
      el.value = '2002-08-20';
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }
  await page.select('select', 'Indian Culture');
  const termsBtn2 = await page.$('form button:has(svg)');
  if (termsBtn2) await termsBtn2.click();

  const submitBtn2 = await page.$('button[type="submit"]');
  if (submitBtn2) await submitBtn2.click();

  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: path.join(screenshotsDir, 'register_duplicate_email_409.png') });

  await page.close();
  await browser.close();
  frontendServer.close();
  backendProcess.kill();

  console.log('=== TEST SUITE COMPLETED SUCCESSFULLY ===');
  process.exit(0);
}

main().catch((err) => {
  console.error('[Test Error]:', err);
  process.exit(1);
});
