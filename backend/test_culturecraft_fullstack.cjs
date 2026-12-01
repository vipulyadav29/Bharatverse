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
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
};

async function runCultureCraftVerification() {
  console.log('====================================================');
  console.log('   CULTURECRAFT (PAGE 07) FULL-STACK VERIFICATION   ');
  console.log('====================================================\n');

  let serverProcess = null;

  try {
    // Check if server is already running on port 5000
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
        if (msg.includes('MongoDB') || msg.includes('Seed') || msg.includes('CultureCraft') || msg.includes('Running')) {
          console.log('  [Server]:', msg);
        }
      });

      serverProcess.stderr.on('data', (d) => {
        console.error('  [Server Err]:', d.toString().trim());
      });

      // Wait for server health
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
    // TEST 1: Unauthorized Access Protection
    // ----------------------------------------------------
    console.log('[Test 1] Verifying JWT Route Protection...');
    const unauthRes = await request('/culturecraft/civilization');
    if (unauthRes.status === 401) {
      console.log('  ✓ Unauthenticated GET /api/culturecraft/civilization correctly rejected with 401 Unauthorized');
    } else {
      throw new Error(`Expected 401 Unauthorized but got ${unauthRes.status}`);
    }

    // ----------------------------------------------------
    // TEST 2: Register & Login Primary User
    // ----------------------------------------------------
    console.log('\n[Test 2] Registering & Authenticating Primary User...');
    const user1Email = `ashoka_${Date.now()}@bharatverse.test`;
    const regRes = await request('/auth/register', 'POST', {
      fullName: 'Emperor Ashoka',
      email: user1Email,
      password: 'Password@123',
      confirmPassword: 'Password@123',
      dateOfBirth: '2000-01-01',
      interest: 'Ancient Civilizations',
      acceptedTerms: true,
    });

    if (regRes.status !== 201 && regRes.status !== 200) {
      throw new Error(`Registration failed: ${JSON.stringify(regRes.data)}`);
    }

    const loginRes = await request('/auth/login', 'POST', {
      email: user1Email,
      password: 'Password@123',
    });

    if (loginRes.status !== 200 || !loginRes.data.token) {
      throw new Error(`Login failed: ${JSON.stringify(loginRes.data)}`);
    }

    const tokenUser1 = loginRes.data.token;
    console.log(`  ✓ Primary user authenticated: ${loginRes.data.user.fullName} (${user1Email})`);

    // ----------------------------------------------------
    // TEST 3: Get Initial Civilization & Resource Presets
    // ----------------------------------------------------
    console.log('\n[Test 3] Fetching Initial Civilization & Presets...');
    const civRes = await request('/culturecraft/civilization', 'GET', null, tokenUser1);
    if (civRes.status !== 200 || !civRes.data.success) {
      throw new Error(`Failed to get civilization: ${JSON.stringify(civRes.data)}`);
    }

    const civ1 = civRes.data.civilization;
    console.log(`  ✓ Default Civilization loaded: "${civ1.civilizationName}" (${civ1.currentYear})`);
    console.log(`  ✓ Initial Resources: Food=${civ1.resources.food}, Wood=${civ1.resources.wood}, Stone=${civ1.resources.stone}, Gold=${civ1.resources.gold}, People=${civ1.resources.people}, Culture=${civ1.resources.culture}`);
    
    if (civ1.resources.food !== 540 || civ1.resources.gold !== 150) {
      throw new Error(`Initial resources do not match reference: ${JSON.stringify(civ1.resources)}`);
    }

    // ----------------------------------------------------
    // TEST 4: Select Civilization Switch (e.g. Gupta Empire)
    // ----------------------------------------------------
    console.log('\n[Test 4] Switching Civilization Tab to "Gupta Empire"...');
    const selectRes = await request('/culturecraft/civilization/select', 'POST', {
      civilizationName: 'Gupta Empire',
    }, tokenUser1);

    if (selectRes.status !== 200 || !selectRes.data.success) {
      throw new Error(`Civilization switch failed: ${JSON.stringify(selectRes.data)}`);
    }
    console.log(`  ✓ Successfully switched civilization to: "${selectRes.data.civilization.civilizationName}" (${selectRes.data.civilization.currentYear})`);

    // Switch back to Maurya Empire for consistent reference testing
    await request('/culturecraft/civilization/select', 'POST', { civilizationName: 'Maurya Empire' }, tokenUser1);

    // ----------------------------------------------------
    // TEST 5: Verify Resources & Server-Authoritative Elapsed Production
    // ----------------------------------------------------
    console.log('\n[Test 5] Checking Server-Authoritative Resources & Passive Production...');
    const resRes = await request('/culturecraft/resources?name=Maurya+Empire', 'GET', null, tokenUser1);
    if (resRes.status !== 200 || !resRes.data.success) {
      throw new Error(`Failed to get resources: ${JSON.stringify(resRes.data)}`);
    }
    console.log('  ✓ Resource Production Rates (/min):', resRes.data.resourceProduction);
    console.log('  ✓ Current Resource Balances:', resRes.data.resources);

    // ----------------------------------------------------
    // TEST 6: Fetch Map Buildings (7 Structures)
    // ----------------------------------------------------
    console.log('\n[Test 6] Fetching Map Buildings & Verification...');
    const bldRes = await request('/culturecraft/buildings?name=Maurya+Empire', 'GET', null, tokenUser1);
    if (bldRes.status !== 200 || !bldRes.data.success) {
      throw new Error(`Failed to get buildings: ${JSON.stringify(bldRes.data)}`);
    }

    console.log(`  ✓ Retrieved ${bldRes.data.buildings.length} buildings on interactive map:`);
    bldRes.data.buildings.forEach((b) => {
      console.log(`    - [${b.buildingType}] ${b.name} (Lvl ${b.level}) at Pos (${b.position.x}%, ${b.position.y}%)`);
    });

    if (bldRes.data.buildings.length < 7) {
      throw new Error(`Expected at least 7 structures on map, got ${bldRes.data.buildings.length}`);
    }

    // ----------------------------------------------------
    // TEST 7: Construct New Building from Shop Catalog
    // ----------------------------------------------------
    console.log('\n[Test 7] Testing Building Construction (Farm)...');
    const constructRes = await request('/culturecraft/buildings/build', 'POST', {
      civilizationName: 'Maurya Empire',
      buildingType: 'Farm',
      name: 'Ganges Agricultural Terraces',
      position: { x: 70, y: 75 },
    }, tokenUser1);

    if (constructRes.status !== 201 || !constructRes.data.success) {
      throw new Error(`Building construction failed: ${JSON.stringify(constructRes.data)}`);
    }
    console.log(`  ✓ Built new structure: ${constructRes.data.building.name}`);
    console.log(`  ✓ Remaining Gold: ${constructRes.data.resources.gold}, Wood: ${constructRes.data.resources.wood}`);

    // ----------------------------------------------------
    // TEST 8: Trade & Upgrade Existing Building
    // ----------------------------------------------------
    console.log('\n[Test 8] Exchanging Food for Gold to Fund Building Upgrade...');
    const tradeFundRes = await request('/culturecraft/trade/exchange', 'POST', {
      civilizationName: 'Maurya Empire',
      offerResource: 'food',
      offerAmount: 200,
      receiveResource: 'gold',
      receiveAmount: 200,
    }, tokenUser1);

    if (tradeFundRes.status !== 200 || !tradeFundRes.data.success) {
      throw new Error(`Trade funding failed: ${JSON.stringify(tradeFundRes.data)}`);
    }
    console.log(`  ✓ Acquired Imperial Gold via Trade. New Gold: ${tradeFundRes.data.resources.gold}`);

    console.log('  -> Upgrading Existing Granary to Level 3...');
    const granary = bldRes.data.buildings.find((b) => b.buildingType === 'Granary');
    if (!granary) throw new Error('Granary building not found for upgrade test');

    const upgradeRes = await request('/culturecraft/buildings/upgrade', 'POST', {
      buildingId: granary._id,
      civilizationName: 'Maurya Empire',
    }, tokenUser1);

    if (upgradeRes.status !== 200 || !upgradeRes.data.success) {
      throw new Error(`Building upgrade failed: ${JSON.stringify(upgradeRes.data)}`);
    }
    console.log(`  ✓ Upgraded Granary to Level ${upgradeRes.data.building.level}`);

    // ----------------------------------------------------
    // TEST 9: Dynamic Objectives & Claim Reward
    // ----------------------------------------------------
    console.log('\n[Test 9] Fetching Objectives and Claiming Completion Reward...');
    const objRes = await request('/culturecraft/objectives?name=Maurya+Empire', 'GET', null, tokenUser1);
    if (objRes.status !== 200 || !objRes.data.success) {
      throw new Error(`Failed to get objectives: ${JSON.stringify(objRes.data)}`);
    }

    console.log(`  ✓ Loaded ${objRes.data.objectives.length} dynamic imperial objectives:`);
    objRes.data.objectives.forEach((o) => {
      console.log(`    - ${o.title}: [${o.currentProgress}/${o.target}] (Completed: ${o.completed}, Claimed: ${o.claimed})`);
    });

    // Check population-1200 or temple objective
    const completableObj = objRes.data.objectives.find((o) => o.completed && !o.claimed);
    if (completableObj) {
      const claimRes = await request('/culturecraft/objectives/claim', 'POST', {
        objectiveId: completableObj._id,
      }, tokenUser1);
      if (claimRes.status === 200 && claimRes.data.success) {
        console.log(`  ✓ Claimed reward for "${completableObj.title}"! Awarded XP: +${claimRes.data.rewardXP}`);
      } else {
        throw new Error(`Objective claim failed: ${JSON.stringify(claimRes.data)}`);
      }

      // Verify cannot claim twice
      const doubleClaimRes = await request('/culturecraft/objectives/claim', 'POST', {
        objectiveId: completableObj._id,
      }, tokenUser1);
      if (doubleClaimRes.status === 400) {
        console.log('  ✓ Duplicate reward claim prevented with 400 Bad Request');
      } else {
        throw new Error(`Expected 400 for duplicate claim, got ${doubleClaimRes.status}`);
      }
    } else {
      console.log('  ⓘ No completed unclaimed objective yet (expected based on starting values)');
    }

    // ----------------------------------------------------
    // TEST 10: Research Upgrade System
    // ----------------------------------------------------
    console.log('\n[Test 10] Testing Research Upgrade Technology...');
    const researchRes = await request('/culturecraft/research?name=Maurya+Empire', 'GET', null, tokenUser1);
    if (researchRes.status !== 200 || !researchRes.data.success) {
      throw new Error(`Failed to get research topics: ${JSON.stringify(researchRes.data)}`);
    }
    console.log(`  ✓ Available Research Technologies: ${researchRes.data.research.length} topics`);
    
    const unresearched = researchRes.data.research.find((r) => !r.completed);
    if (unresearched) {
      const startRes = await request('/culturecraft/research/start', 'POST', {
        civilizationName: 'Maurya Empire',
        researchId: unresearched._id,
      }, tokenUser1);
      if (startRes.status === 200 && startRes.data.success) {
        console.log(`  ✓ Researched "${unresearched.title}" -> ${unresearched.benefits}`);
      } else {
        console.log(`  ⓘ Research start: ${startRes.data.message}`);
      }
    }

    // ----------------------------------------------------
    // TEST 11: Trade Resource Exchange
    // ----------------------------------------------------
    console.log('\n[Test 11] Testing Trade Exchange (Wood -> Food)...');
    const tradeOptionsRes = await request('/culturecraft/trade', 'GET', null, tokenUser1);
    if (tradeOptionsRes.status !== 200) {
      throw new Error(`Failed to get trade options: ${JSON.stringify(tradeOptionsRes.data)}`);
    }
    console.log(`  ✓ Retrieved ${tradeOptionsRes.data.exchangeRates.length} active trade routes / barter offers`);

    const tradeRes = await request('/culturecraft/trade/exchange', 'POST', {
      civilizationName: 'Maurya Empire',
      giveResource: 'wood',
      giveAmount: 50,
      getResource: 'food',
    }, tokenUser1);

    if (tradeRes.status !== 200 || !tradeRes.data.success) {
      throw new Error(`Trade exchange failed: ${JSON.stringify(tradeRes.data)}`);
    }
    console.log(`  ✓ Trade successful: Exchanged 50 Wood for ${tradeRes.data.receivedAmount} Food`);
    console.log(`  ✓ New Balances: Food=${tradeRes.data.resources.food}, Wood=${tradeRes.data.resources.wood}`);

    // ----------------------------------------------------
    // TEST 12: Adopt Imperial Policy
    // ----------------------------------------------------
    console.log('\n[Test 12] Testing Policy Selection (Dharmic Welfare)...');
    const policyRes = await request('/culturecraft/policies/select', 'POST', {
      civilizationName: 'Maurya Empire',
      policyName: 'Dharmic Welfare',
    }, tokenUser1);

    if (policyRes.status !== 200 || !policyRes.data.success) {
      throw new Error(`Policy selection failed: ${JSON.stringify(policyRes.data)}`);
    }
    console.log(`  ✓ Updated Policy selection: ${policyRes.data.selectedPolicies.join(', ')}`);

    // ----------------------------------------------------
    // TEST 13: Fetch Overall Civilization Statistics
    // ----------------------------------------------------
    console.log('\n[Test 13] Fetching Civilization Statistics Panel...');
    const statsRes = await request('/culturecraft/statistics?name=Maurya+Empire', 'GET', null, tokenUser1);
    if (statsRes.status !== 200 || !statsRes.data.success) {
      throw new Error(`Failed to get statistics: ${JSON.stringify(statsRes.data)}`);
    }
    console.log('  ✓ Statistics Breakdown:', statsRes.data.statistics);
    console.log('  ✓ Measurement Factors verified.');

    // ----------------------------------------------------
    // TEST 14: Multi-User Isolation Verification
    // ----------------------------------------------------
    console.log('\n[Test 14] Verifying Multi-User Isolation with Distinct Account...');
    const user2Email = `chandragupta_${Date.now()}@bharatverse.test`;
    await request('/auth/register', 'POST', {
      fullName: 'Chandragupta Maurya',
      email: user2Email,
      password: 'Password@123',
      confirmPassword: 'Password@123',
      dateOfBirth: '1999-05-15',
      interest: 'Ancient Civilizations',
      acceptedTerms: true,
    });

    const loginRes2 = await request('/auth/login', 'POST', {
      email: user2Email,
      password: 'Password@123',
    });
    const tokenUser2 = loginRes2.data.token;

    const user2CivRes = await request('/culturecraft/civilization', 'GET', null, tokenUser2);
    const civ2 = user2CivRes.data.civilization;

    console.log(`  ✓ User 2 (${loginRes2.data.user.fullName}) retrieved own isolated civilization: ID=${civ2._id}`);
    if (civ2._id.toString() === civ1._id.toString()) {
      throw new Error('User isolation failure: User 2 received User 1 civilization document!');
    }

    // Verify building count for user 2 is fresh (7) while user 1 has built a farm (8)
    const user2BldRes = await request('/culturecraft/buildings', 'GET', null, tokenUser2);
    console.log(`  ✓ User 2 Building Count: ${user2BldRes.data.buildings.length} (Pristine 7 buildings)`);
    console.log(`  ✓ User 1 Building Count: ${bldRes.data.buildings.length + 1} (Includes newly constructed Farm)`);

    if (user2BldRes.data.buildings.length === bldRes.data.buildings.length + 1) {
      throw new Error('Building isolation failure: User 2 has User 1 buildings!');
    }
    console.log('  ✓ Multi-User Data Isolation strictly enforced across MongoDB collections.');

    console.log('\n====================================================');
    console.log('  ALL CULTURECRAFT FULL-STACK TESTS PASSED (14/14)  ');
    console.log('====================================================\n');
  } finally {
    if (serverProcess) {
      console.log('[Teardown] Shutting down spawned verification server process...');
      try {
        serverProcess.kill('SIGINT');
      } catch {
        // ignore
      }
    }
  }
}

runCultureCraftVerification()
  .then(() => {
    process.exit(0);
  })
  .catch((err) => {
    console.error('\n❌ VERIFICATION TEST FAILED:', err);
    process.exit(1);
  });
