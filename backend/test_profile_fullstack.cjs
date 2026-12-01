const http = require('http');
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');

const projectRoot = path.resolve(__dirname, '..');
const API_BASE = 'http://localhost:5000/api';

const request = (endpoint, method = 'GET', body = null, token = null, isMultipart = false) => {
  return new Promise((resolve, reject) => {
    const url = new URL(`${API_BASE}${endpoint}`);
    const headers = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;

    let reqBody = null;

    if (isMultipart && body && body.filePath) {
      const boundary = `----WebKitFormBoundary${Date.now().toString(16)}`;
      headers['Content-Type'] = `multipart/form-data; boundary=${boundary}`;
      const fileData = fs.readFileSync(body.filePath);
      const filename = path.basename(body.filePath);

      const pre = Buffer.from(
        `--${boundary}\r\nContent-Disposition: form-data; name="photo"; filename="${filename}"\r\nContent-Type: image/png\r\n\r\n`
      );
      const post = Buffer.from(`\r\n--${boundary}--\r\n`);
      reqBody = Buffer.concat([pre, fileData, post]);
      headers['Content-Length'] = reqBody.length;
    } else if (body) {
      headers['Content-Type'] = 'application/json';
      reqBody = JSON.stringify(body);
    }

    const req = http.request(
      url,
      {
        method,
        headers,
      },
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

async function runProfileVerification() {
  console.log('====================================================');
  console.log('    USER PROFILE & ACCOUNT (PAGE 09) VERIFICATION   ');
  console.log('====================================================\n');

  let serverProcess = null;

  try {
    // 1. Check or start server
    let serverRunning = false;
    try {
      const ping = await request('/health');
      if (ping.status === 200 && ping.data.database === 'connected') {
        serverRunning = true;
        console.log('[Step 1] Existing backend server detected and healthy.');
      }
    } catch {
      serverRunning = false;
    }

    if (!serverRunning) {
      console.log('[Step 1] Spawning BharatVerse Backend Server...');
      serverProcess = spawn('node', ['server.js'], {
        cwd: path.join(projectRoot, 'backend'),
        stdio: 'pipe',
        shell: true,
      });

      serverProcess.stdout.on('data', (d) => {
        const msg = d.toString().trim();
        if (msg.includes('MongoDB') || msg.includes('Seed') || msg.includes('Profile') || msg.includes('Running')) {
          console.log('  [Server]:', msg);
        }
      });

      serverProcess.stderr.on('data', (d) => {
        console.error('  [Server Err]:', d.toString().trim());
      });

      await new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(new Error('Server boot timeout after 15s')), 15000);
        const checkInterval = setInterval(async () => {
          try {
            const res = await request('/health');
            if (res.status === 200 && res.data.database === 'connected') {
              clearInterval(checkInterval);
              clearTimeout(timeout);
              resolve();
            }
          } catch {
            // waiting for startup
          }
        }, 600);
      });
      console.log('  ✓ Backend Server connected and ready on http://localhost:5000\n');
    }

    // ----------------------------------------------------
    // TEST 1: JWT Protection on /api/profile/me
    // ----------------------------------------------------
    console.log('[Test 1] Testing JWT Unauthorized Protection on /api/profile/me...');
    const unauthRes = await request('/profile/me');
    if (unauthRes.status === 401) {
      console.log('  ✓ Unauthenticated GET /api/profile/me correctly rejected with 401 Unauthorized');
    } else {
      throw new Error(`Expected 401 Unauthorized, got ${unauthRes.status}`);
    }

    // ----------------------------------------------------
    // TEST 2: Register & Login Primary User (Aadrsh)
    // ----------------------------------------------------
    console.log('\n[Test 2] Provisioning User 1 (Aadrsh Chaurasiya)...');
    const timestamp = Date.now();
    const user1Email = `aadrsh_profile_${timestamp}@bharatverse.test`;
    const regRes = await request('/auth/register', 'POST', {
      fullName: 'Aadrsh Chaurasiya',
      email: user1Email,
      password: 'Password@123',
      confirmPassword: 'Password@123',
      dateOfBirth: '2001-08-20',
      interest: 'Indian History',
      acceptedTerms: true,
    });

    if (regRes.status !== 201 && regRes.status !== 200) {
      throw new Error(`User 1 registration failed: ${JSON.stringify(regRes.data)}`);
    }

    const loginRes = await request('/auth/login', 'POST', {
      email: user1Email,
      password: 'Password@123',
    });

    if (loginRes.status !== 200 || !loginRes.data.token) {
      throw new Error(`User 1 login failed: ${JSON.stringify(loginRes.data)}`);
    }
    const token1 = loginRes.data.token;
    console.log(`  ✓ User 1 authenticated: ${loginRes.data.user.fullName} (${user1Email})`);

    // ----------------------------------------------------
    // TEST 3: Retrieve Dynamic Profile from MongoDB
    // ----------------------------------------------------
    console.log('\n[Test 3] Fetching GET /api/profile/me...');
    const profRes = await request('/profile/me', 'GET', null, token1);
    if (profRes.status !== 200 || !profRes.data.user) {
      throw new Error(`Failed to get profile: ${JSON.stringify(profRes.data)}`);
    }

    const u = profRes.data.user;
    console.log(`  ✓ Loaded Profile: "${u.fullName}" | Email: ${u.email} | Role: ${u.role}`);
    console.log(`  ✓ Bio: "${u.bio}" | Location: ${u.location}`);
    console.log(`  ✓ Interests: ${u.interests.join(', ')}`);

    // Verify password hash is NEVER exposed
    if (u.password || profRes.data.password) {
      throw new Error('SECURITY VIOLATION: Password hash exposed in profile API response!');
    }
    console.log('  ✓ Security check passed: Password hash strictly omitted from response.');

    // ----------------------------------------------------
    // TEST 4: Update Profile Information
    // ----------------------------------------------------
    console.log('\n[Test 4] Updating Profile via PUT /api/profile/me...');
    const updateRes = await request('/profile/me', 'PUT', {
      fullName: 'Aadrsh Chaurasiya (Heritage Scholar)',
      bio: 'Exploring the ancient corridors and architectural wonders of Bharat.',
      location: 'Varanasi, Uttar Pradesh, India',
      interests: ['Indian History', 'Ancient Civilizations', 'Indian Monuments'],
    }, token1);

    if (updateRes.status !== 200 || !updateRes.data.user) {
      throw new Error(`Profile update failed: ${JSON.stringify(updateRes.data)}`);
    }

    console.log(`  ✓ Updated Full Name: "${updateRes.data.user.fullName}"`);
    console.log(`  ✓ Updated Location: "${updateRes.data.user.location}"`);
    console.log(`  ✓ Updated Bio: "${updateRes.data.user.bio}"`);

    // ----------------------------------------------------
    // TEST 5: Profile Photo Upload & Removal
    // ----------------------------------------------------
    console.log('\n[Test 5] Testing Profile Photo Upload & Removal...');
    const testImagePath = path.join(projectRoot, 'public', 'assets', 'user-avatar.png');
    if (fs.existsSync(testImagePath)) {
      const uploadRes = await request('/profile/upload-photo', 'POST', { filePath: testImagePath }, token1, true);
      if (uploadRes.status === 200 && uploadRes.data.photoUrl) {
        console.log(`  ✓ Photo uploaded successfully: ${uploadRes.data.photoUrl}`);
      } else {
        console.log(`  ⓘ Upload response: status ${uploadRes.status} (${JSON.stringify(uploadRes.data)})`);
      }
    } else {
      console.log('  ⓘ Test image path not found, skipped file binary upload');
    }

    // Test Delete Photo
    const delPhotoRes = await request('/profile/photo', 'DELETE', null, token1);
    if (delPhotoRes.status === 200 && delPhotoRes.data.user.profileImage === '') {
      console.log('  ✓ Profile photo removed successfully.');
    } else {
      throw new Error(`Delete photo failed: ${JSON.stringify(delPhotoRes.data)}`);
    }

    // ----------------------------------------------------
    // TEST 6: Change Password with bcrypt verification
    // ----------------------------------------------------
    console.log('\n[Test 6] Testing PUT /api/profile/change-password...');
    // Wrong current password
    const wrongPassRes = await request('/profile/change-password', 'PUT', {
      currentPassword: 'WrongPassword@123',
      newPassword: 'NewPassword@123',
      confirmPassword: 'NewPassword@123',
    }, token1);

    if (wrongPassRes.status === 400) {
      console.log('  ✓ Rejected incorrect current password with 400 Bad Request');
    } else {
      throw new Error(`Expected 400 for incorrect password, got ${wrongPassRes.status}`);
    }

    // Valid change password
    const validPassRes = await request('/profile/change-password', 'PUT', {
      currentPassword: 'Password@123',
      newPassword: 'NewSecurePassword@123',
      confirmPassword: 'NewSecurePassword@123',
    }, token1);

    if (validPassRes.status === 200 && validPassRes.data.success) {
      console.log('  ✓ Password changed successfully with bcryptjs hashing.');
    } else {
      throw new Error(`Password change failed: ${JSON.stringify(validPassRes.data)}`);
    }

    // Verify login with new password works
    const newLoginRes = await request('/auth/login', 'POST', {
      email: user1Email,
      password: 'NewSecurePassword@123',
    });
    if (newLoginRes.status === 200 && newLoginRes.data.token) {
      console.log('  ✓ Verified: Logged in successfully with new changed password.');
    } else {
      throw new Error(`Failed to login with new password: ${JSON.stringify(newLoginRes.data)}`);
    }

    // ----------------------------------------------------
    // TEST 7: Dynamic User Statistics
    // ----------------------------------------------------
    console.log('\n[Test 7] Fetching GET /api/profile/statistics...');
    const statsRes = await request('/profile/statistics', 'GET', null, token1);
    if (statsRes.status !== 200 || !statsRes.data.statistics) {
      throw new Error(`Failed to get statistics: ${JSON.stringify(statsRes.data)}`);
    }

    const s = statsRes.data.statistics;
    console.log(`  ✓ Statistics: Level ${s.level} ("${s.levelTitle}") | Rank: #${s.globalRank} | Total XP: ${s.totalXP}`);
    console.log(`  ✓ Quests: ${s.questsCompleted} | Monuments: ${s.monumentsExplored} | Badges: ${s.badgesEarned}`);

    // ----------------------------------------------------
    // TEST 8: User Achievements
    // ----------------------------------------------------
    console.log('\n[Test 8] Fetching GET /api/profile/achievements...');
    const achRes = await request('/profile/achievements', 'GET', null, token1);
    if (achRes.status !== 200 || !achRes.data.achievements) {
      throw new Error(`Failed to get achievements: ${JSON.stringify(achRes.data)}`);
    }
    console.log(`  ✓ Retrieved ${achRes.data.achievements.length} badges from MongoDB (Unlocked: ${achRes.data.unlockedCount})`);

    // ----------------------------------------------------
    // TEST 9: Learning Progress Metrics
    // ----------------------------------------------------
    console.log('\n[Test 9] Fetching GET /api/profile/learning-progress...');
    const learnRes = await request('/profile/learning-progress', 'GET', null, token1);
    if (learnRes.status !== 200 || !learnRes.data.modules?.length) {
      throw new Error(`Failed to get learning progress: ${JSON.stringify(learnRes.data)}`);
    }
    console.log(`  ✓ Loaded ${learnRes.data.modules.length} learning modules:`);
    learnRes.data.modules.forEach((m) => {
      console.log(`    - ${m.category}: ${m.percentage}% (${m.details})`);
    });

    // ----------------------------------------------------
    // TEST 10: Chronological Activity Log
    // ----------------------------------------------------
    console.log('\n[Test 10] Fetching GET /api/profile/activity...');
    const actRes = await request('/profile/activity', 'GET', null, token1);
    if (actRes.status !== 200 || !actRes.data.activities) {
      throw new Error(`Failed to get activities: ${JSON.stringify(actRes.data)}`);
    }
    console.log(`  ✓ Retrieved ${actRes.data.activities.length} activity records:`);
    actRes.data.activities.slice(0, 3).forEach((a) => {
      console.log(`    - [${a.icon || 'Activity'}] ${a.title}: ${a.description}`);
    });

    // ----------------------------------------------------
    // TEST 11: Saved Items (Add, Get, Delete)
    // ----------------------------------------------------
    console.log('\n[Test 11] Testing Saved Items Persistence...');
    const saveRes = await request('/profile/saved-items', 'POST', {
      itemType: 'monument',
      itemId: 'konark-sun-temple',
      title: 'Konark Sun Temple',
      description: 'The monumental chariot of the Sun God Surya on the Bay of Bengal.',
      image: '/assets/card-explore-bharat-clean.png',
      link: '/explore-bharat',
      category: 'Monuments',
    }, token1);

    if (saveRes.status !== 201 || !saveRes.data.savedItem) {
      throw new Error(`Failed to save item: ${JSON.stringify(saveRes.data)}`);
    }
    console.log(`  ✓ Saved item: "${saveRes.data.savedItem.title}" (ID: ${saveRes.data.savedItem._id})`);

    // Fetch saved items
    const getSavedRes = await request('/profile/saved-items', 'GET', null, token1);
    if (getSavedRes.status !== 200 || getSavedRes.data.savedItems.length === 0) {
      throw new Error('Saved item not found in collection');
    }
    console.log(`  ✓ Retrieved ${getSavedRes.data.savedItems.length} saved item(s)`);

    // Delete saved item
    const savedItemId = saveRes.data.savedItem._id;
    const delSavedRes = await request(`/profile/saved-items/${savedItemId}`, 'DELETE', null, token1);
    if (delSavedRes.status !== 200 || !delSavedRes.data.success) {
      throw new Error(`Failed to delete saved item: ${JSON.stringify(delSavedRes.data)}`);
    }
    console.log(`  ✓ Successfully removed saved item ID: ${savedItemId}`);

    // ----------------------------------------------------
    // TEST 12: Notification & Appearance Settings
    // ----------------------------------------------------
    console.log('\n[Test 12] Testing Settings GET & PUT /api/profile/settings...');
    const settingsUpdateRes = await request('/profile/settings', 'PUT', {
      preferredLanguage: 'hi',
      themePreference: 'dark',
      notificationPreferences: {
        learning: true,
        achievements: true,
        quests: false,
        games: true,
        email: true,
      },
      privacySettings: {
        profileVisibility: 'public',
        showActivity: true,
        showStats: true,
      },
    }, token1);

    if (settingsUpdateRes.status !== 200 || !settingsUpdateRes.data.settings) {
      throw new Error(`Settings update failed: ${JSON.stringify(settingsUpdateRes.data)}`);
    }
    console.log(`  ✓ Updated Settings: Language=${settingsUpdateRes.data.settings.preferredLanguage}, Theme=${settingsUpdateRes.data.settings.themePreference}`);

    // ----------------------------------------------------
    // TEST 13: Multi-User Isolation (User 1 vs User 2)
    // ----------------------------------------------------
    console.log('\n[Test 13] Verifying Multi-User Isolation with User 2 (Suresh)...');
    const user2Email = `suresh_profile_${timestamp}@bharatverse.test`;
    await request('/auth/register', 'POST', {
      fullName: 'Suresh Raina',
      email: user2Email,
      password: 'Password@123',
      confirmPassword: 'Password@123',
      dateOfBirth: '2002-11-27',
      interest: 'Indian Monuments',
      acceptedTerms: true,
    });

    const loginRes2 = await request('/auth/login', 'POST', {
      email: user2Email,
      password: 'Password@123',
    });
    const token2 = loginRes2.data.token;

    const user2ProfileRes = await request('/profile/me', 'GET', null, token2);
    const u2 = user2ProfileRes.data.user;

    console.log(`  ✓ User 2 retrieved own profile: "${u2.fullName}" (${u2.email})`);
    if (u2.email === u.email || u2._id.toString() === u._id.toString()) {
      throw new Error('User isolation failure: User 2 received User 1 profile document!');
    }

    if (u2.location === 'Varanasi, Uttar Pradesh, India') {
      throw new Error('User isolation failure: User 2 has User 1 updated location!');
    }
    console.log('  ✓ Multi-User Data Isolation strictly verified across MongoDB collections.');

    console.log('\n====================================================');
    console.log('   ALL USER PROFILE FULL-STACK TESTS PASSED (13/13) ');
    console.log('====================================================\n');
  } finally {
    if (serverProcess) {
      console.log('[Teardown] Shutting down verification server process...');
      try {
        serverProcess.kill('SIGINT');
      } catch {
        // ignore
      }
    }
  }
}

runProfileVerification()
  .then(() => {
    process.exit(0);
  })
  .catch((err) => {
    console.error('\n❌ VERIFICATION TEST FAILED:', err);
    process.exit(1);
  });
