const path = require('path');
const fs = require('fs');
const http = require('http');
const { spawn } = require('child_process');

const projectRoot = 'c:\\Users\\AADRSH\\OneDrive\\Desktop\\sem_project';
const distDir = path.join(projectRoot, 'dist');
const puppeteer = require(path.join(projectRoot, 'node_modules', 'puppeteer'));

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

const frontendServer = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath === '/' || !path.extname(reqPath)) reqPath = '/index.html';
  let filePath = path.join(distDir, reqPath);
  if (!fs.existsSync(filePath)) filePath = path.join(distDir, 'index.html');
  const ext = path.extname(filePath);
  const contentType = mimeTypes[ext] || 'application/octet-stream';
  fs.readFile(filePath, (err, content) => {
    if (err) { res.writeHead(500); res.end(err.code); }
    else { res.writeHead(200, { 'Content-Type': contentType }); res.end(content, 'utf-8'); }
  });
});

async function main() {
  const backendProcess = spawn('node', ['server.js'], { cwd: path.join(projectRoot, 'backend'), stdio: 'pipe', shell: true });
  await new Promise((r) => setTimeout(r, 3000));
  await new Promise((r) => frontendServer.listen(4176, r));

  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1366, height: 768, deviceScaleFactor: 1 });

  // Login with existing user
  const uniqueId = Date.now();
  const testStudent = {
    fullName: 'Aadrsh Heritage Scholar',
    email: `aadrsh.scholar.${uniqueId}@bharatverse.in`,
    password: 'Password@2026!',
    confirmPassword: 'Password@2026!',
    dateOfBirth: '2001-01-01',
    interest: 'Indian History',
    acceptedTerms: true,
  };

  // Register
  await page.evaluate(async (student) => {
    await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student),
    });
  }, testStudent);

  // Login via fetch
  const loginData = await page.evaluate(async (student) => {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: student.email, password: student.password, userType: 'student' }),
    });
    const json = await res.json();
    localStorage.setItem('bharatverse_token', json.token);
    localStorage.setItem('bharatverse_user', JSON.stringify(json.user));
    return json;
  }, testStudent);

  const authHeaders = {
    Authorization: `Bearer ${loginData.token}`,
    'Content-Type': 'application/json',
  };

  // Mutate some data in MongoDB
  await page.evaluate(async (headers) => {
    // 5 Maurya lessons
    for (let i = 0; i < 5; i++) {
      await fetch('http://localhost:5000/api/dashboard/lessons/complete', {
        method: 'POST',
        headers,
        body: JSON.stringify({ courseSlug: 'the-maurya-empire' }),
      });
    }
    // 4 Gupta lessons
    for (let i = 0; i < 4; i++) {
      await fetch('http://localhost:5000/api/dashboard/lessons/complete', {
        method: 'POST',
        headers,
        body: JSON.stringify({ courseSlug: 'the-gupta-empire' }),
      });
    }
    // Quiz
    await fetch('http://localhost:5000/api/dashboard/quizzes/submit', {
      method: 'POST',
      headers,
      body: JSON.stringify({ quizSlug: 'maurya-empire-quiz', score: 10, totalQuestions: 10 }),
    });
    // Event
    const eveRes = await fetch('http://localhost:5000/api/dashboard/events', { headers });
    const events = await eveRes.json();
    if (events.events?.[0]) {
      await fetch(`http://localhost:5000/api/dashboard/events/${events.events[0].id}/register`, {
        method: 'POST',
        headers,
        body: JSON.stringify({}),
      });
    }
  }, authHeaders);

  // Navigate to dashboard
  await page.goto('http://localhost:4176/dashboard', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 2000));

  const shotPath = path.join(projectRoot, 'test_screenshots_dashboard', 'dashboard_fullpage_1366x768.png');
  await page.screenshot({ path: shotPath, fullPage: true });
  console.log('Saved fullpage screenshot:', shotPath);

  await page.close();
  await browser.close();
  frontendServer.close();
  backendProcess.kill();
  process.exit(0);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
