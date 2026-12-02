  <!-- APP SHELL -->
  <div id="app-shell" style="display: none; min-height: 100vh;">
    <!-- STICKY HEADER -->
    <header
      style="position: sticky; top: 0; z-index: 1000; height: 60px; border-bottom: 1px solid var(--glass-border); border-radius: 0; background: var(--glass); backdrop-filter: var(--blur); -webkit-backdrop-filter: var(--blur);">
      <div
        style="max-width: 1280px; margin: 0 auto; padding: 0 1.5rem; display: flex; align-items: center; gap: 1.5rem; height: 100%;">
        <!-- LEFT Logo -->
        <a onclick="navTo('dashboard')" class="fraunces"
          style="font-size: 18px; color: var(--text-1); cursor: pointer; display: flex; align-items: center; gap: 4px;">
          ImpactAtlas<span
            style="display:inline-block; width:6px; height:6px; background:var(--accent); border-radius:50%;"></span>
        </a>

        <!-- CENTER Nav Links -->
        <nav id="desktop-nav" style="display: flex; gap: 4px; flex: 1; overflow-x: auto; scrollbar-width: none;">
          <style>
            #desktop-nav::-webkit-scrollbar {
              display: none;
            }

            .nav-link {
              font-family: Outfit;
              font-size: 13px;
              color: var(--text-2);
              padding: 6px 12px;
              border-radius: 8px;
              cursor: pointer;
              transition: 0.2s;
              white-space: nowrap;
              border: 1px solid transparent;
            }

            .nav-link:hover {
              color: var(--text-1);
              background: var(--glass);
            }

            .nav-link.active {
              color: var(--text-1);
              background: var(--glass-active);
              border-color: var(--glass-border);
            }
          </style>
          <a class="nav-link active" data-page="dashboard" onclick="navTo('dashboard')">Dashboard</a>
          <a class="nav-link" data-page="upload" onclick="navTo('upload')">Upload</a>
          <a class="nav-link" data-page="heatmap" onclick="navTo('heatmap')">Heatmap</a>
          <a class="nav-link" data-page="alerts" onclick="navTo('alerts')">Alerts</a>
          <a class="nav-link" data-page="donor-portal" onclick="navTo('donor-portal')">Donations</a>
          <a class="nav-link" data-page="volunteer-matching" onclick="navTo('volunteer-matching')">Volunteer
            Matching</a>
          <a class="nav-link" data-page="blog" onclick="navTo('blog')">Blog</a>
          <a class="nav-link" data-page="leaderboard" onclick="navTo('leaderboard')">Leaderboard</a>
          <a class="nav-link" data-page="faq" onclick="navTo('faq')">FAQ</a>
        </nav>

        <!-- RIGHT Actions -->
        <div style="display: flex; align-items: center; gap: 10px; margin-left: auto;">
          <!-- Notification Bell -->
          <button onclick="navTo('alerts')"
            style="position: relative; width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: var(--glass); color: var(--text-2); border: 1px solid var(--glass-border);">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
            <span
              style="position: absolute; top: -2px; right: -2px; width: 8px; height: 8px; background: var(--critical); border: 2px solid var(--bg); border-radius: 50%;"></span>
          </button>
          <!-- User Info -->
          <span id="header-user-name" style="font-family: Outfit; font-size: 13px; color: var(--text-2);">User</span>
          <!-- Logout -->
          <button onclick="logoutApp()"
            style="padding: 6px 12px; border-radius: 999px; font-family: Outfit; font-size: 13px; font-weight: 600; color: var(--text-2); background: transparent; border: 1px solid var(--glass-border); transition: 0.2s;"
            onmouseover="this.style.borderColor='rgba(255,255,255,0.3)'; this.style.color='var(--text-1)';"
            onmouseout="this.style.borderColor='var(--glass-border)'; this.style.color='var(--text-2)';">Log
            out</button>
        </div>
      </div>
    </header>

    <!-- MAIN CONTENT AREA -->
    <main style="max-width: 1280px; margin: 0 auto; padding: 2rem 1.5rem;">
      <!-- DASHBOARD PAGE -->
      <div id="page-dashboard" class="page" style="display: block;">

        <!-- Welcome Band -->
        <div class="glass-card"
          style="padding: 28px 32px; margin-bottom: 28px; display: flex; justify-content: space-between; align-items: center; position: relative; overflow: hidden; background: var(--accent-dim); border-color: rgba(0,212,170,0.3); box-shadow: 0 0 32px rgba(0,212,170,0.08);">
          <div
            style="position: absolute; right: -80px; top: -80px; width: 280px; height: 280px; background: var(--accent-dim); border-radius: 50%; filter: blur(40px);">
          </div>
          <div style="position: relative; z-index: 1;">
            <h2 id="welcome-msg" class="fraunces italic"
              style="font-size: clamp(22px,3vw,30px); color: var(--text-1); font-weight: normal; margin: 0;">Welcome
            </h2>
            <div style="font-family: Outfit; font-size: 14px; color: var(--text-2); margin-top: 6px;">Here's the current
              state of India's community needs.</div>
          </div>
          <div style="position: relative; z-index: 1; display: flex; gap: 8px;">
            <span
              style="background: var(--glass); border: 1px solid var(--glass-border); padding: 6px 14px; border-radius: 999px; font-family: Outfit; font-size: 12px; color: var(--text-2);">🔴
              <span id="welcome-critical-count">0</span> Critical Alerts</span>
            <span
              style="background: var(--glass); border: 1px solid var(--glass-border); padding: 6px 14px; border-radius: 999px; font-family: Outfit; font-size: 12px; color: var(--text-2);">📍
              28 States Monitored</span>
          </div>
        </div>

        <!-- AI Banner -->
        <div
          style="background: var(--critical-dim); border: 1px solid rgba(255,77,77,0.3); border-left: 3px solid var(--critical); border-radius: var(--radius-lg); padding: 14px 20px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center; animation: criticalPulse 2.5s ease-in-out infinite;">
          <div style="font-family: Outfit; font-size: 14px; color: var(--text-1);">⚠️ Healthcare submissions in Bihar
            rose 38% this week — 2 matched volunteers unassigned.</div>
          <div style="display: flex; gap: 12px;">
            <a id="dashboard-view-issues-link" href="#" onclick="event.preventDefault(); openCriticalIssues();"
              style="font-family: Outfit; font-size: 13px; color: var(--accent);">View Issues &rarr;</a>
            <a id="dashboard-assign-link" href="#" onclick="event.preventDefault(); openAssignFlow();"
              style="font-family: Outfit; font-size: 13px; color: var(--accent);">Assign &rarr;</a>
          </div>
        </div>

        <!-- Stat Cards -->
        <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px; margin-bottom: 28px;">
          <div class="glass-card" style="padding: 20px 18px;">
            <div
              style="font-family: Outfit; font-size: 11px; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 8px;">
              People Affected</div>
            <div id="ctr1" class="fraunces" style="font-size: 32px; color: var(--text-1);">0</div>
            <div style="font-family: Outfit; font-size: 12px; margin-top: 6px; color: var(--critical);">↑ 3.2% this week
            </div>
          </div>
          <div class="glass-card" style="padding: 20px 18px;">
            <div
              style="font-family: Outfit; font-size: 11px; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 8px;">
              Active Crises</div>
            <div id="ctr2" class="fraunces" style="font-size: 32px; color: var(--text-1);">0</div>
            <div style="font-family: Outfit; font-size: 12px; margin-top: 6px; color: var(--critical);">↑ 2 new today
            </div>
          </div>
          <div class="glass-card" style="padding: 20px 18px;">
            <div
              style="font-family: Outfit; font-size: 11px; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 8px;">
              Volunteers</div>
            <div id="ctr3" class="fraunces" style="font-size: 32px; color: var(--text-1);">0</div>
            <div style="font-family: Outfit; font-size: 12px; margin-top: 6px; color: var(--accent);">↑ 18 this week
            </div>
          </div>
          <div class="glass-card" style="padding: 20px 18px;">
            <div
              style="font-family: Outfit; font-size: 11px; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 8px;">
              Funds Raised</div>
            <div id="ctr4" class="fraunces" style="font-size: 32px; color: var(--text-1);">0</div>
            <div style="font-family: Outfit; font-size: 12px; margin-top: 6px; color: var(--accent);">↑ ₹84L this month
            </div>
          </div>
          <div class="glass-card" style="padding: 20px 18px;">
            <div
              style="font-family: Outfit; font-size: 11px; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 8px;">
              States Active</div>
            <div id="ctr5" class="fraunces" style="font-size: 32px; color: var(--text-1);">0</div>
            <div style="font-family: Outfit; font-size: 12px; margin-top: 6px; color: var(--text-3);">→ Stable</div>
          </div>
        </div>

        <div id="dashboard-volunteer-workboard" style="display: none; margin-bottom: 28px;"></div>

        <!-- Emergency Spotlight -->
        <div class="glass-card"
          style="padding: 24px 28px; margin-bottom: 28px; background: var(--accent-dim); border-color: rgba(0,212,170,0.3); box-shadow: 0 0 32px rgba(0,212,170,0.08);">
          <div style="display: flex; justify-content: space-between; align-items: flex-start;">
            <div
              style="font-family: Outfit; font-size: 13px; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.1em;">
              🚨 Emergency Spotlight</div>
            <div
              style="background: var(--critical-dim); border: 1px solid rgba(255,77,77,0.3); color: var(--critical); font-family: Outfit; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; padding: 4px 10px; border-radius: 999px;">
              Most Critical Right Now</div>
          </div>
          <h3 class="fraunces italic" style="font-size: clamp(20px,3vw,26px); color: var(--text-1); margin-top: 12px;">
            Cyclone Relief — Kendrapara, Odisha</h3>
          <div
            style="display: flex; gap: 20px; flex-wrap: wrap; margin-top: 8px; font-family: Outfit; font-size: 13px; color: var(--text-2);">
            <span>📍 Kendrapara District, Odisha</span>
            <span>👥 14,200 people affected</span>
            <span>⏱ Reported 1 hour ago</span>
          </div>
          <div style="display: flex; gap: 10px; margin-top: 16px;">
            <button id="dashboard-donate-crisis-btn" class="btn btn-primary" onclick="donateToCrisis('Cyclone Relief — Kendrapara, Odisha')"
              style="border-radius: 999px; padding: 0.75rem 1.5rem; font-family: Outfit; font-size: 14px; font-weight: 600;">Donate
              to this Crisis</button>
            <button id="dashboard-volunteer-crisis-btn" class="btn btn-ghost" onclick="volunteerForCrisis('Cyclone Relief — Kendrapara, Odisha')"
              style="border: 1px solid var(--glass-border); color: var(--text-2); padding: 0.75rem 1.5rem; border-radius: 999px; font-family: Outfit; font-size: 14px; font-weight: 600;">Volunteer
              Here</button>
          </div>
        </div>

        <!-- Most Critical Needs Header -->
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
          <h3 class="fraunces italic" style="font-size: 20px; color: var(--text-1);">🚨 Most Critical Needs</h3>
          <a href="#" style="font-family: Outfit; font-size: 13px; color: var(--accent);"
            onclick="event.preventDefault(); navTo('needs')">View all needs &rarr;</a>
        </div>

        <!-- Top 3 Needs Container -->
        <div id="top-needs-grid"
          style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-bottom: 28px;">
          <!-- Filled by JS -->
        </div>

        <!-- Mini Charts Row -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 28px;">
          <div class="glass-card" style="padding: 20px;">
            <div style="font-family: Outfit; font-size: 13px; color: var(--text-2); margin-bottom: 14px;">Aid
              Distribution by Category</div>
            <div style="position: relative; height: 220px; width: 100%;">
              <canvas id="dash-donut"></canvas>
            </div>
          </div>
          <div class="glass-card" style="padding: 20px;">
            <div style="font-family: Outfit; font-size: 13px; color: var(--text-2); margin-bottom: 14px;">Monthly
              Contribution Trend (₹ Lakhs)</div>
            <div style="position: relative; height: 220px; width: 100%;">
              <canvas id="dash-line"></canvas>
            </div>
          </div>
        </div>

        <!-- Quick Actions Row -->
        <div style="display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 28px;">
          <div class="glass-card"
            style="flex: 1; min-width: 180px; padding: 18px; cursor: pointer; text-align: center; transition: 0.2s;"
            onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='none'"
            onclick="navTo('upload')">
            <div style="font-size: 24px;">📤</div>
            <div style="font-family: Outfit; font-size: 14px; font-weight: 600; color: var(--text-1); margin-top: 8px;">
              Upload Data</div>
            <div style="font-family: Outfit; font-size: 12px; color: var(--text-2); margin-top: 4px;">CSV or PDF reports
            </div>
          </div>
          <div id="dashboard-match-volunteers-card" class="glass-card"
            style="flex: 1; min-width: 180px; padding: 18px; cursor: pointer; text-align: center; transition: 0.2s;"
            onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='none'"
            onclick="navTo('volunteer-matching')">
            <div style="font-size: 24px;">🤝</div>
            <div style="font-family: Outfit; font-size: 14px; font-weight: 600; color: var(--text-1); margin-top: 8px;">
              Match Volunteers</div>
            <div style="font-family: Outfit; font-size: 12px; color: var(--text-2); margin-top: 4px;">Auto-assign tasks
            </div>
          </div>
          <div class="glass-card"
            style="flex: 1; min-width: 180px; padding: 18px; cursor: pointer; text-align: center; transition: 0.2s;"
            onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='none'"
            onclick="navTo('reports')">
            <div style="font-size: 24px;">📄</div>
            <div style="font-family: Outfit; font-size: 14px; font-weight: 600; color: var(--text-1); margin-top: 8px;">
              Generate Report</div>
            <div style="font-family: Outfit; font-size: 12px; color: var(--text-2); margin-top: 4px;">AI-written
              insights</div>
          </div>
        </div>

      </div>

      <!-- PLACEHOLDERS for other routes -->
      <!-- APP PAGE 2 — URGENT NEEDS -->
      <div id="page-needs" class="page" style="display: none;">
        <div style="margin-bottom: 24px;">
          <h2 class="fraunces italic" style="font-size: 26px; color: var(--text-1); margin: 0;">Urgent Needs</h2>
          <div style="font-family: Outfit; font-size: 14px; color: var(--text-2); margin-top: 4px;">All active community
            needs across India, ranked by severity.</div>
        </div>

        <div class="glass-card"
          style="padding: 16px 20px; margin-bottom: 20px; display: flex; gap: 14px; flex-wrap: wrap; align-items: center;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <label
              style="font-family: Outfit; font-size: 11px; color: var(--text-3); text-transform: uppercase;">State</label>
            <select id="filter-state" class="select" style="width: 140px;" onchange="renderNeeds()">
              <option>All States</option>
              <option>West Bengal</option>
              <option>Madhya Pradesh</option>
              <option>Odisha</option>
              <option>Bihar</option>
              <option>Assam</option>
              <option>Rajasthan</option>
              <option>Kerala</option>
              <option>Maharashtra</option>
              <option>Delhi</option>
              <option>Jharkhand</option>
              <option>Uttar Pradesh</option>
            </select>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <label
              style="font-family: Outfit; font-size: 11px; color: var(--text-3); text-transform: uppercase;">Category</label>
            <select id="filter-cat" class="select" style="width: 120px;" onchange="renderNeeds()">
              <option>All</option>
              <option>Food</option>
              <option>Medical</option>
              <option>Shelter</option>
              <option>Water</option>
              <option>Education</option>
            </select>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <label
              style="font-family: Outfit; font-size: 11px; color: var(--text-3); text-transform: uppercase;">Severity</label>
            <select id="filter-sev" class="select" style="width: 110px;" onchange="renderNeeds()">
              <option>All</option>
              <option>Critical</option>
              <option>High</option>
              <option>Moderate</option>
            </select>
          </div>
          <div id="needs-count" style="font-family: Outfit; font-size: 12px; color: var(--text-3); margin-left: auto;">
            Showing 12 of 12 needs
          </div>
        </div>

        <div id="needs-grid"
          style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 14px;">
          <!-- Filled by JS -->
        </div>
      </div>

      <!-- APP PAGE 3 — NATION STATUS -->
      <div id="page-nation-status" class="page" style="display: none;">
        <h2 class="fraunces italic" style="font-size: 26px; color: var(--text-1); margin: 0 0 24px 0;">Nation Status
        </h2>

        <div class="accent-glass" style="padding: 20px 24px; margin-bottom: 24px; border-radius: var(--radius-lg);">
          <div
            style="font-family: Outfit; font-size: 11px; color: var(--text-3); text-transform: uppercase; margin-bottom: 10px;">
            📡 Live National Overview</div>
          <p class="fraunces italic" style="font-size: 18px; color: var(--text-2); line-height: 1.7;">
            "As of March 2026, India is experiencing heightened humanitarian stress across 28 states. The most acute
            crises are concentrated in Odisha (cyclone aftermath), West Bengal (flood relief), and Madhya Pradesh
            (drought water access). Volunteer deployment has increased 18% this week — but a coverage gap remains in 6
            states."
          </p>
        </div>

        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 24px;">
          <style>
            @media (max-width: 768px) {
              #page-nation-status>div:nth-child(3) {
                grid-template-columns: repeat(2, 1fr) !important;
              }
            }
          </style>
          <div class="glass-card" style="text-align: center; padding: 20px;">
            <div class="fraunces" style="font-size: 36px; color: var(--accent);">43</div>
            <div style="font-family: Outfit; font-size: 12px; color: var(--text-2);">Active Crises</div>
          </div>
          <div class="glass-card" style="text-align: center; padding: 20px;">
            <div class="fraunces" style="font-size: 36px; color: var(--accent);">28</div>
            <div style="font-family: Outfit; font-size: 12px; color: var(--text-2);">States</div>
          </div>
          <div class="glass-card" style="text-align: center; padding: 20px;">
            <div class="fraunces" style="font-size: 36px; color: var(--accent);">182</div>
            <div style="font-family: Outfit; font-size: 12px; color: var(--text-2);">Volunteers</div>
          </div>
          <div class="glass-card" style="text-align: center; padding: 20px;">
            <div class="fraunces" style="font-size: 36px; color: var(--accent);">₹4.8Cr</div>
            <div style="font-family: Outfit; font-size: 12px; color: var(--text-2);">Raised</div>
          </div>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
          <h3 class="fraunces italic" style="font-size: 20px; color: var(--text-1);">State-wise Breakdown</h3>
          <input type="text" class="input-field" placeholder="Search state..." style="width: 220px; margin-top: 0;"
            oninput="filterStateGrid(this.value)">
        </div>

        <div id="state-grid" style="display: flex; flex-direction: column; gap: 8px;">
          <!-- Filled by JS -->
        </div>
      </div>
      <!-- APP PAGE 4 — CHARTS & ANALYTICS -->
      <div id="page-charts" class="page" style="display: none;">
        <h2 class="fraunces italic" style="font-size: 26px; color: var(--text-1); margin: 0 0 24px 0;">Charts &
          Analytics</h2>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 24px;">
          <div class="glass-card" style="padding: 20px;">
            <div style="font-family: Outfit; font-size: 13px; color: var(--text-2); margin-bottom: 14px;">Aid
              Distribution by Category</div>
            <div style="position: relative; height: 260px; width: 100%;"><canvas id="chart-cat"></canvas></div>
          </div>
          <div class="glass-card" style="padding: 20px;">
            <div style="font-family: Outfit; font-size: 13px; color: var(--text-2); margin-bottom: 14px;">Monthly Needs
              vs Resolutions</div>
            <div style="position: relative; height: 260px; width: 100%;"><canvas id="chart-needs-res"></canvas></div>
          </div>
          <div class="glass-card" style="grid-column: 1 / -1; padding: 20px;">
            <div style="font-family: Outfit; font-size: 13px; color: var(--text-2); margin-bottom: 14px;">Donation Flow
              Trend (₹ Lakhs)</div>
            <div style="position: relative; height: 260px; width: 100%;"><canvas id="chart-donations"></canvas></div>
          </div>
        </div>
      </div>

      <!-- APP PAGE 5 — HEATMAP -->
      <div id="page-heatmap" class="page" style="display: none;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
          <h2 class="fraunces italic" style="font-size: 26px; color: var(--text-1); margin: 0;">Geographic Heatmap</h2>
          <div style="display: flex; gap: 12px;">
            <select class="select" id="map-category-filter" style="width: 140px;" onchange="renderHeatmap()">
              <option value="all">All Categories</option>
              <option value="Critical">Critical Only</option>
              <option value="Medical">Medical</option>
              <option value="Food">Food</option>
            </select>
            <button class="btn btn-ghost" style="font-size: 13px;" onclick="renderHeatmap()">Refresh Map</button>
          </div>
        </div>
        <div class="glass-card" style="display: flex; gap: 24px; padding: 24px; min-height: 600px; flex-wrap: wrap;">
          <div id="india-map-container"
            style="flex: 2; border: 1px solid var(--glass-border); border-radius: var(--radius-lg); background: rgba(0,0,0,0.2); position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; min-width: 400px; min-height: 550px;">
            <svg id="india-map" style="width: 100%; height: 100%;"></svg>
            <div id="map-tooltip" class="glass-card"
              style="position: absolute; pointer-events: none; opacity: 0; padding: 10px 14px; font-size: 13px; z-index: 100; border-radius: 8px; background: rgba(5,8,16,0.9); border: 1px solid var(--accent);">
            </div>
          </div>
          <div style="flex: 1; display: flex; flex-direction: column; gap: 14px; min-width: 250px;">
            <div class="glass-card" style="padding: 20px;">
              <div
                style="font-family: Outfit; font-size: 12px; color: var(--text-3); text-transform: uppercase; margin-bottom: 16px;">
                Map Legend</div>
              <div style="display: flex; flex-direction: column; gap: 12px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <div style="width: 16px; height: 16px; background: var(--critical); border-radius: 4px;"></div> <span
                    style="font-size: 13px; color: var(--text-2);">Critical Need (>30 cases)</span>
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                  <div style="width: 16px; height: 16px; background: var(--high); border-radius: 4px;"></div> <span
                    style="font-size: 13px; color: var(--text-2);">High Need (15-30 cases)</span>
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                  <div style="width: 16px; height: 16px; background: var(--moderate); border-radius: 4px;"></div> <span
                    style="font-size: 13px; color: var(--text-2);">Moderate Need (<15 cases)</span>
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                  <div
                    style="width: 16px; height: 16px; background: rgba(255,255,255,0.05); border-radius: 4px; border: 1px solid var(--glass-border);">
                  </div> <span style="font-size: 13px; color: var(--text-2);">No Reported Needs</span>
                </div>
              </div>
            </div>

            <div id="hotspot-card" class="critical-glass"
              style="padding: 16px; border-radius: var(--radius-md); animation: criticalPulse 2.5s ease-in-out infinite; border: 1px solid rgba(255,77,77,0.3); border-left: 3px solid var(--critical); background: var(--critical-dim);">
              <div style="font-family: Outfit; font-size: 12px; color: var(--critical); text-transform: uppercase;">Most
                Active Hotspot</div>
              <div id="hotspot-state" class="fraunces" style="font-size: 24px; color: var(--text-1); margin-top: 4px;">
                West Bengal</div>
              <div id="hotspot-details"
                style="font-family: Outfit; font-size: 13px; color: var(--text-2); margin-top: 4px;">34 Critical Needs
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- APP PAGE 6 — UPLOAD -->
      <div id="page-upload" class="page" style="display: none;">
        <div style="max-width: 960px; margin: 0 auto;">
          <h2 class="fraunces italic" style="font-size: 26px; color: var(--text-1); margin: 0 0 8px 0;">Submit Ground
            Report</h2>
          <div style="font-family: Outfit; font-size: 14px; color: var(--text-2); margin-bottom: 24px;">Upload PDFs,
            images, or documents. Our AI extracts details using 100+ language OCR.</div>

          <div id="drop-zone" class="glass-card"
            style="padding: 40px 32px; text-align: center; border: 2px dashed rgba(255,255,255,0.1); cursor: pointer; transition: 0.2s; position: relative; overflow: hidden;"
            onclick="document.getElementById('file-input').click()">
            <input type="file" id="file-input" multiple style="display:none;" onchange="enqueueUploadFiles(this.files)">
            <input type="file" id="camera-fallback-input" accept="image/*" capture="environment" style="display:none;"
              onchange="enqueueUploadFiles(this.files)">
            <div id="upload-file-count"
              style="display:none; position:absolute; top:16px; right:16px; font-family:JetBrains Mono; font-size:11px; color:var(--accent); background:var(--accent-dim); border:1px solid rgba(0,212,170,0.3); padding:6px 10px; border-radius:999px;">
            </div>

            <div id="upload-state-idle">
              <div style="font-size: 40px; margin-bottom: 16px;">📄</div>
              <div style="font-family: Outfit; font-size: 18px; font-weight: 600; color: var(--text-1);">Drag & Drop
                Files Here</div>
              <div style="font-family: Outfit; font-size: 13px; color: var(--text-3); margin-top: 8px;">Support for PDF,
                JPG, PNG, CSV, and typed reports up to 50MB each</div>
              <button class="btn btn-primary" style="margin-top: 24px; padding: 10px 24px;">Browse Files</button>
            </div>

            <div id="upload-state-camera" style="display:none;">
              <div style="display:flex; flex-direction:column; gap:16px; align-items:center;">
                <video id="upload-camera-preview" autoplay playsinline
                  style="width:min(100%, 560px); border-radius:16px; border:1px solid var(--glass-border); background:#000;"></video>
                <canvas id="upload-camera-canvas" style="display:none;"></canvas>
                <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
                  <button class="btn btn-primary" type="button" onclick="event.stopPropagation(); captureCameraFrame()">Capture</button>
                  <button class="btn btn-ghost" type="button" onclick="event.stopPropagation(); cancelCameraCapture()">Cancel</button>
                </div>
              </div>
            </div>

            <div id="upload-state-processing" style="display:none;">
              <div class="spinner"
                style="width: 48px; height: 48px; border: 3px solid var(--glass-border); border-top-color: var(--accent); border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 20px;">
              </div>
              <div id="ocr-status" style="font-family: Outfit; font-size: 16px; color: var(--text-1);">Running OCR...
              </div>
              <div id="upload-progress-label"
                style="font-family: Outfit; font-size: 12px; color: var(--text-3); margin-top: 8px;">Preparing batch queue</div>
              <div style="margin-top:16px; max-width:420px; margin-left:auto; margin-right:auto;">
                <div style="height:6px; background:var(--glass); border-radius:999px; overflow:hidden;">
                  <div id="upload-progress-bar"
                    style="height:100%; width:0%; background:linear-gradient(90deg, rgba(0,212,170,0.55), var(--accent)); border-radius:999px; transition:width 0.25s ease;"></div>
                </div>
              </div>
            </div>

            <div id="upload-state-voice" style="display:none;">
              <div style="display:flex; flex-direction:column; gap:16px; align-items:center;">
                <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; justify-content:center;">
                  <label for="voice-language" style="font-family:Outfit; font-size:12px; color:var(--text-3);">Language</label>
                  <select id="voice-language" class="input-field" style="margin-top:0; width:180px;">
                    <option value="en-IN">English</option>
                    <option value="hi-IN">Hindi</option>
                    <option value="bn-IN">Bengali</option>
                    <option value="mr-IN">Marathi</option>
                    <option value="ta-IN">Tamil</option>
                    <option value="te-IN">Telugu</option>
                    <option value="kn-IN">Kannada</option>
                    <option value="ml-IN">Malayalam</option>
                    <option value="gu-IN">Gujarati</option>
                    <option value="pa-IN">Punjabi</option>
                    <option value="or-IN">Odia</option>
                    <option value="ur-IN">Urdu</option>
                  </select>
                </div>
                <div id="voice-wave"
                  style="display:flex; align-items:flex-end; justify-content:center; gap:6px; height:48px;">
                  <span class="voice-bar" style="width:8px; height:14px; background:var(--accent); border-radius:999px;"></span>
                  <span class="voice-bar" style="width:8px; height:24px; background:var(--accent); border-radius:999px;"></span>
                  <span class="voice-bar" style="width:8px; height:36px; background:var(--accent); border-radius:999px;"></span>
                  <span class="voice-bar" style="width:8px; height:20px; background:var(--accent); border-radius:999px;"></span>
                  <span class="voice-bar" style="width:8px; height:30px; background:var(--accent); border-radius:999px;"></span>
                </div>
                <style>
                  .voice-bar {
                    animation: voicePulse 0.9s ease-in-out infinite;
                  }

                  .voice-bar:nth-child(2) {
                    animation-delay: 0.08s;
                  }

                  .voice-bar:nth-child(3) {
                    animation-delay: 0.16s;
                  }

                  .voice-bar:nth-child(4) {
                    animation-delay: 0.24s;
                  }

                  .voice-bar:nth-child(5) {
                    animation-delay: 0.32s;
                  }

                  @keyframes voicePulse {
                    0%,
                    100% {
                      transform: scaleY(0.55);
                      opacity: 0.45;
                    }

                    50% {
                      transform: scaleY(1.1);
                      opacity: 1;
                    }
                  }
                </style>
                <textarea id="voice-transcript-preview" class="input-field"
                  style="width:100%; min-height:120px; color:var(--text-2); background:rgba(0,0,0,0.22);"
                  placeholder="Live transcript will appear here..."></textarea>
                <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
                  <button class="btn btn-primary" type="button" onclick="event.stopPropagation(); stopVoiceRecording()">Stop Recording</button>
                  <button class="btn btn-ghost" type="button" onclick="event.stopPropagation(); cancelVoiceRecording()">Cancel</button>
                </div>
              </div>
            </div>

            <div id="upload-state-typing" style="display:none;">
              <div style="display:flex; flex-direction:column; gap:16px; align-items:stretch; max-width:720px; margin:0 auto; text-align:left;">
                <div>
                  <div style="font-family:Outfit; font-size:16px; color:var(--text-1); font-weight:600;">Type a ground report</div>
                  <div style="font-family:Outfit; font-size:12px; color:var(--text-3); margin-top:6px;">Paste or type field notes in any supported language. We will extract resource, quantity, state, and urgency from the text.</div>
                </div>
                <textarea id="typed-report-input" class="input-field"
                  style="width:100%; min-height:220px; margin-top:0; background:rgba(0,0,0,0.22);"
                  placeholder="Example: 25 blankets urgently needed in Kendrapara, Odisha for cyclone-affected families..."></textarea>
                <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
                  <button class="btn btn-primary" type="button" onclick="event.stopPropagation(); submitTypedReport()">Use Typed Report</button>
                  <button class="btn btn-ghost" type="button" onclick="event.stopPropagation(); cancelTypedReport()">Cancel</button>
                </div>
              </div>
            </div>
          </div>

          <div id="upload-batch-panel" class="glass-card" style="display:none; margin-top:24px; padding:24px;">
            <div style="display:flex; justify-content:space-between; gap:16px; flex-wrap:wrap; align-items:flex-start; margin-bottom:16px;">
              <div>
                <div style="font-family:Outfit; font-size:14px; font-weight:600; color:var(--text-1);">Batch Queue</div>
                <div id="batch-progress-text" style="font-family:Outfit; font-size:12px; color:var(--text-3); margin-top:6px;">0 files queued</div>
              </div>
              <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <button class="btn btn-primary btn-sm" type="button" onclick="processAllUploads()">Process All</button>
                <button class="btn btn-ghost btn-sm" type="button" onclick="clearUploadQueue()">Clear Queue</button>
              </div>
            </div>
            <div style="height:6px; background:var(--glass); border-radius:999px; overflow:hidden; margin-bottom:16px;">
              <div id="batch-overall-progress"
                style="height:100%; width:0%; background:linear-gradient(90deg, rgba(0,212,170,0.55), var(--accent)); border-radius:999px; transition:width 0.25s ease;"></div>
            </div>
            <div id="batch-rows" style="display:flex; flex-direction:column; gap:10px;"></div>
          </div>

          <div id="upload-review-panel" class="glass-card" style="display:none; margin-top: 24px; padding: 24px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; gap:12px; flex-wrap:wrap;">
              <div style="font-family: Outfit; font-size: 14px; font-weight: 600; color: var(--text-1);">Extraction Review</div>
              <span class="badge-cat">AI Corrected</span>
            </div>

            <div id="upload-duplicate-warning" class="glass-card"
              style="display:none; padding:16px; margin-bottom:16px; background:var(--high-dim); border:1px solid rgba(255,176,32,0.3);">
            </div>

            <div id="upload-extraction-table" style="display:flex; flex-direction:column; gap:10px;"></div>

            <button class="btn btn-ghost btn-sm" type="button" onclick="toggleRawTranscript()" style="margin-top:18px;">Toggle Raw Transcript</button>
            <div id="upload-raw-transcript" class="glass-card" style="display:none; margin-top:12px; padding:16px;">
              <div id="upload-language-detected" style="font-family:Outfit; font-size:12px; color:var(--text-3); margin-bottom:8px;"></div>
              <textarea id="upload-translated-text" class="input-field"
                style="width:100%; min-height:140px; font-family:'JetBrains Mono'; font-size:13px; background:rgba(0,0,0,0.3);"></textarea>
            </div>

            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:16px;">
              <button id="upload-dup-different" class="btn btn-ghost btn-sm" type="button" style="display:none;"
                onclick="resolveDuplicateDecision('different')">Yes, it's different</button>
              <button id="upload-dup-merge" class="btn btn-ghost btn-sm" type="button" style="display:none;"
                onclick="resolveDuplicateDecision('merge')">Merge with existing</button>
              <button id="upload-dup-discard" class="btn btn-ghost btn-sm" type="button" style="display:none;"
                onclick="resolveDuplicateDecision('discard')">Discard</button>
              <button id="upload-confirm-btn" class="btn btn-primary" style="margin-left:auto;" onclick="submitOCRResult()">Confirm & Submit Report</button>
            </div>
          </div>

          <div id="upload-confirmed-panel" class="glass-card" style="display:none; margin-top:24px; padding:24px;">
            <div style="font-size:42px; margin-bottom:12px;">✅</div>
            <div style="font-family:Outfit; font-size:18px; color:var(--text-1); font-weight:600;">Report confirmed</div>
            <div id="upload-confirmed-summary" style="font-family:Outfit; font-size:14px; color:var(--text-2); margin-top:8px;"></div>
            <button class="btn btn-primary" style="margin-top:18px;" onclick="resetUploadExperience()">Add another</button>
          </div>

          <div style="display: flex; gap: 14px; margin-top: 14px; flex-wrap:wrap;">
            <button class="glass-card" type="button"
              style="flex: 1; min-width:220px; padding: 16px; display: flex; align-items: center; justify-content: center; gap: 8px; font-family: Outfit; font-size: 14px; color: var(--text-1); cursor: pointer; border: 1px solid var(--glass-border); background: var(--glass);"
              onmouseover="this.style.background='var(--glass-2)'" onmouseout="this.style.background='var(--glass)'"
              onclick="event.stopPropagation(); startCameraCapture()">
              📷 Capture Photo
            </button>
            <button class="glass-card" type="button"
              style="flex: 1; min-width:220px; padding: 16px; display: flex; align-items: center; justify-content: center; gap: 8px; font-family: Outfit; font-size: 14px; color: var(--text-1); cursor: pointer; border: 1px solid var(--glass-border); background: var(--glass);"
              onmouseover="this.style.background='var(--glass-2)'" onmouseout="this.style.background='var(--glass)'"
              onclick="event.stopPropagation(); startVoiceRecording()">
              🎙️ Voice Note
            </button>
            <button class="glass-card" type="button"
              style="flex: 1; min-width:220px; padding: 16px; display: flex; align-items: center; justify-content: center; gap: 8px; font-family: Outfit; font-size: 14px; color: var(--text-1); cursor: pointer; border: 1px solid var(--glass-border); background: var(--glass);"
              onmouseover="this.style.background='var(--glass-2)'" onmouseout="this.style.background='var(--glass)'"
              onclick="event.stopPropagation(); startTypedReport()">
              ⌨️ Type Report
            </button>
            <div class="glass-card"
              style="flex: 1; min-width:220px; padding: 16px; display:flex; align-items:center; gap:10px; border:1px solid var(--glass-border);">
              <span style="font-size:18px;">🗣️</span>
              <div>
                <div style="font-family:Outfit; font-size:13px; color:var(--text-1);">Language-aware transcription</div>
                <div style="font-family:Outfit; font-size:11px; color:var(--text-3);">Hindi, Bengali, Marathi, Tamil, Telugu, Kannada, Malayalam, Gujarati, Punjabi, Odia, Urdu, English</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- APP PAGE 7 — ALERTS -->
      <div id="page-alerts" class="page" style="display: none;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
          <h2 id="alerts-page-title" class="fraunces italic" style="font-size: 26px; color: var(--text-1); margin: 0;">System Alerts</h2>
          <button id="alerts-mark-all-btn" class="btn btn-ghost"
            style="border: 1px solid var(--glass-border); font-size: 13px; font-family: Outfit;"
            onclick="showToast('All alerts marked as read')">Mark all as read</button>
        </div>

        <div id="alerts-container" style="display: flex; flex-direction: column; gap: 10px; max-width: 800px;">
          <!-- JS fills this -->
        </div>
      </div>

      <!-- APP PAGE 8 — VOLUNTEER MATCHING -->
      <div id="page-volunteer-matching" class="page" style="display: none;">
        <h2 class="fraunces italic" style="font-size: 26px; color: var(--text-1); margin: 0 0 24px 0;">Volunteer
          Matching Matrix</h2>

        <div
          style="display: grid; grid-template-columns: 1fr; gap: 24px; @media(min-width: 900px) { grid-template-columns: 1fr 340px; }">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 14px;"
            id="matching-needs-container">
            <!-- JS fills this -->
          </div>

          <div id="matching-sidebar" style="display: none;">
            <div class="glass-card" style="padding: 20px; position: sticky; top: 80px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                <div style="font-family: Outfit; font-size: 14px; font-weight: 600; color: var(--text-1);">Suggested
                  Matches</div>
                <button style="color: var(--text-3); font-size: 16px; background: none; border: none; cursor: pointer;"
                  onclick="document.getElementById('matching-sidebar').style.display='none'">×</button>
              </div>
              <div id="suggested-matches-container" style="display: flex; flex-direction: column; gap: 12px;"></div>
            </div>
          </div>
        </div>

        <div style="margin-top: 28px; display: grid; gap: 20px;">
          <div id="matching-stats-grid"
            style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px;">
            <!-- JS fills this -->
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">
            <div class="glass-card" style="padding: 20px;">
              <div style="font-family: Outfit; font-size: 14px; font-weight: 600; color: var(--text-1); margin-bottom: 14px;">Available Volunteers</div>
              <div id="available-volunteers-container" style="display: grid; gap: 10px;">
                <!-- JS fills this -->
              </div>
            </div>
            <div class="glass-card" style="padding: 20px;">
              <div style="font-family: Outfit; font-size: 14px; font-weight: 600; color: var(--text-1); margin-bottom: 14px;">Volunteer Assignments</div>
              <div id="assigned-volunteers-container" style="display: grid; gap: 10px;">
                <!-- JS fills this -->
              </div>
            </div>
            <div class="glass-card" style="padding: 20px;">
              <div style="font-family: Outfit; font-size: 14px; font-weight: 600; color: var(--text-1); margin-bottom: 14px;">Volunteer Active Work</div>
              <div id="active-volunteers-container" style="display: grid; gap: 10px;">
                <!-- JS fills this -->
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="page-blog" class="page" style="display: none;">
        <h1 class="fraunces italic" style="font-size: 32px; color: var(--text-1); margin: 0 0 24px 0;">Blog & Awareness
        </h1>
        <div
          style="display: flex; gap: 12px; margin-bottom: 24px; border-bottom: 1px solid var(--glass-border); padding-bottom: 16px;">
          <button class="blog-tab" data-tab="Necessities" onclick="renderBlog('Necessities')"
            style="padding: 8px 16px; border: none; background: none; color: var(--text-2); font-family: Outfit; font-size: 14px; font-weight: 600; border-bottom: 2px solid transparent; cursor: pointer;">Necessities</button>
          <button class="blog-tab" data-tab="Health Alerts" onclick="renderBlog('Health Alerts')"
            style="padding: 8px 16px; border: none; background: none; color: var(--text-2); font-family: Outfit; font-size: 14px; font-weight: 600; border-bottom: 2px solid transparent; cursor: pointer;">Health
            Alerts</button>
          <button class="blog-tab" data-tab="Volunteer Stories" onclick="renderBlog('Volunteer Stories')"
            style="padding: 8px 16px; border: none; background: none; color: var(--text-2); font-family: Outfit; font-size: 14px; font-weight: 600; border-bottom: 2px solid transparent; cursor: pointer;">Volunteer
            Stories</button>
          <button class="blog-tab" data-tab="How to Help" onclick="renderBlog('How to Help')"
            style="padding: 8px 16px; border: none; background: none; color: var(--text-2); font-family: Outfit; font-size: 14px; font-weight: 600; border-bottom: 2px solid transparent; cursor: pointer;">How
            to Help</button>
        </div>
        <div id="blog-grid"
          style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px;"></div>
      </div>

      <div id="page-leaderboard" class="page" style="display: none;">
        <h1 class="fraunces italic" style="font-size: 32px; color: var(--text-1); margin: 0 0 24px 0;">Leaderboard</h1>
        <div style="display: flex; gap: 12px; margin-bottom: 24px;">
          <button id="leaderboard-donors-tab" class="glass-card" onclick="renderLeaderboard('donors')"
            style="padding: 12px 24px; border: 1px solid rgba(0,212,170,0.3); background: var(--accent-dim); color: var(--accent); cursor: pointer; border-radius: 999px; font-weight: 600; font-family: Outfit;">Top
            Donors</button>
          <button id="leaderboard-vols-tab" class="glass-card" onclick="renderLeaderboard('volunteers')"
            style="padding: 12px 24px; border: 1px solid var(--glass-border); background: var(--glass); color: var(--text-2); cursor: pointer; border-radius: 999px; font-weight: 600; font-family: Outfit; transition: 0.3s;">Top
            Volunteers</button>
        </div>
        <div id="leaderboard-table" style="overflow-x: auto;"></div>
      </div>

      <div id="page-faq" class="page" style="display: none;">
        <h1 class="fraunces italic" style="font-size: 32px; color: var(--text-1); margin: 0 0 24px 0;">Frequently Asked
          Questions</h1>
        <div
          style="display: flex; gap: 12px; margin-bottom: 24px; border-bottom: 1px solid var(--glass-border); padding-bottom: 16px;">
          <button class="settings-tab" data-tab="general" onclick="showFAQTab('general')"
            style="padding: 8px 16px; border: none; background: none; color: var(--text-2); font-family: Outfit; font-size: 14px; font-weight: 600; border-bottom: 2px solid transparent; cursor: pointer; transition: 0.3s;">General</button>
          <button class="settings-tab" data-tab="privacy" onclick="showFAQTab('privacy')"
            style="padding: 8px 16px; border: none; background: none; color: var(--text-2); font-family: Outfit; font-size: 14px; font-weight: 600; border-bottom: 2px solid transparent; cursor: pointer; transition: 0.3s;">Privacy
            & Security</button>
        </div>
        <div id="faq-general" style="display: block;"></div>
        <div id="faq-privacy" style="display: none;"></div>
      </div>

      <div id="page-donor-portal" class="page" style="display: none;">
        <h1 class="fraunces italic" style="font-size: 32px; color: var(--text-1); margin: 0 0 24px 0;">Your Impact</h1>
      </div>

      <div id="page-survey-builder" class="page" style="display: none;">
        <h1 class="fraunces italic" style="font-size: 32px; color: var(--text-1); margin: 0 0 24px 0;">Survey Builder
        </h1>
        <div style="display: grid; grid-template-columns: 1fr 300px; gap: 20px; align-items: start;">
          <div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
              <h3 style="font-family: Outfit; font-size: 16px; color: var(--text-1); margin: 0;">Survey Fields</h3>
              <span id="field-count" style="font-family: Outfit; font-size: 13px; color: var(--text-2);">0 fields</span>
            </div>
            <div id="fields-list" style="display: flex; flex-direction: column; gap: 8px;"></div>
            <button class="btn btn-primary" style="margin-top: 16px; padding: 10px 16px; font-size: 13px;"
              onclick="addField('Text', 'New field')">+ Add Field</button>
          </div>
          <div>
            <div class="glass-card" style="padding: 16px;">
              <input id="survey-name-input" class="input-field" placeholder="Survey name..."
                style="width: 100%; margin-bottom: 12px; padding: 10px; border-radius: 8px; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.1); color: var(--text-1);" />
              <button class="btn btn-primary"
                style="width: 100%; padding: 10px 16px; font-size: 13px; margin-bottom: 8px;"
                onclick="openPreviewModal()">Preview</button>
              <button class="btn btn-ghost" style="width: 100%; padding: 10px 16px; font-size: 13px;"
                onclick="showToast('Survey published!', 'success')" data-admin-only="true">Publish</button>
            </div>
          </div>
        </div>
      </div>

      <div id="page-settings" class="page" style="display: none;">
        <h1 class="fraunces italic" style="font-size: 32px; color: var(--text-1); margin: 0 0 24px 0;">Settings</h1>
        <div
          style="display: flex; gap: 12px; margin-bottom: 24px; border-bottom: 1px solid var(--glass-border); padding-bottom: 16px;">
          <button class="settings-tab" data-tab="organisation" onclick="showSettingsTab('organisation')"
            style="padding: 8px 16px; border: none; background: none; color: var(--text-1); font-family: Outfit; font-size: 14px; font-weight: 600; border-bottom: 2px solid var(--accent); cursor: pointer;">Organisation</button>
          <button class="settings-tab" data-tab="team" onclick="showSettingsTab('team')"
            style="padding: 8px 16px; border: none; background: none; color: var(--text-2); font-family: Outfit; font-size: 14px; font-weight: 600; border-bottom: 2px solid transparent; cursor: pointer;">Team</button>
        </div>
        <div id="stab-organisation" class="settings-tab-content" style="display: block;">
          <div class="glass-card" style="padding: 20px;">
            <h3 style="font-family: Outfit; font-size: 16px; color: var(--text-1); margin: 0 0 16px 0;">Organisation
              Details</h3>
            <input class="input" placeholder="Organisation name"
              style="width: 100%; margin-bottom: 12px; padding: 10px; border-radius: 8px; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.1); color: var(--text-1);" />
            <button class="btn btn-primary" style="padding: 10px 16px; font-size: 13px;">Save</button>
          </div>
        </div>
        <div id="stab-team" class="settings-tab-content" style="display: none;">
          <div id="team-list" style="display: flex; flex-direction: column; gap: 12px;"></div>
        </div>
      </div>

      <div id="page-reports" class="page" style="display: none;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
          <h2 class="fraunces italic" style="font-size: 26px; color: var(--text-1); margin: 0;">AI Narrative
            Intelligence</h2>
          <button class="btn btn-primary" onclick="generateAINarrative()"
            style="font-size: 13px; font-family: Outfit;">Refresh Analysis</button>
        </div>
        <div class="glass-card"
          style="padding: 32px; min-height: 400px; display: flex; flex-direction: column; gap: 24px;">
          <div id="ai-report-content"
            style="font-family: Outfit; font-size: 16px; color: var(--text-2); line-height: 1.8;">
            <div class="flex-col items-center justify-center" style="height: 300px; color: var(--text-3);">
              <div class="spinner"
                style="width: 40px; height: 40px; border: 3px solid var(--glass-border); border-top-color: var(--accent); border-radius: 50%; animation: spin 1s linear infinite; margin-bottom: 16px;">
              </div>
              Analyzing community data pulses...
            </div>
          </div>
          <div
            style="border-top: 1px solid var(--glass-border); padding-top: 24px; display: flex; justify-content: space-between; align-items: center;">
            <div id="ai-report-generated-at" style="font-family: Outfit; font-size: 12px; color: var(--text-3);">Auto-generated by ImpactAtlas AI</div>
            <div style="display: flex; gap: 12px;">
              <button class="btn btn-ghost" style="font-size: 12px; padding: 8px 16px;"
                onclick="showToast('Report shared with team')">Share with Team</button>
              <button class="btn btn-primary" style="font-size: 12px; padding: 8px 16px;"
                onclick="exportImpactReport('reports')">Export PDF</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>


  <div id="gen-overlay"
    style="display:none; position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(10,14,18,0.7); backdrop-filter:blur(4px); z-index:9998;"
    onclick="[...document.querySelectorAll('.app-modal')].forEach(m=>m.style.display='none'); this.style.display='none'">
  </div>

  <div id="modal-preview" role="dialog" aria-modal="true" aria-labelledby="modal-preview-title"
    class="glass-card app-modal"
    style="display:none; position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); width:90%; max-width:500px; z-index:10000; padding:24px; max-height:85vh; overflow-y:auto; flex-direction:column;">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
      <h3 id="modal-preview-title" class="fraunces italic modal-title"
        style="font-size:22px; color:var(--text-1); margin:0;">Survey Preview</h3>
      <button aria-label="Close preview" onclick="closePreviewModal();"
        style="background:none; border:none; color:var(--text-3); font-size:24px; cursor:pointer;">&times;</button>
    </div>
    <div class="modal-body" style="flex:1;"></div>
    <button class="btn btn-primary" style="margin-top:20px; width:100%;" onclick="closePreviewModal();">Close
      Preview</button>
  </div>

  <div id="modal-publish" role="dialog" aria-modal="true" aria-labelledby="modal-publish-title"
    class="glass-card app-modal"
    style="display:none; position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); width:90%; max-width:400px; z-index:10000; padding:24px; text-align:center;">
    <div style="font-size:48px; margin-bottom:16px;">🚀</div>
    <h3 id="modal-publish-title" class="fraunces italic"
      style="font-size:22px; color:var(--text-1); margin:0 0 10px 0;">Survey Published!</h3>
    <p style="font-family:Outfit; font-size:14px; color:var(--text-2); margin-bottom:24px;">Your survey is now live and
      ready to collect responses.</p>
    <input class="input-field" type="text" value="https://impactatlas.org/s/jsf-q2-26" readonly
      style="margin-bottom:14px; text-align:center;">
    <div style="display:flex; gap:10px;">
      <button class="btn btn-ghost" style="flex:1;" onclick="showToast('Link copied!', 'success')">Copy Link</button>
      <button class="btn btn-primary" style="flex:1;" onclick="closePublishModal();">Done</button>
    </div>
  </div>

  <div id="modal-blog" role="dialog" aria-modal="true" aria-labelledby="modal-blog-title"
    class="glass-card app-modal"
    style="display:none; position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); width:90%; max-width:720px; z-index:10000; padding:24px; max-height:85vh; overflow-y:auto; flex-direction:column;">
    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin-bottom:20px;">
      <div>
        <div id="modal-blog-cat" class="badge-cat" style="margin-bottom:12px;">Article</div>
        <h3 id="modal-blog-title" class="fraunces italic" style="font-size:26px; color:var(--text-1); margin:0;"></h3>
        <div id="modal-blog-meta" style="font-family:Outfit; font-size:12px; color:var(--text-3); margin-top:8px;"></div>
      </div>
      <button aria-label="Close article" onclick="closeBlogModal();"
        style="background:none; border:none; color:var(--text-3); font-size:24px; cursor:pointer;">&times;</button>
    </div>
    <div id="modal-blog-body" style="font-family:Outfit; font-size:15px; color:var(--text-2); line-height:1.8;"></div>
  </div>

  <!-- TOAST CONTAINER -->
  <div id="toast-container"
    style="position:fixed; bottom:24px; right:24px; z-index:9999; display:flex; flex-direction:column; gap:12px;"></div>

  <!-- JAVASCRIPT -->
