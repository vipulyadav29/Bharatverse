const http = require('http');
const path = require('path');
const { spawn } = require('child_process');

const projectRoot = path.resolve(__dirname, '..');
const API_BASE = 'http://localhost:5000/api';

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
            json = { raw: data, contentType: res.headers['content-type'], disposition: res.headers['content-disposition'] };
          }
          resolve({ status: res.statusCode, data: json, headers: res.headers });
        });
      }
    );

    req.on('error', (err) => reject(err));
    if (reqBody) req.write(reqBody);
    req.end();
  });
};

const waitForServer = async (retries = 20, delayMs = 1000) => {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await request('/health');
      if (res.status === 200 || res.status === 404) return true;
    } catch {
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  return false;
};

async function runSettingsVerification() {
  console.log('====================================================');
  console.log('      BHARATVERSE - SETTINGS FULL-STACK TESTS       ');
  console.log('====================================================\n');

  let serverProcess = null;
  const isHealthy = await waitForServer(3, 500);

  if (!isHealthy) {
    console.log('[Setup] Starting backend server on port 5000...');
    serverProcess = spawn('node', ['backend/server.js'], {
      cwd: projectRoot,
      stdio: 'pipe',
    });

    serverProcess.stdout.on('data', (d) => {
      const msg = d.toString();
      if (msg.includes('MongoDB Connected') || msg.includes('Server running')) {
        process.stdout.write(`[Server stdout] ${msg}`);
      }
    });

    serverProcess.stderr.on('data', (d) => {
      process.stderr.write(`[Server stderr] ${d.toString()}`);
    });

    const ready = await waitForServer(25, 1000);
    if (!ready) {
      console.error('[Error] Server failed to start on port 5000');
      if (serverProcess) serverProcess.kill();
      process.exit(1);
    }
    console.log('[Setup] Server successfully started and connected to MongoDB.\n');
  } else {
    console.log('[Setup] Backend server is already running on port 5000.\n');
  }

  let passed = 0;
  let total = 0;

  const assert = (condition, title, details = '') => {
    total++;
    if (condition) {
      passed++;
      console.log(`  ✓ [PASS] ${title}`);
    } else {
      console.error(`  ✗ [FAIL] ${title} - ${details}`);
    }
  };

  try {
    const timestamp = Date.now();
    const userAEmail = `settings_user_a_${timestamp}@example.com`;
    const userBEmail = `settings_user_b_${timestamp}@example.com`;
    const initialPassword = 'InitialSecurePassword123!';

    console.log('--- Step 1: Register Two Independent Test Users ---');
    const userAData = {
      fullName: 'Aryabhata Setting Explorer',
      username: `aryabhata_${timestamp}`,
      email: userAEmail,
      password: initialPassword,
      confirmPassword: initialPassword,
      dateOfBirth: '2000-01-01',
      interest: 'Indian History',
      acceptedTerms: true,
    };
    const regARes = await request('/auth/register', 'POST', userAData);
    assert(regARes.status === 201 || regARes.status === 200, 'User A registered successfully', JSON.stringify(regARes.data));
    
    // Login to get token
    const loginARes = await request('/auth/login', 'POST', { email: userAEmail, password: initialPassword });
    const tokenA = loginARes.data?.token || regARes.data?.token;

    const userBData = {
      fullName: 'Brahmagupta Parallel Explorer',
      username: `brahmagupta_${timestamp}`,
      email: userBEmail,
      password: initialPassword,
      confirmPassword: initialPassword,
      dateOfBirth: '2000-01-01',
      interest: 'Indian Culture',
      acceptedTerms: true,
    };
    const regBRes = await request('/auth/register', 'POST', userBData);
    assert(regBRes.status === 201 || regBRes.status === 200, 'User B registered successfully', JSON.stringify(regBRes.data));
    
    const loginBRes = await request('/auth/login', 'POST', { email: userBEmail, password: initialPassword });
    const tokenB = loginBRes.data?.token || regBRes.data?.token;

    console.log('\n--- Step 2: Fetch Initial Settings (GET /api/settings) ---');
    const settingsARes = await request('/settings', 'GET', null, tokenA);
    assert(settingsARes.status === 200, 'Settings retrieved with HTTP 200');
    assert(settingsARes.data?.success === true, 'Settings response reports success: true');
    assert(settingsARes.data?.settings?.profile?.email === userAEmail, 'Profile email matches authenticated User A');
    assert(Array.isArray(settingsARes.data?.settings?.security?.activeSessions), 'Active sessions list returned');
    assert(settingsARes.data?.settings?.preferences?.themePreference === 'dark', 'Default theme is dark');
    assert(settingsARes.data?.settings?.preferences?.preferredLanguage === 'en', 'Default language is English');

    console.log('\n--- Step 3: Update Profile Settings (PUT /api/settings/profile) ---');
    const updatedBio = 'Pioneering mathematical astronomy and zero concept in ancient India.';
    const updatedLocation = 'Kusumapura (Patna), India';
    const updatedInterest = 'Ancient Civilizations';
    const updatedFullName = 'Aryabhata The Great';

    const updateProfileRes = await request('/settings/profile', 'PUT', {
      fullName: updatedFullName,
      bio: updatedBio,
      location: updatedLocation,
      interest: updatedInterest,
    }, tokenA);

    assert(updateProfileRes.status === 200, 'Profile updated with HTTP 200');
    assert(updateProfileRes.data?.user?.fullName === updatedFullName, 'Returned user has updated fullName');
    assert(updateProfileRes.data?.user?.bio === updatedBio, 'Returned user has updated bio');
    assert(updateProfileRes.data?.user?.location === updatedLocation, 'Returned user has updated location');
    assert(updateProfileRes.data?.user?.interest === updatedInterest, 'Returned user has updated interest');

    // Validation check: short name should be rejected
    const badNameRes = await request('/settings/profile', 'PUT', { fullName: 'Ab' }, tokenA);
    assert(badNameRes.status === 400, 'Short full name (< 3 chars) is rejected with HTTP 400');

    console.log('\n--- Step 4: Update Appearance & Language (PUT /api/settings/preferences) ---');
    const updatePrefRes = await request('/settings/preferences', 'PUT', {
      themePreference: 'light',
      preferredLanguage: 'hi',
    }, tokenA);
    assert(updatePrefRes.status === 200, 'Preferences updated with HTTP 200');
    assert(updatePrefRes.data?.preferences?.themePreference === 'light', 'Theme preference updated to light');
    assert(updatePrefRes.data?.preferences?.preferredLanguage === 'hi', 'Language preference updated to Hindi (hi)');

    // Test system theme
    const systemPrefRes = await request('/settings/preferences', 'PUT', {
      themePreference: 'system',
    }, tokenA);
    assert(systemPrefRes.status === 200, 'System default theme preference saved');
    assert(systemPrefRes.data?.preferences?.themePreference === 'system', 'Theme preference updated to system');

    console.log('\n--- Step 5: Update Notification Preferences (PUT /api/settings/notifications) ---');
    const newNotifications = {
      learning: true,
      quizUpdates: false,
      quests: true,
      games: false,
      achievements: true,
      email: true,
      browserNotifications: true,
    };
    const updateNotifsRes = await request('/settings/notifications', 'PUT', newNotifications, tokenA);
    assert(updateNotifsRes.status === 200, 'Notifications updated with HTTP 200');
    assert(updateNotifsRes.data?.notificationPreferences?.quizUpdates === false, 'Quiz notifications toggled to false');
    assert(updateNotifsRes.data?.notificationPreferences?.email === true, 'Email notifications toggled to true');
    assert(updateNotifsRes.data?.notificationPreferences?.browserNotifications === true, 'Browser notifications toggled to true');

    console.log('\n--- Step 6: Update Privacy Settings (PUT /api/settings/privacy) ---');
    const updatePrivacyRes = await request('/settings/privacy', 'PUT', {
      profileVisibility: 'private',
      showActivity: false,
      showStats: false,
    }, tokenA);
    assert(updatePrivacyRes.status === 200, 'Privacy settings updated with HTTP 200');
    assert(updatePrivacyRes.data?.privacySettings?.profileVisibility === 'private', 'Profile visibility updated to private');
    assert(updatePrivacyRes.data?.privacySettings?.showActivity === false, 'Show activity updated to false');

    console.log('\n--- Step 7: Password Change Security (PUT /api/settings/password) ---');
    // 1. Wrong current password
    const wrongPassRes = await request('/settings/password', 'PUT', {
      currentPassword: 'IncorrectPassword999!',
      newPassword: 'BrandNewSecurePass456!',
    }, tokenA);
    assert(wrongPassRes.status === 400 || wrongPassRes.status === 401, 'Incorrect current password rejected with HTTP 400/401');

    // 2. Weak new password
    const weakPassRes = await request('/settings/password', 'PUT', {
      currentPassword: initialPassword,
      newPassword: 'short',
    }, tokenA);
    assert(weakPassRes.status === 400, 'Weak new password rejected with HTTP 400');

    // 3. Valid password change
    const newPassword = 'BrandNewSuperSecurePassword888!';
    const changePassRes = await request('/settings/password', 'PUT', {
      currentPassword: initialPassword,
      newPassword: newPassword,
      confirmPassword: newPassword,
    }, tokenA);
    assert(changePassRes.status === 200, 'Password successfully updated with HTTP 200');

    // 4. Verify login works with new password
    const loginRes = await request('/auth/login', 'POST', {
      email: userAEmail,
      password: newPassword,
    });
    assert(loginRes.status === 200, 'Login succeeds with new updated password');
    const freshTokenA = loginRes.data?.token;

    console.log('\n--- Step 8: Data Export Endpoints (GET /api/settings/export) ---');
    // Full JSON export
    const exportJsonRes = await request('/settings/export?type=full&format=json', 'GET', null, freshTokenA);
    assert(exportJsonRes.status === 200, 'Full JSON export returned HTTP 200');
    assert(exportJsonRes.data?.exportType === 'full', 'Export JSON contains exportType: full');
    assert(exportJsonRes.data?.user?.email === userAEmail, 'Export JSON contains verified user profile');

    // Full CSV export
    const exportCsvRes = await request('/settings/export?type=full&format=csv', 'GET', null, freshTokenA);
    assert(exportCsvRes.status === 200, 'Full CSV export returned HTTP 200');
    assert(exportCsvRes.headers['content-type']?.includes('text/csv'), 'Full CSV has text/csv Content-Type');

    // Learning CSV export
    const exportLearnRes = await request('/settings/export?type=learning&format=csv', 'GET', null, freshTokenA);
    assert(exportLearnRes.status === 200, 'Learning CSV export returned HTTP 200');

    // Games CSV export
    const exportGamesRes = await request('/settings/export?type=games&format=csv', 'GET', null, freshTokenA);
    assert(exportGamesRes.status === 200, 'Games CSV export returned HTTP 200');

    console.log('\n--- Step 9: Multi-User Isolation Verification ---');
    const settingsBRes = await request('/settings', 'GET', null, tokenB);
    assert(settingsBRes.status === 200, 'User B settings fetched successfully');
    assert(settingsBRes.data?.settings?.profile?.email === userBEmail, 'User B email matches User B');
    assert(settingsBRes.data?.settings?.profile?.fullName === 'Brahmagupta Parallel Explorer', 'User B fullName was NOT overwritten by User A');
    assert(settingsBRes.data?.settings?.preferences?.preferredLanguage === 'en', 'User B language remained default English (unaffected by User A)');
    assert(settingsBRes.data?.settings?.preferences?.themePreference === 'dark', 'User B theme remained default Dark (unaffected by User A)');

    console.log('\n--- Step 10: Logout All Sessions (POST /api/settings/logout-all) ---');
    const logoutAllRes = await request('/settings/logout-all', 'POST', null, freshTokenA);
    assert(logoutAllRes.status === 200, 'Logout all sessions returns HTTP 200');
    assert(logoutAllRes.data?.success === true, 'Logout all sessions reports success: true');

    console.log('\n--- Step 11: Account Deletion Safeguards (DELETE /api/settings/account) ---');
    // Missing exact 'DELETE' text
    const badDeleteTextRes = await request('/settings/account', 'DELETE', {
      password: newPassword,
      confirmationText: 'del',
    }, freshTokenA);
    assert(badDeleteTextRes.status === 400, 'Deletion rejected without exact "DELETE" confirmation text');

    // Wrong password
    const badDeletePassRes = await request('/settings/account', 'DELETE', {
      password: 'WrongPassword999!',
      confirmationText: 'DELETE',
    }, freshTokenA);
    assert(badDeletePassRes.status === 400 || badDeletePassRes.status === 401, 'Deletion rejected with incorrect password');

    // Proper deletion
    const validDeleteRes = await request('/settings/account', 'DELETE', {
      password: newPassword,
      confirmationText: 'DELETE',
    }, freshTokenA);
    assert(validDeleteRes.status === 200, 'Account permanently deleted with HTTP 200');

    // Verify user can no longer log in
    const postDeleteLogin = await request('/auth/login', 'POST', {
      email: userAEmail,
      password: newPassword,
    });
    assert(postDeleteLogin.status === 401 || postDeleteLogin.status === 404, 'Deleted user cannot authenticate anymore');

    console.log('\n====================================================');
    console.log(`  SUMMARY: ${passed} / ${total} TESTS PASSED`);
    console.log('====================================================\n');

  } catch (err) {
    console.error('[Test Execution Error]:', err);
  } finally {
    if (serverProcess) {
      serverProcess.kill();
    }
  }
}

runSettingsVerification();
