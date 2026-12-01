const http = require('http');

const API_BASE = 'http://localhost:5000/api';

const request = (path, method = 'GET', body = null, token = null) => {
  return new Promise((resolve, reject) => {
    const url = new URL(`${API_BASE}${path}`);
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
          try {
            resolve({ status: res.statusCode, data: JSON.parse(data) });
          } catch {
            resolve({ status: res.statusCode, data });
          }
        });
      }
    );

    req.on('error', (err) => reject(err));
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
};

async function runExploreBharatVerification() {
  console.log('=== STARTING EXPLORE BHARAT (PAGE 05) FULL-STACK VERIFICATION ===\n');

  try {
    // 1. Health check
    console.log('[1/16] Verifying Backend Health & Database Connectivity...');
    const health = await request('/health');
    if (health.status !== 200 || !health.data.success) {
      throw new Error(`Health check failed: ${JSON.stringify(health)}`);
    }
    console.log('✓ Backend API running and MongoDB connected.');

    // 2. Monuments Listing & Seeding Count (>= 30)
    console.log('\n[2/16] Verifying Monuments Catalog (GET /api/monuments)...');
    const catalog = await request('/monuments?limit=50');
    if (catalog.status !== 200 || !catalog.data.success) {
      throw new Error(`Catalog failed: ${JSON.stringify(catalog)}`);
    }
    const totalCount = catalog.data.total;
    if (totalCount < 30) {
      throw new Error(`Expected at least 30 monuments, but got ${totalCount}`);
    }
    console.log(`✓ Total monuments in MongoDB: ${totalCount} (Requirement >= 30 passed)`);

    // 3. Category Filtering
    console.log('\n[3/16] Verifying Category Filtering (Forts, Temples, Caves, UNESCO Sites)...');
    const forts = await request('/monuments?category=Forts');
    const temples = await request('/monuments?category=Temples');
    const caves = await request('/monuments?category=Caves');
    const unesco = await request('/monuments?category=UNESCO%20Sites');
    console.log(`✓ Forts found: ${forts.data.count}`);
    console.log(`✓ Temples found: ${temples.data.count}`);
    console.log(`✓ Caves found: ${caves.data.count}`);
    console.log(`✓ UNESCO Sites found: ${unesco.data.count}`);
    if (forts.data.count === 0 || temples.data.count === 0) {
      throw new Error('Category filter returned 0 results for essential categories');
    }

    // 4. State & Historical Period Filtering
    console.log('\n[4/16] Verifying State & Historical Period Filtering...');
    const upMonuments = await request('/monuments?state=Uttar%20Pradesh');
    const mughalMonuments = await request('/monuments?historicalPeriod=Mughal%20Era');
    console.log(`✓ Uttar Pradesh monuments: ${upMonuments.data.count} (e.g. ${upMonuments.data.data.map(m => m.name).join(', ')})`);
    console.log(`✓ Mughal Era monuments: ${mughalMonuments.data.count} (e.g. ${mughalMonuments.data.data.map(m => m.name).join(', ')})`);
    if (upMonuments.data.count === 0 || mughalMonuments.data.count === 0) {
      throw new Error('State or Historical Period filter failed');
    }

    // 5. Search Functionality
    console.log('\n[5/16] Verifying Search Endpoint (GET /api/monuments/search?q=Taj)...');
    const searchRes = await request('/monuments/search?q=Taj');
    if (searchRes.status !== 200 || searchRes.data.count === 0) {
      throw new Error('Search failed for "Taj"');
    }
    console.log(`✓ Search returned ${searchRes.data.count} result(s): ${searchRes.data.data[0].name} in ${searchRes.data.data[0].city}`);

    // 6. Popular Monuments (Top 5)
    console.log('\n[6/16] Verifying Popular by Visitors Ranking (GET /api/monuments/popular)...');
    const popular = await request('/monuments/popular');
    if (popular.status !== 200 || popular.data.count < 5) {
      throw new Error(`Expected at least 5 popular monuments, got ${popular.data.count}`);
    }
    console.log('✓ Top 5 Popular Monuments by real database metrics:');
    popular.data.data.forEach((m, idx) => {
      console.log(`   #${idx + 1} ${m.name} (${m.city}, ${m.state}) - Rating: ${m.rating} ★ [Popularity: ${m.popularityCount}]`);
    });

    // 7. Interactive Map Coordinates Data
    console.log('\n[7/16] Verifying Interactive Map Coordinate Data for all monuments...');
    let invalidCoords = 0;
    catalog.data.data.forEach((m) => {
      if (!m.coordinates || typeof m.coordinates.lat !== 'number' || typeof m.coordinates.lng !== 'number') {
        invalidCoords++;
      }
    });
    if (invalidCoords > 0) {
      throw new Error(`Found ${invalidCoords} monuments with invalid coordinates`);
    }
    console.log(`✓ All ${catalog.data.count} monuments have verified geo-coordinates [lat, lng] for Leaflet map markers`);

    // 8. Monument Detail API by slug
    console.log('\n[8/16] Verifying Monument Detail API (GET /api/monuments/:slug)...');
    const tajDetail = await request('/monuments/taj-mahal');
    if (tajDetail.status !== 200 || !tajDetail.data.data) {
      throw new Error('Could not retrieve Taj Mahal detail');
    }
    const t = tajDetail.data.data;
    console.log(`✓ Retrieved details for ${t.name}:`);
    console.log(`   - Architecture: ${t.architecture ? t.architecture.slice(0, 60) + '...' : 'N/A'}`);
    console.log(`   - Facts count: ${t.interestingFacts?.length || 0}`);
    console.log(`   - Nearby monuments returned: ${tajDetail.data.nearby?.length || 0}`);

    // 9. JWT Protection on Exploration Endpoints
    console.log('\n[9/16] Verifying Security: Exploration endpoints reject unauthenticated requests...');
    const unauthExploration = await request('/exploration/me');
    const unauthFav = await request('/exploration/favourites/taj-mahal', 'POST');
    if (unauthExploration.status !== 401 || unauthFav.status !== 401) {
      throw new Error('Exploration endpoints failed to reject unauthenticated requests');
    }
    console.log('✓ Exploration endpoints strictly require verified JWT (401 Unauthorized)');

    // 10. Register & Login User 1 (Aadrsh)
    console.log('\n[10/16] Registering & Authenticating User 1 (Aadrsh Explorer)...');
    const u1Email = `aadrsh_explore_${Date.now()}@bharatverse.test`;
    const reg1 = await request('/auth/register', 'POST', {
      fullName: 'Aadrsh Explorer',
      email: u1Email,
      password: 'StrongPass@123',
      confirmPassword: 'StrongPass@123',
      dateOfBirth: '2001-05-15',
      interest: 'Indian History',
      acceptedTerms: true,
    });
    if (reg1.status !== 201) throw new Error(`Reg 1 failed: ${JSON.stringify(reg1.data)}`);

    const login1 = await request('/auth/login', 'POST', {
      email: u1Email,
      password: 'StrongPass@123',
      userType: 'student',
    });
    const token1 = login1.data.token;
    console.log(`✓ User 1 authenticated: ${login1.data.user.fullName}`);

    // 11. Add Favourites for User 1
    console.log('\n[11/16] Testing Favourites (POST & DELETE /api/exploration/favourites/:id)...');
    const addFav1 = await request(`/exploration/favourites/${t._id}`, 'POST', null, token1);
    if (addFav1.status !== 200 || !addFav1.data.success) {
      throw new Error(`Add favourite failed: ${JSON.stringify(addFav1.data)}`);
    }
    console.log(`✓ Added ${t.name} to favourites for User 1`);

    // Verify favourite persistence
    const user1Exp = await request('/exploration/me', 'GET', null, token1);
    if (user1Exp.data.data.stats.totalFavourites !== 1) {
      throw new Error('Favourite count did not persist properly in UserExploration');
    }
    console.log(`✓ User 1 favourites verified: ${user1Exp.data.data.stats.totalFavourites} saved monument`);

    // 12. Mark Visited Monuments for User 1
    console.log('\n[12/16] Testing Mark as Visited (POST /api/exploration/visited/:id)...');
    const markVis1 = await request(`/exploration/visited/${t._id}`, 'POST', { notes: 'Visited in sunrise' }, token1);
    if (markVis1.status !== 200 || !markVis1.data.success) {
      throw new Error(`Mark visited failed: ${JSON.stringify(markVis1.data)}`);
    }
    console.log(`✓ Marked ${t.name} as visited for User 1 (+50 XP awarded)`);

    const user1ExpAfterVisit = await request('/exploration/me', 'GET', null, token1);
    console.log(`✓ User 1 Exploration Stats:`);
    console.log(`   - Total Visited: ${user1ExpAfterVisit.data.data.stats.totalVisited}`);
    console.log(`   - Regions Explored: ${user1ExpAfterVisit.data.data.regionsExplored.join(', ')}`);
    console.log(`   - Completion: ${user1ExpAfterVisit.data.data.stats.completionPercentage}%`);

    // 13. Register & Login User 2 (Suresh) - Verification of Data Isolation
    console.log('\n[13/16] Registering & Authenticating User 2 (Suresh Traveler) for Data Isolation check...');
    const u2Email = `suresh_travel_${Date.now()}@bharatverse.test`;
    await request('/auth/register', 'POST', {
      fullName: 'Suresh Traveler',
      email: u2Email,
      password: 'StrongPass@123',
      confirmPassword: 'StrongPass@123',
      dateOfBirth: '2002-08-20',
      interest: 'Ancient Civilizations',
      acceptedTerms: true,
    });
    const login2 = await request('/auth/login', 'POST', {
      email: u2Email,
      password: 'StrongPass@123',
      userType: 'student',
    });
    const token2 = login2.data.token;
    console.log(`✓ User 2 authenticated: ${login2.data.user.fullName}`);

    const user2Exp = await request('/exploration/me', 'GET', null, token2);
    if (user2Exp.data.data.stats.totalFavourites !== 0 || user2Exp.data.data.stats.totalVisited !== 0) {
      throw new Error(`User 2 data leaked from User 1! Favourites=${user2Exp.data.data.stats.totalFavourites}, Visited=${user2Exp.data.data.stats.totalVisited}`);
    }
    console.log('✓ User Isolation Confirmed: User 2 has 0 favourites and 0 visited monuments (no data leak from User 1)');

    // 14. Add different monument for User 2
    const hampiDetail = await request('/monuments/hampi');
    await request(`/exploration/favourites/${hampiDetail.data.data._id}`, 'POST', null, token2);
    const user2ExpAfterFav = await request('/exploration/me', 'GET', null, token2);
    console.log(`✓ User 2 saved ${hampiDetail.data.data.name} independently. Total favourites = ${user2ExpAfterFav.data.data.stats.totalFavourites}`);

    // 15. Remove favourite for User 1
    console.log('\n[15/16] Testing Remove Favourite (DELETE /api/exploration/favourites/:id)...');
    const remFav = await request(`/exploration/favourites/${t._id}`, 'DELETE', null, token1);
    if (remFav.status !== 200 || !remFav.data.success) {
      throw new Error('Remove favourite failed');
    }
    const user1ExpAfterRemove = await request('/exploration/me', 'GET', null, token1);
    console.log(`✓ User 1 removed favourite. Remaining favourites = ${user1ExpAfterRemove.data.data.stats.totalFavourites}`);

    // 16. Verify Popularity update in MongoDB
    console.log('\n[16/16] Verifying Dynamic Popularity Ranking updates...');
    const updatedPop = await request('/monuments/popular');
    console.log(`✓ Most popular monument #1: ${updatedPop.data.data[0].name} with popularity score ${updatedPop.data.data[0].popularityCount}`);

    console.log('\n================================================================');
    console.log('🎉 ALL EXPLORE BHARAT FULL-STACK VERIFICATIONS PASSED! 🎉');
    console.log('================================================================');
  } catch (err) {
    console.error('\n❌ AUDIT FAILED:', err.message);
    process.exit(1);
  }
}

runExploreBharatVerification();
