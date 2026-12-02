    // Reveal Engine
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');

          // Animate counts inside
          const counts = entry.target.querySelectorAll('.count-up');
          counts.forEach(count => startCountUp(count));
          if (entry.target.classList.contains('count-up')) { startCountUp(entry.target); }

          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Count Up Engine
    function startCountUp(el) {
      if (el.dataset.counted) return;
      el.dataset.counted = true;
      const target = parseInt(el.getAttribute('data-target'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 2000;
      let start = null;

      const easeOutQuint = t => 1 - Math.pow(1 - t, 5);

      const step = timestamp => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const value = Math.floor(easeOutQuint(progress) * target);
        el.textContent = value.toLocaleString() + suffix;
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = target.toLocaleString() + suffix;
        }
      };
      window.requestAnimationFrame(step);
    }

    // Scroll Story Engine
    const storySection = document.getElementById('scroll-story');
    const b1 = document.getElementById('story-1');
    const b2 = document.getElementById('story-2');
    const b3 = document.getElementById('story-3');

    const mAlert = document.getElementById('mock-alert');
    const mBottom1 = document.getElementById('mock-bottom-1');
    const mBottom2 = document.getElementById('mock-bottom-2');
    const mBottom3 = document.getElementById('mock-bottom-3');

    window.addEventListener('scroll', () => {
      if (!storySection) return;

      // Navbar transition
      const nav = document.getElementById('navbar');
      if (window.scrollY > 60) {
        nav.style.borderBottom = '1px solid var(--glass-border)';
        nav.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.3)';
      } else {
        nav.style.borderBottom = 'none';
        nav.style.boxShadow = 'none';
      }

      // Dashboard Mockup Pinning
      const rect = storySection.getBoundingClientRect();
      const st = Math.max(0, -rect.top); // pixels scrolled into section
      const sh = rect.height - window.innerHeight; // total scrollable area inside section

      if (st > 0 && st <= sh) {
        let prog = st / sh;
        let block = prog * 3;

        let target = 0;
        if (block < 1.0) target = 1;
        else if (block < 2.0) target = 2;
        else target = 3;

        switchBlock(target);
      }
    });

    let currentBlock = 1;
    function switchBlock(target) {
      if (target === currentBlock) return;
      currentBlock = target;

      b1.classList.remove('active'); b2.classList.remove('active'); b3.classList.remove('active');
      mAlert.className = "mock-element accent-glass";
      mBottom1.style.display = "none"; mBottom2.style.display = "none"; mBottom3.style.display = "none";

      if (target === 1) {
        b1.classList.add('active');
        mBottom1.style.display = "block";
      } else if (target === 2) {
        b2.classList.add('active');
        mBottom2.style.display = "block";
      } else if (target === 3) {
        b3.classList.add('active');
        mAlert.classList.add('mockup-active');
        mBottom3.style.display = "block";
      }
    }

    // Modal Logic
    // We bind these lazily inside openModal/closeModal to be extra safe in module execution environments
    let overlay, modal;

    function initModalElements() {
      if (!overlay) overlay = document.getElementById('auth-overlay');
      if (!modal) modal = document.getElementById('auth-modal');
    }


    // Focus Trapping for Modal
    const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    let firstFocusableElement;
    let lastFocusableElement;

    function trapFocus(e) {
      const isTabPressed = e.key === 'Tab' || e.keyCode === 9;
      if (!isTabPressed) {
        return;
      }

      if (e.shiftKey) { // if shift key pressed for shift + tab combination
        if (document.activeElement === firstFocusableElement) {
          lastFocusableElement.focus();
          e.preventDefault();
        }
      } else { // if tab key is pressed
        if (document.activeElement === lastFocusableElement) {
          firstFocusableElement.focus();
          e.preventDefault();
        }
      }
    }

    function openModal(defaultTab = 'signIn') {
      initModalElements();
      if (!overlay || !modal) {
        console.error("Shell error: Auth elements missing from DOM.");
        return;
      }
      overlay.style.display = 'block';
      modal.style.display = 'block';
      document.addEventListener('keydown', trapFocus);
      setTimeout(() => {
        overlay.style.opacity = '1';
        overlay.style.pointerEvents = 'auto';
        modal.style.opacity = '1';
        modal.style.pointerEvents = 'auto';
        modal.style.transform = 'translate(-50%, -50%)';
      }, 10);

      switchTab(defaultTab);

      const focusableContent = modal.querySelectorAll(focusableElements);
      firstFocusableElement = focusableContent[0];
      lastFocusableElement = focusableContent[focusableContent.length - 1];
      setTimeout(() => { if (firstFocusableElement) firstFocusableElement.focus(); }, 100);
    }

    function closeModal() {
      initModalElements();
      if (!overlay || !modal) return;
      document.removeEventListener('keydown', trapFocus);
      overlay.style.opacity = '0';
      overlay.style.pointerEvents = 'none';
      modal.style.opacity = '0';
      modal.style.pointerEvents = 'none';
      modal.style.transform = 'translate(-50%, calc(-50% + 20px))';
      setTimeout(() => {
        overlay.style.display = 'none';
        modal.style.display = 'none';
      }, 300);
    }

    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
    // Bind directly to element since the 'overlay' variable is lazy loaded
    document.getElementById('auth-overlay').addEventListener('click', closeModal);

    function switchTab(tab) {
      const fIn = document.getElementById('form-signIn');
      const fUp = document.getElementById('form-signUp');
      const tIn = document.getElementById('tab-signIn');
      const tUp = document.getElementById('tab-signUp');

      if (tab === 'signIn') {
        tIn.style.color = 'var(--text-1)'; tIn.style.borderColor = 'var(--accent)';
        tUp.style.color = 'var(--text-3)'; tUp.style.borderColor = 'transparent';
        fIn.classList.add('active-pane');
        fUp.classList.remove('active-pane');
      } else {
        tUp.style.color = 'var(--text-1)'; tUp.style.borderColor = 'var(--accent)';
        tIn.style.color = 'var(--text-3)'; tIn.style.borderColor = 'transparent';
        fUp.classList.add('active-pane');
        fIn.classList.remove('active-pane');
      }
    }

    // Mobile Nav
    function toggleMobileNav() {
      const mn = document.getElementById('mobile-nav');
      if (mn.style.right === '0px') { mn.style.right = '-100%'; }
      else { mn.style.right = '0px'; }
    }

    // Toasts
    function canShowNotifications() {
      return !!app.user;
    }

    function showToast(message) {
      if (!canShowNotifications()) return;
      const t = document.createElement('div');
      t.className = 'glass-card';
      t.style.padding = '14px 20px';
      t.style.borderLeft = '3px solid var(--accent)';
      t.style.fontFamily = 'Outfit';
      t.style.fontSize = '14px';
      t.style.color = 'var(--text-1)';
      t.style.transform = 'translateY(20px)';
      t.style.opacity = '0';
      t.style.transition = '0.3s ease';
      t.textContent = message;

      document.getElementById('toast-container').appendChild(t);

      setTimeout(() => { t.style.transform = 'translateY(0)'; t.style.opacity = '1'; }, 10);
      setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 300); }, 3000);
    }

    function openCriticalIssues() {
      navTo('needs');
      const sev = document.getElementById('filter-sev');
      if (sev) sev.value = 'Critical';
      renderNeeds();
      showToast('Showing critical issues.');
    }

    function isNgoAdmin() {
      return !!(app.user && app.user.role === 'Admin');
    }

    function isVolunteerRole() {
      return !!(app.user && app.user.role === 'Volunteer');
    }

    function canVolunteerFromDashboard() {
      return isVolunteerRole();
    }

    function persistVolunteerTasks() {
      localStorage.setItem('impact_volunteer_tasks', JSON.stringify(app.volunteerTasks));
    }

    function getVolunteerTaskBuckets() {
      const tasks = app.volunteerTasks.filter(task => taskBelongsToCurrentVolunteer(task));
      return {
        tasks,
        pending: tasks.filter(task => task.status === 'pending'),
        active: tasks.filter(task => task.status === 'active'),
        completed: tasks.filter(task => task.status === 'done')
      };
    }

    function renderVolunteerTaskGroup(heading, items, emptyCopy, accent) {
      return `
        <div class="glass-card" style="padding:20px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:14px;">
            <div style="font-family:Outfit; font-size:15px; font-weight:600; color:var(--text-1);">${heading}</div>
            <span class="pill" style="margin:0; color:${accent}; border-color:${accent};">${items.length}</span>
          </div>
          ${items.length ? items.map(task => `
            <div class="glass-card" style="padding:16px; margin-bottom:10px; border-left:3px solid ${accent};">
              <div style="display:flex; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                <div>
                  <div style="font-family:Outfit; font-size:14px; color:var(--text-1); font-weight:600;">${task.title}</div>
                  <div style="font-family:Outfit; font-size:12px; color:var(--text-2); margin-top:6px;">${task.workSummary}</div>
                </div>
                <span class="pill" style="margin:0; color:${accent}; border-color:${accent}; text-transform:capitalize;">${task.status}</span>
              </div>
              <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:10px; margin-top:14px;">
                <div>
                  <div style="font-family:Outfit; font-size:11px; color:var(--text-3); text-transform:uppercase;">Location</div>
                  <div style="font-family:Outfit; font-size:13px; color:var(--text-1); margin-top:4px;">${task.location}</div>
                </div>
                <div>
                  <div style="font-family:Outfit; font-size:11px; color:var(--text-3); text-transform:uppercase;">Work To Be Done</div>
                  <div style="font-family:Outfit; font-size:13px; color:var(--text-1); margin-top:4px;">${task.details}</div>
                </div>
                <div>
                  <div style="font-family:Outfit; font-size:11px; color:var(--text-3); text-transform:uppercase;">Created</div>
                  <div style="font-family:Outfit; font-size:13px; color:var(--text-1); margin-top:4px;">${new Date(task.createdAt).toLocaleString('en-IN')}</div>
                </div>
              </div>
              <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:14px;">
                ${task.status === 'pending' ? `<button class="btn btn-primary btn-sm" type="button" onclick="startVolunteerTask('${task.id}')">Start Work</button>` : ''}
                ${task.status === 'active' ? `<button class="btn btn-primary btn-sm" type="button" onclick="completeVolunteerTask('${task.id}')">Mark Done</button>` : ''}
                ${task.status === 'done' ? `<span style="font-family:Outfit; font-size:12px; color:var(--text-3);">Completed ${task.completedAt ? new Date(task.completedAt).toLocaleString('en-IN') : ''}</span>` : ''}
              </div>
            </div>
          `).join('') : `<div style="font-family:Outfit; font-size:13px; color:var(--text-3);">${emptyCopy}</div>`}
        </div>
      `;
    }

    function renderVolunteerDashboardPanel() {
      const panel = document.getElementById('dashboard-volunteer-workboard');
      if (!panel) return;
      if (!isVolunteerRole()) {
        panel.style.display = 'none';
        panel.innerHTML = '';
        return;
      }

      const { pending, active, completed } = getVolunteerTaskBuckets();
      panel.style.display = 'block';
      panel.innerHTML = `
        <div class="glass-card" style="padding:24px; background:var(--accent-dim); border-color:rgba(0,212,170,0.3); margin-bottom:16px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; flex-wrap:wrap;">
            <div>
              <div style="font-family:Outfit; font-size:12px; color:var(--text-3); text-transform:uppercase; letter-spacing:0.08em;">Volunteer Dashboard</div>
              <div style="font-family:Fraunces; font-style:italic; font-size:24px; color:var(--text-1); margin-top:8px;">Your active field work</div>
              <div style="font-family:Outfit; font-size:13px; color:var(--text-2); margin-top:8px;">Track pending assignments, start active work, and move completed tasks into your done history from the main dashboard.</div>
            </div>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <div class="glass-card" style="padding:12px 14px; min-width:110px;">
                <div style="font-family:JetBrains Mono; font-size:22px; color:var(--high);">${pending.length}</div>
                <div style="font-family:Outfit; font-size:11px; color:var(--text-3); margin-top:4px;">Pending</div>
              </div>
              <div class="glass-card" style="padding:12px 14px; min-width:110px;">
                <div style="font-family:JetBrains Mono; font-size:22px; color:var(--accent);">${active.length}</div>
                <div style="font-family:Outfit; font-size:11px; color:var(--text-3); margin-top:4px;">Active</div>
              </div>
              <div class="glass-card" style="padding:12px 14px; min-width:110px;">
                <div style="font-family:JetBrains Mono; font-size:22px; color:var(--text-1);">${completed.length}</div>
                <div style="font-family:Outfit; font-size:11px; color:var(--text-3); margin-top:4px;">Done</div>
              </div>
            </div>
          </div>
        </div>
        <div style="display:grid; gap:14px;">
          ${renderVolunteerTaskGroup('Pending Work', pending, 'No pending work yet. Volunteer from the dashboard to add your first task.', 'var(--high)')}
          ${renderVolunteerTaskGroup('Active Work', active, 'No active work right now.', 'var(--accent)')}
          ${renderVolunteerTaskGroup('Completed Work', completed, 'Completed tasks will appear here once you mark work as done.', 'var(--text-2)')}
        </div>
      `;
    }

    function deriveNeedFromLabel(label) {
      const lowered = String(label || '').toLowerCase();
      return app.needs.find(need =>
        need.title.toLowerCase() === lowered ||
        need.title.toLowerCase().includes(lowered) ||
        lowered.includes(need.title.toLowerCase())
      ) || null;
    }

    function createVolunteerTask(task) {
      const openStatuses = ['pending', 'active'];
      app.volunteerTasks = app.volunteerTasks.filter(existing => {
        if (!existing.needId || !task.needId) return true;
        if (!existing.assignedTo || !task.assignedTo) return true;
        return !(existing.needId === task.needId && existing.assignedTo === task.assignedTo && openStatuses.includes(existing.status));
      });
      const taskRecord = {
        id: `task-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
        status: 'pending',
        createdAt: new Date().toISOString(),
        completedAt: null,
        assignedVolunteerUid: task.assignedVolunteerUid || app.user?.uid || null,
        ...task
      };
      app.volunteerTasks.unshift(taskRecord);
      persistVolunteerTasks();
      void setFirestoreRecord('volunteerTasks', taskRecord.id, taskRecord);
    }

    function taskBelongsToCurrentVolunteer(task) {
      if (!app.user) return false;
      const assigned = String(task.assignedTo || '').trim().toLowerCase();
      const userName = String(app.user.name || '').trim().toLowerCase();
      const emailPrefix = String((app.user.email || '').split('@')[0] || '').trim().toLowerCase();
      const assignedFirst = assigned.split(/\s+/)[0] || '';
      const userFirst = userName.split(/\s+/)[0] || '';
      return !!assigned && (
        assigned === userName ||
        assigned === emailPrefix ||
        assignedFirst === userFirst ||
        assigned.includes(userName) ||
        userName.includes(assignedFirst)
      );
    }

    function syncRoleBasedNavigation() {
      const adminPages = new Set(['volunteer-matching', 'survey-builder', 'settings']);
      document.querySelectorAll('.nav-link').forEach(link => {
        const page = link.getAttribute('data-page');
        if (!page) return;
        link.style.display = (!isNgoAdmin() && adminPages.has(page)) ? 'none' : '';
      });
    }

    function syncDashboardRoleActions() {
      const assignLink = document.getElementById('dashboard-assign-link');
      const volunteerCrisisButton = document.getElementById('dashboard-volunteer-crisis-btn');
      const viewIssuesLink = document.getElementById('dashboard-view-issues-link');
      const donateCrisisButton = document.getElementById('dashboard-donate-crisis-btn');
      const matchVolunteersCard = document.getElementById('dashboard-match-volunteers-card');

      if (assignLink) assignLink.style.display = isNgoAdmin() ? 'inline' : 'none';
      if (volunteerCrisisButton) volunteerCrisisButton.style.display = canVolunteerFromDashboard() ? 'inline-flex' : 'none';
      if (viewIssuesLink) viewIssuesLink.style.display = 'inline';
      if (donateCrisisButton) donateCrisisButton.style.display = 'inline-flex';
      if (matchVolunteersCard) matchVolunteersCard.style.display = isNgoAdmin() ? '' : 'none';
      renderVolunteerDashboardPanel();
    }

    function storeVolunteerInterest(kind, subject) {
      if (!isVolunteerRole()) return false;
      let interests = [];
      try {
        interests = JSON.parse(localStorage.getItem('impact_volunteer_interest') || '[]');
      } catch (error) {
        console.warn('Failed to parse volunteer interests:', error);
      }
      interests.unshift({
        kind,
        subject,
        volunteer: app.user ? app.user.name : 'Volunteer',
        createdAt: new Date().toISOString()
      });
      localStorage.setItem('impact_volunteer_interest', JSON.stringify(interests.slice(0, 50)));
      return true;
    }

    function openAssignFlow() {
      if (!isNgoAdmin()) return;
      navTo('volunteer-matching');
      showToast('Opening volunteer assignment flow.');
    }

    function donateToCrisis(name) {
      navTo('donor-portal');
      showToast(`Opening donation flow for ${name}.`);
    }

    function volunteerForCrisis(name) {
      if (!canVolunteerFromDashboard()) return;
      const need = deriveNeedFromLabel(name);
      storeVolunteerInterest('crisis', name);
      createVolunteerTask({
        needId: need ? need.id : null,
        assignedTo: app.user ? app.user.name : 'Volunteer',
        location: need ? `${need.district}, ${need.state}` : name,
        title: need ? need.title : name,
        workSummary: need ? `Support ${need.category.toLowerCase()} response on the ground` : 'Support this crisis response on the ground',
        details: need ? `Help coordinate ${need.category.toLowerCase()} support for ${need.affected.toLocaleString('en-IN')} affected people.` : 'A coordinator will confirm the exact field task.',
        source: 'volunteer-interest'
      });
      navTo('dashboard');
      showToast(`Volunteer interest recorded for ${name}. Your dashboard has been updated.`);
    }

    function donateToNeed(title) {
      navTo('donor-portal');
      showToast(`Preparing donation options for ${title}.`);
    }

    function volunteerForNeed(title) {
      if (!canVolunteerFromDashboard()) return;
      const need = deriveNeedFromLabel(title);
      storeVolunteerInterest('need', title);
      createVolunteerTask({
        needId: need ? need.id : null,
        assignedTo: app.user ? app.user.name : 'Volunteer',
        location: need ? `${need.district}, ${need.state}` : title,
        title: need ? need.title : title,
        workSummary: need ? `Volunteer for ${need.category.toLowerCase()} support` : 'Volunteer for this reported need',
        details: need ? `Assist with ${need.skills.join(', ')} tasks in ${need.district}.` : 'A coordinator will confirm the exact field task.',
        source: 'volunteer-interest'
      });
      navTo('dashboard');
      showToast(`Volunteer interest recorded for ${title}. Your dashboard has been updated.`);
    }

    // Shared Need Card Generator
    function needCard(n) {
      let glassType = 'glass-card';
      if (n.severity === 'Critical') glassType = 'critical-glass';
      else if (n.severity === 'High') glassType = 'accent-glass';

      let barColor = 'var(--accent)';
      if (n.pctFunded <= 25) barColor = 'var(--critical)';
      else if (n.pctFunded <= 50) barColor = 'var(--high)';

      let severeClass = n.severity.toLowerCase();

      return `
        <div class="glass-card need-card ${glassType === 'critical-glass' ? 'critical-glass' : (glassType === 'accent-glass' ? 'accent-glass' : '')}" style="padding: 1.5rem; transition: 0.35s; display: flex; flex-direction: column; animation: ${glassType === 'critical-glass' ? 'criticalPulse 2.5s ease-in-out infinite' : 'none'}; border-radius: var(--radius-lg); ${glassType === 'critical-glass' ? 'border-left: 3px solid var(--critical);' : ''}">
          <div style="display: flex; gap: 6px; margin-bottom: 2px;">
            <span style="font-family: Outfit; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: ${n.severity === 'Critical' ? 'var(--critical-dim)' : (n.severity === 'High' ? 'var(--high-dim)' : 'var(--accent-dim)')}; color: ${n.severity === 'Critical' ? 'var(--critical)' : (n.severity === 'High' ? 'var(--high)' : 'var(--accent)')}; border: 1px solid ${n.severity === 'Critical' ? 'rgba(255,77,77,0.3)' : (n.severity === 'High' ? 'rgba(255,176,32,0.3)' : 'rgba(0,212,170,0.3)')};">${n.severity}</span>
            <span style="font-family: Outfit; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: var(--glass); color: var(--text-2); border: 1px solid var(--glass-border);">${n.category}</span>
            ${n.featured ? '<span style="font-family: Outfit; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: var(--accent-dim); color: var(--accent); border: 1px solid rgba(0,212,170,0.3);">⭐ Featured</span>' : ''}
          </div>
          <div class="fraunces italic" style="font-size: 16px; color: var(--text-1); margin-top: 10px; line-height: 1.3;">${n.title}</div>
          <div style="font-family: Outfit; font-size: 13px; color: var(--text-2); margin-top: 4px;">📍 ${n.district}, ${n.state}</div>
          <div style="display: flex; justify-content: space-between; font-family: Outfit; font-size: 12px; color: var(--text-3); margin-top: 8px;">
            <span>👥 ${n.affected.toLocaleString('en-IN')} affected</span>
            <span>${n.hoursAgo}h ago</span>
          </div>
          <div style="margin-top: 12px;">
            <div style="display: flex; justify-content: space-between; font-family: Outfit; font-size: 11px; color: var(--text-2); margin-bottom: 4px;">
              <span>Funded</span><span>${n.pctFunded}%</span>
            </div>
            <div style="width: 100%; height: 5px; background: var(--glass); border-radius: 999px; overflow: hidden;">
              <div style="width: 0%; height: 100%; background: ${barColor}; border-radius: 999px; transition: width 0.8s ease;" class="prog-fill" data-pct="${n.pctFunded}"></div>
            </div>
          </div>
          <div style="display: flex; gap: 8px; margin-top: 14px; margin-top: auto; padding-top: 14px;">
            <button class="btn btn-primary" onclick="donateToNeed('${n.title.replace(/'/g, "\\'")}')" style="padding: 0.4rem 0.9rem; border-radius: 999px; font-size: 12px; font-weight: 600;">Donate</button>
            ${canVolunteerFromDashboard()
              ? `<button class="btn btn-ghost" onclick="volunteerForNeed('${n.title.replace(/'/g, "\\'")}')" style="border: 1px solid var(--glass-border); color: var(--text-2); background: transparent; padding: 0.4rem 0.9rem; border-radius: 999px; font-size: 12px; font-weight: 600;">Volunteer</button>`
              : ''}
          </div>
        </div>
      `;
    }

    // --- APP STATE ---
    const app = {
      currentPage: null,
      user: null,
      needs: [
        { id: 1, title: "Flood Relief — South Bengal", state: "West Bengal", district: "South 24 Parganas", category: "Shelter", severity: "Critical", affected: 18400, hoursAgo: 3, pctFunded: 22, featured: true, skills: ["Rescue", "Logistics", "First Aid"] },
        { id: 2, title: "Drought Water Crisis — Bundelkhand", state: "Madhya Pradesh", district: "Sagar", category: "Water", severity: "Critical", affected: 31000, hoursAgo: 6, pctFunded: 31, featured: true, skills: ["Water Sanitation", "Logistics"] },
        { id: 3, title: "Cyclone Medical Emergency", state: "Odisha", district: "Kendrapara", category: "Medical", severity: "Critical", affected: 14200, hoursAgo: 1, pctFunded: 18, featured: true, skills: ["Medical", "First Aid", "Counselling"] },
        { id: 4, title: "Child Malnutrition Programme", state: "Bihar", district: "Araria", category: "Food", severity: "High", affected: 8700, hoursAgo: 24, pctFunded: 45, featured: false, skills: ["Healthcare", "Childcare"] },
        { id: 5, title: "School Reconstruction — Assam Floods", state: "Assam", district: "Dhubri", category: "Education", severity: "High", affected: 4200, hoursAgo: 48, pctFunded: 60, featured: false, skills: ["Construction", "Teaching"] },
        { id: 6, title: "Mobile Medical Camps — Desert District", state: "Rajasthan", district: "Barmer", category: "Medical", severity: "High", affected: 9100, hoursAgo: 12, pctFunded: 55, featured: false, skills: ["Medical", "Hindi", "Driving"] },
        { id: 7, title: "Refugee Shelter Expansion", state: "West Bengal", district: "Malda", category: "Shelter", severity: "High", affected: 5600, hoursAgo: 36, pctFunded: 39, featured: false, skills: ["Construction", "Logistics"] },
        { id: 8, title: "Flood Food Kits Distribution", state: "Kerala", district: "Alappuzha", category: "Food", severity: "Moderate", affected: 3200, hoursAgo: 72, pctFunded: 72, featured: false, skills: ["Logistics", "Malayalam"] },
        { id: 9, title: "Rural Sanitation Infrastructure", state: "Maharashtra", district: "Gadchiroli", category: "Water", severity: "Moderate", affected: 6800, hoursAgo: 96, pctFunded: 68, featured: false, skills: ["Construction", "Water Sanitation"] },
        { id: 10, title: "Urban Homeless Shelter — Winter", state: "Delhi", district: "Outer Delhi", category: "Shelter", severity: "High", affected: 11200, hoursAgo: 8, pctFunded: 33, featured: false, skills: ["Social Work", "Logistics"] },
        { id: 11, title: "TB Detection Camp — Rural Jharkhand", state: "Jharkhand", district: "Lohardaga", category: "Medical", severity: "High", affected: 3900, hoursAgo: 20, pctFunded: 50, featured: false, skills: ["Medical", "Hindi", "Tribal Language"] },
        { id: 12, title: "Women Safety Training Programme", state: "Uttar Pradesh", district: "Bahraich", category: "Education", severity: "Moderate", affected: 2100, hoursAgo: 60, pctFunded: 80, featured: false, skills: ["Counselling", "Teaching", "Hindi"] }
      ],
      states: [
        { name: "West Bengal", activeNeeds: 34, dominantCat: "Shelter", volunteers: 28, severity: "Critical", trend: "↑" },
        { name: "Odisha", activeNeeds: 29, dominantCat: "Medical", volunteers: 12, severity: "Critical", trend: "↑" },
        { name: "Madhya Pradesh", activeNeeds: 26, dominantCat: "Water", volunteers: 8, severity: "Critical", trend: "↑" },
        { name: "Bihar", activeNeeds: 22, dominantCat: "Food", volunteers: 18, severity: "High", trend: "↑" },
        { name: "Delhi", activeNeeds: 18, dominantCat: "Shelter", volunteers: 14, severity: "High", trend: "→" },
        { name: "Jharkhand", activeNeeds: 16, dominantCat: "Medical", volunteers: 6, severity: "High", trend: "↑" },
        { name: "Uttar Pradesh", activeNeeds: 21, dominantCat: "Water", volunteers: 11, severity: "High", trend: "↑" },
        { name: "Assam", activeNeeds: 14, dominantCat: "Education", volunteers: 9, severity: "High", trend: "→" },
        { name: "Rajasthan", activeNeeds: 17, dominantCat: "Food", volunteers: 7, severity: "High", trend: "↑" },
        { name: "Chhattisgarh", activeNeeds: 12, dominantCat: "Livelihood", volunteers: 4, severity: "High", trend: "↑" },
        { name: "Maharashtra", activeNeeds: 10, dominantCat: "Water", volunteers: 16, severity: "Moderate", trend: "↓" },
        { name: "Kerala", activeNeeds: 8, dominantCat: "Food", volunteers: 12, severity: "Moderate", trend: "↓" },
        { name: "Tamil Nadu", activeNeeds: 7, dominantCat: "Medical", volunteers: 10, severity: "Moderate", trend: "→" },
        { name: "Telangana", activeNeeds: 6, dominantCat: "Water", volunteers: 8, severity: "Moderate", trend: "→" },
        { name: "Karnataka", activeNeeds: 5, dominantCat: "Education", volunteers: 9, severity: "Moderate", trend: "↓" },
        { name: "Gujarat", activeNeeds: 6, dominantCat: "Water", volunteers: 7, severity: "Moderate", trend: "→" },
        { name: "Uttarakhand", activeNeeds: 5, dominantCat: "Shelter", volunteers: 5, severity: "Moderate", trend: "→" },
        { name: "Punjab", activeNeeds: 3, dominantCat: "Food", volunteers: 4, severity: "Low", trend: "↓" },
        { name: "Haryana", activeNeeds: 2, dominantCat: "Education", volunteers: 3, severity: "Low", trend: "↓" },
        { name: "Himachal Pradesh", activeNeeds: 1, dominantCat: "Shelter", volunteers: 2, severity: "Low", trend: "↓" }
      ],
      alerts: [
        { id: 1, type: "Critical", msg: "Cyclone warning: 3 new medical needs filed in Kendrapara, Odisha.", time: "2 min ago" },
        { id: 2, type: "High", msg: "Volunteer gap detected: 4 urgent shelter needs in Delhi lack assigned volunteers.", time: "1 hour ago" },
        { id: 3, type: "Update", msg: "Goal reached: Drought water crisis in Sagar is now 31% funded.", time: "3 hours ago" }
      ],
      volunteers: [
        { id: 1, name: "Dr. Alok Verma", skills: ["Medical", "First Aid", "Blood Drive"], state: "Odisha", type: "medical", matchScore: 92 },
        { id: 2, name: "Anita Rao", skills: ["Counselling", "First Aid", "Blood Drive"], state: "Odisha", type: "medical", matchScore: 85 },
        { id: 3, name: "Rahul Mehta", skills: ["Logistics", "Water Sanitation", "Pickup Coordination"], state: "Madhya Pradesh", type: "logistics", matchScore: 88 },
        { id: 4, name: "Priya Sharma", skills: ["Construction", "Logistics", "Inventory Sorting"], state: "West Bengal", type: "logistics", matchScore: 78 },
        { id: 5, name: "Sana Khan", skills: ["Medical", "Donor Care", "Blood Drive"], state: "Bihar", type: "medical", matchScore: 90 },
        { id: 6, name: "Arjun Nair", skills: ["Logistics", "Pickup Coordination", "Warehouse Ops"], state: "Delhi", type: "logistics", matchScore: 83 }
      ],
      assignments: (function () {
        try {
          return JSON.parse(localStorage.getItem('impact_assignments') || '[]');
        } catch (e) {
          console.error("Failed to parse assignments from localStorage:", e);
          return [];
        }
      })(),
      volunteerTasks: (function () {
        try {
          return JSON.parse(localStorage.getItem('impact_volunteer_tasks') || '[]');
        } catch (e) {
          console.error("Failed to parse volunteer tasks from localStorage:", e);
          return [];
        }
      })(),
      bookings: (function () {
        try {
          return JSON.parse(localStorage.getItem('impact_donor_bookings') || '[]');
        } catch (e) {
          console.error("Failed to parse donor bookings from localStorage:", e);
          return [];
        }
      })(),
      lastNarrativeGeneratedAt: null,
      alertIntervalID: null
    };

    const defaultAppData = {
      needs: app.needs.map(need => ({ ...need })),
      alerts: app.alerts.map(alert => ({ ...alert })),
      volunteers: app.volunteers.map(volunteer => ({
        ...volunteer,
        skills: Array.isArray(volunteer.skills) ? [...volunteer.skills] : []
      })),
      assignments: [],
      volunteerTasks: [],
      bookings: []
    };

    window.app = app;

    let userExplicitlyLoggingIn = false;

    function cloneRecords(records) {
      return (records || []).map(record => ({
        ...record,
        skills: Array.isArray(record.skills) ? [...record.skills] : record.skills
      }));
    }

    async function waitForFirebaseServices(timeoutMs = 10000) {
      const startedAt = Date.now();
      while (!window.firebaseServices) {
        if (Date.now() - startedAt > timeoutMs) {
          throw new Error('Firebase services are not ready yet.');
        }
        await new Promise(resolve => setTimeout(resolve, 50));
      }
      return window.firebaseServices;
    }

    function getFirebaseServices() {
      return window.firebaseServices || null;
    }

    async function getUserProfile(uid) {
      const services = getFirebaseServices();
      if (!services?.db) return null;
      try {
        const profileRef = services.firestore.doc(services.db, 'users', uid);
        const profileSnap = await services.firestore.getDoc(profileRef);
        return profileSnap.exists() ? { uid: profileSnap.id, ...profileSnap.data() } : null;
      } catch (error) {
        console.warn('Failed to load user profile:', error);
        return null;
      }
    }

    async function saveUserProfile(firebaseUser, roleOverride) {
      const services = getFirebaseServices();
      if (!services?.db || !firebaseUser) return null;

      const role = roleOverride || app.user?.role || 'Donor';
      const profile = {
        uid: firebaseUser.uid,
        name: firebaseUser.displayName || app.user?.name || (firebaseUser.email ? firebaseUser.email.split('@')[0] : 'User'),
        email: firebaseUser.email || app.user?.email || '',
        role,
        org: app.user?.org || ''
      };

      try {
        const profileRef = services.firestore.doc(services.db, 'users', firebaseUser.uid);
        await services.firestore.setDoc(profileRef, profile, { merge: true });
        return profile;
      } catch (error) {
        console.warn('Failed to save user profile:', error);
        return profile;
      }
    }

    async function loadFirestoreCollection(collectionName, fallbackRecords, options = {}) {
      const services = getFirebaseServices();
      if (!services?.db) return cloneRecords(fallbackRecords);

      try {
        const sourceRef = services.firestore.collection(services.db, collectionName);
        const constraints = (options.filters || []).map(filter =>
          services.firestore.where(filter.field, filter.op, filter.value)
        );
        const finalRef = constraints.length
          ? services.firestore.query(sourceRef, ...constraints)
          : sourceRef;
        const snapshot = await services.firestore.getDocs(finalRef);

        if (snapshot.empty) {
          return cloneRecords(fallbackRecords);
        }

        const records = snapshot.docs.map(docSnap => ({
          id: docSnap.id,
          ...docSnap.data()
        }));

        if (typeof options.sort === 'function') {
          records.sort(options.sort);
        }

        return records;
      } catch (error) {
        console.warn(`Failed to load ${collectionName}:`, error);
        return cloneRecords(fallbackRecords);
      }
    }

    async function setFirestoreRecord(collectionName, docId, payload, merge = true) {
      const services = getFirebaseServices();
      if (!services?.db) return false;

      try {
        const docRef = services.firestore.doc(services.db, collectionName, String(docId));
        await services.firestore.setDoc(docRef, payload, { merge });
        return true;
      } catch (error) {
        console.warn(`Failed to save ${collectionName}/${docId}:`, error);
        return false;
      }
    }

    async function deleteFirestoreRecord(collectionName, docId) {
      const services = getFirebaseServices();
      if (!services?.db || !docId) return false;

      try {
        const docRef = services.firestore.doc(services.db, collectionName, String(docId));
        await services.firestore.deleteDoc(docRef);
        return true;
      } catch (error) {
        console.warn(`Failed to delete ${collectionName}/${docId}:`, error);
        return false;
      }
    }

    async function hydrateFirestoreData() {
      const currentUid = app.user?.uid;
      app.needs = await loadFirestoreCollection('needs', defaultAppData.needs, {
        sort: (a, b) => Number(a.hoursAgo || 0) - Number(b.hoursAgo || 0)
      });
      app.alerts = await loadFirestoreCollection('alerts', defaultAppData.alerts, {
        sort: (a, b) => Number(b.id || 0) - Number(a.id || 0)
      });
      app.assignments = await loadFirestoreCollection(
        'assignments',
        defaultAppData.assignments,
        {
          filters: isNgoAdmin() ? [] : [{ field: 'volunteerUid', op: '==', value: currentUid || '__none__' }],
          sort: (a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0)
        }
      );
      app.volunteerTasks = await loadFirestoreCollection(
        'volunteerTasks',
        defaultAppData.volunteerTasks,
        {
          filters: isNgoAdmin() ? [] : [{ field: 'assignedVolunteerUid', op: '==', value: currentUid || '__none__' }],
          sort: (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
        }
      );
      app.bookings = await loadFirestoreCollection(
        'bookings',
        defaultAppData.bookings,
        {
          filters: isNgoAdmin() ? [] : [{ field: 'userUid', op: '==', value: currentUid || '__none__' }],
          sort: (a, b) => new Date(b.bookedAt || 0) - new Date(a.bookedAt || 0)
        }
      );
    }

    window.handleFirebaseAuthChange = async function (firebaseUser) {
      if (!firebaseUser) {
        app.user = null;
        window.app = app;
        return;
      }

      const fallbackRole = localStorage.getItem('role') || window.signupRole || 'Donor';
      const existingProfile = await getUserProfile(firebaseUser.uid);
      const resolvedRole = existingProfile?.role || fallbackRole;

      app.user = {
        uid: firebaseUser.uid,
        name: firebaseUser.displayName || existingProfile?.name || (firebaseUser.email ? firebaseUser.email.split('@')[0] : 'User'),
        email: firebaseUser.email || existingProfile?.email || '',
        role: resolvedRole,
        org: existingProfile?.org || ''
      };
      window.app = app;

      if (!existingProfile) {
        await saveUserProfile(firebaseUser, resolvedRole);
      }

      await hydrateFirestoreData();
      launchApp();
    };

    async function processPendingFirebaseUser() {
      if (window.__pendingFirebaseUser !== undefined) {
        const pendingUser = window.__pendingFirebaseUser;
        delete window.__pendingFirebaseUser;
        await window.handleFirebaseAuthChange(pendingUser);
      }
    }

    function renderNeeds() {
      const stateSelect = document.getElementById('filter-state');
      const catSelect = document.getElementById('filter-cat');
      const sevSelect = document.getElementById('filter-sev');
      const grid = document.getElementById('needs-grid');
      if (!grid) return;

      const s = stateSelect ? stateSelect.value : 'All States';
      const c = catSelect ? catSelect.value : 'All';
      const sv = sevSelect ? sevSelect.value : 'All';

      let filtered = app.needs.filter(n =>
        (s === 'All States' || n.state === s) &&
        (c === 'All' || n.category === c) &&
        (sv === 'All' || n.severity === sv)
      );

      filtered.sort((a, b) => {
        const order = { Critical: 0, High: 1, Moderate: 2 };
        return order[a.severity] - order[b.severity];
      });

      const countEl = document.getElementById('needs-count');
      if (countEl) countEl.textContent = `Showing ${filtered.length} of 12 needs`;

      if (!filtered.length) {
        grid.innerHTML = '<div class="glass-card" style="grid-column: 1/-1; padding: 40px; text-align: center; color: var(--text-3); font-family: Outfit; font-size: 14px;">No needs match your filters.</div>';
        return;
      }

      grid.innerHTML = filtered.map(needCard).join('');

      setTimeout(() => {
        grid.querySelectorAll('.prog-fill').forEach(el => {
          el.style.width = el.getAttribute('data-pct') + '%';
        });
      }, 100);
    }

    function renderStateGrid() {
      const grid = document.getElementById('state-grid');
      if (!grid) return;
      grid.innerHTML = '';

      const sorted = [...app.states].sort((a, b) => {
        const o = { Critical: 0, High: 1, Moderate: 2, Low: 3 };
        return o[a.severity] - o[b.severity];
      });

      sorted.forEach(s => {
        const row = document.createElement('div');
        row.className = 'glass-card state-row';
        row.style.display = 'grid';

        let cols = '1.5fr 1.5fr 100px 100px 60px';
        if (window.innerWidth < 768) {
          cols = '1.5fr 100px 60px';
        }

        row.style.gridTemplateColumns = cols;
        row.style.gap = '16px';
        row.style.padding = '14px 18px';
        row.style.alignItems = 'center';
        row.style.cursor = 'pointer';
        row.style.transition = '0.2s ease';

        let innerHtml = `
          <span style="font-family: Outfit; font-size: 14px; font-weight: 600; color: var(--text-1);">${s.name}</span>
        `;

        if (window.innerWidth >= 768) {
          innerHtml += `
            <span style="font-family: Outfit; font-size: 13px; color: var(--text-2);">
              <b style="font-family: 'JetBrains Mono'; color: var(--text-1);">${s.activeNeeds}</b> needs · 
              <span style="display:inline-flex; padding:2px 8px; border-radius:999px; background:var(--glass); border:1px solid var(--glass-border); font-size:11px;">${s.dominantCat}</span>
            </span>
            <span style="font-family: 'JetBrains Mono'; font-size: 13px; color: var(--text-2);">${s.volunteers} depts</span>
          `;
        }

        innerHtml += `
          <span style="font-family: Outfit; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: ${s.severity === 'Critical' ? 'var(--critical-dim)' : (s.severity === 'High' ? 'var(--high-dim)' : (s.severity === 'Moderate' ? 'var(--accent-dim)' : 'var(--glass)'))}; color: ${s.severity === 'Critical' ? 'var(--critical)' : (s.severity === 'High' ? 'var(--high)' : (s.severity === 'Moderate' ? 'var(--accent)' : 'var(--text-2)'))}; border: 1px solid ${s.severity === 'Critical' ? 'rgba(255,77,77,0.3)' : (s.severity === 'High' ? 'rgba(255,176,32,0.3)' : (s.severity === 'Moderate' ? 'rgba(0,212,170,0.3)' : 'var(--glass-border)'))};">${s.severity}</span>
          <span style="font-family: Outfit; font-size: 14px; text-align: right; color: ${s.trend === '↑' && s.severity !== 'Low' ? 'var(--critical)' : (s.trend === '↓' ? 'var(--accent)' : 'var(--text-3)')}">${s.trend}</span>
        `;

        row.innerHTML = innerHtml;

        row.onmouseover = () => row.style.background = 'var(--glass-2)';
        row.onmouseout = () => row.style.background = 'var(--glass)';

        const detail = document.createElement('div');
        detail.className = 'glass-card state-detail';
        detail.style.display = 'none';
        detail.style.padding = '18px';
        detail.style.marginTop = '4px';
        detail.style.marginBottom = '12px';
        detail.innerHTML = `
          <div style="font-family: Outfit; font-size: 13px; color: var(--text-2); margin-bottom: 8px;">
            Dominant need: <span style="color: var(--text-1); font-weight: 600;">${s.dominantCat}</span> · ${s.activeNeeds} active cases
          </div>
          <div style="font-family: Outfit; font-size: 13px; color: var(--text-2); margin-bottom: 16px;">
            <b style="color: var(--text-1);">${s.volunteers}</b> volunteers currently deployed in this state.
          </div>
          <button class="btn btn-primary" style="padding: 6px 14px; font-size: 13px; border-radius: 999px;" onclick="navTo('needs')">View Issues in ${s.name}</button>
        `;

        row.onclick = () => {
          const isOpen = detail.style.display === 'block';
          document.querySelectorAll('.state-detail').forEach(d => d.style.display = 'none');
          if (!isOpen) detail.style.display = 'block';
        };

        grid.appendChild(row);
        grid.appendChild(detail);
      });
    }

    function filterStateGrid(query) {
      document.querySelectorAll('.state-row').forEach(row => {
        if (row.textContent.toLowerCase().includes(query.toLowerCase())) {
          row.style.display = 'grid';
        } else {
          row.style.display = 'none';
          if (row.nextElementSibling && row.nextElementSibling.classList.contains('state-detail')) {
            row.nextElementSibling.style.display = 'none';
          }
        }
      });
    }

    let advDonutChart, advNeedsChart, advDonationsChart;
    function initAdvancedCharts() {
      if (typeof Chart === 'undefined') return;
      Chart.defaults.color = 'rgba(255,255,255,0.6)';
      Chart.defaults.font.family = 'Outfit';

      const commonOpts = { maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: 'rgba(255,255,255,0.6)' } }, tooltip: { backgroundColor: 'rgba(15,19,24,0.9)', titleColor: '#fff', bodyColor: 'rgba(255,255,255,0.6)', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1 } } };

      const c1 = document.getElementById('chart-cat');
      if (c1) {
        if (advDonutChart) advDonutChart.destroy();
        advDonutChart = new Chart(c1, {
          type: 'doughnut',
          data: { labels: ['Shelter', 'Medical', 'Food', 'Water', 'Education'], datasets: [{ data: [35, 25, 20, 15, 5], backgroundColor: ['rgba(0,212,170,0.8)', 'rgba(255,176,32,0.8)', 'rgba(74,144,217,0.8)', 'rgba(255,77,77,0.8)', 'rgba(168,85,247,0.8)'], borderColor: 'rgba(255,255,255,0.1)' }] },
          options: commonOpts
        });
      }

      const c2 = document.getElementById('chart-needs-res');
      if (c2) {
        if (advNeedsChart) advNeedsChart.destroy();
        advNeedsChart = new Chart(c2, {
          type: 'bar',
          data: { labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'], datasets: [{ label: 'Needs Reqs', data: [120, 150, 140, 180, 200, 250], backgroundColor: 'rgba(255,77,77,0.6)' }, { label: 'Resolutions', data: [90, 110, 130, 150, 160, 210], backgroundColor: 'rgba(0,212,170,0.6)' }] },
          options: { ...commonOpts, scales: { x: { grid: { color: 'rgba(255,255,255,0.06)' } }, y: { grid: { color: 'rgba(255,255,255,0.06)' } } } }
        });
      }

      const c3 = document.getElementById('chart-donations');
      if (c3) {
        if (advDonationsChart) advDonationsChart.destroy();
        advDonationsChart = new Chart(c3, {
          type: 'line',
          data: { labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'], datasets: [{ label: 'Total Raising', data: [80, 100, 120, 150, 190, 230], borderColor: '#00D4AA', backgroundColor: 'rgba(0,212,170,0.1)', fill: true, tension: 0.3 }] },
          options: { ...commonOpts, plugins: { legend: { display: false } }, scales: { x: { grid: { color: 'rgba(255,255,255,0.06)' } }, y: { grid: { color: 'rgba(255,255,255,0.06)' }, ticks: { callback: v => '₹' + v + 'L' } } } }
        });
      }
    }

    function renderAlerts() {
      const title = document.getElementById('alerts-page-title');
      const markAllBtn = document.getElementById('alerts-mark-all-btn');
      const container = document.getElementById('alerts-container');
      if (!container) return;
      if (title) title.textContent = 'System Alerts';
      if (markAllBtn) markAllBtn.style.display = 'inline-flex';
      container.style.maxWidth = '800px';
      container.innerHTML = app.alerts.map(a => {
        let color = a.type === 'Critical' ? 'var(--critical)' : (a.type === 'High' ? 'var(--high)' : 'var(--accent)');
        let bg = a.type === 'Critical' ? 'var(--critical-dim)' : (a.type === 'High' ? 'var(--high-dim)' : 'var(--accent-dim)');
        let border = a.type === 'Critical' ? 'rgba(255,77,77,0.3)' : (a.type === 'High' ? 'rgba(255,176,32,0.3)' : 'rgba(0,212,170,0.3)');
        return `
          <div class="glass-card" style="padding: 16px 20px; display: flex; gap: 14px; align-items: flex-start; border-left: 3px solid ${color};">
            <span style="font-family: Outfit; font-size: 11px; font-weight: 700; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: ${bg}; color: ${color}; border: 1px solid ${border}; white-space: nowrap;">${a.type}</span>
            <div style="flex: 1;">
              <div style="font-family: Outfit; font-size: 14px; color: var(--text-1); line-height: 1.4;">${a.msg}</div>
              <div style="font-family: Outfit; font-size: 12px; color: var(--text-3); margin-top: 6px;">${a.time}</div>
            </div>
            <button class="btn btn-ghost" style="padding: 6px; color: var(--text-3); font-size: 14px; border: none;" onclick="this.parentElement.remove()">✕</button>
          </div>
        `;
      }).join('');
    }

    window.startVolunteerTask = function (taskId) {
      const task = app.volunteerTasks.find(item => item.id === taskId);
      if (!task) return;
      task.status = 'active';
      persistVolunteerTasks();
      void setFirestoreRecord('volunteerTasks', task.id, task);
      renderVolunteerDashboardPanel();
      renderMatchingNeeds();
      renderAlerts();
      showToast(`Work started for ${task.title}.`);
    };

    window.completeVolunteerTask = function (taskId) {
      const task = app.volunteerTasks.find(item => item.id === taskId);
      if (!task) return;
      task.status = 'done';
      task.completedAt = new Date().toISOString();
      persistVolunteerTasks();
      void setFirestoreRecord('volunteerTasks', task.id, task);
      const volunteer = app.volunteers.find(item => taskMatchesVolunteer(task, item));
      if (volunteer) {
        const removedAssignments = app.assignments.filter(item => {
          const sameVolunteer = String(item.volId) === String(volunteer.id);
          const sameNeed = task.needId ? String(item.needId) === String(task.needId) : true;
          return sameVolunteer && sameNeed;
        });
        app.assignments = app.assignments.filter(item => {
          const sameVolunteer = String(item.volId) === String(volunteer.id);
          const sameNeed = task.needId ? String(item.needId) === String(task.needId) : true;
          return !(sameVolunteer && sameNeed);
        });
        localStorage.setItem('impact_assignments', JSON.stringify(app.assignments));
        removedAssignments.forEach(item => {
          void deleteFirestoreRecord('assignments', item.id);
        });
      }
      renderVolunteerDashboardPanel();
      renderMatchingNeeds();
      renderAlerts();
      showToast(`Marked ${task.title} as done.`);
    };

    function taskMatchesVolunteer(task, volunteer) {
      if (!task || !volunteer) return false;
      const assigned = String(task.assignedTo || '').trim().toLowerCase();
      const volunteerName = String(volunteer.name || '').trim().toLowerCase();
      const firstAssigned = assigned.split(/\s+/)[0] || '';
      const firstVolunteer = volunteerName.split(/\s+/)[0] || '';
      return !!assigned && (
        assigned === volunteerName ||
        firstAssigned === firstVolunteer ||
        assigned.includes(volunteerName) ||
        volunteerName.includes(firstAssigned)
      );
    }

    function getVolunteerOpsSnapshot() {
      return app.volunteers.map(volunteer => {
        const volunteerAssignments = app.assignments.filter(item => String(item.volId) === String(volunteer.id));
        const latestAssignment = volunteerAssignments.slice().sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))[0] || null;
        const matchedTasks = app.volunteerTasks
          .filter(task => taskMatchesVolunteer(task, volunteer))
          .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        const activeTask = matchedTasks.find(task => task.status === 'active') || null;
        const pendingTask = matchedTasks.find(task => task.status === 'pending') || null;
        const latestTask = activeTask || pendingTask || matchedTasks[0] || null;
        const relatedNeed = latestAssignment ? app.needs.find(need => String(need.id) === String(latestAssignment.needId)) : null;
        const completedCount = matchedTasks.filter(task => task.status === 'done').length;

        let currentStatus = 'Available';
        if (activeTask) currentStatus = 'Active';
        else if (pendingTask) currentStatus = 'Assigned';

        return {
          volunteer,
          assignment: latestAssignment,
          need: relatedNeed,
          activeTask,
          pendingTask,
          latestTask,
          completedCount,
          currentStatus
        };
      });
    }

    function renderVolunteerOperationsPanel() {
      const statsGrid = document.getElementById('matching-stats-grid');
      const availableContainer = document.getElementById('available-volunteers-container');
      const assignedContainer = document.getElementById('assigned-volunteers-container');
      const activeContainer = document.getElementById('active-volunteers-container');
      if (!statsGrid || !availableContainer || !assignedContainer || !activeContainer) return;

      const snapshot = getVolunteerOpsSnapshot();
      const availableVolunteers = snapshot.filter(item => item.currentStatus === 'Available');
      const assignedVolunteers = snapshot.filter(item => item.currentStatus !== 'Available');
      const activeVolunteers = snapshot.filter(item => item.currentStatus === 'Active');
      const totalCompleted = snapshot.reduce((sum, item) => sum + item.completedCount, 0);

      const statCard = (label, value, color, note) => `
        <div class="glass-card" style="padding: 18px;">
          <div style="font-family: Outfit; font-size: 11px; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.08em;">${label}</div>
          <div style="font-family: Fraunces; font-size: 30px; color: ${color}; margin-top: 10px;">${value}</div>
          <div style="font-family: Outfit; font-size: 12px; color: var(--text-2); margin-top: 6px;">${note}</div>
        </div>
      `;

      const volunteerCard = (item, tone) => {
        const color = tone === 'available' ? 'var(--accent)' : (tone === 'active' ? 'var(--high)' : 'var(--text-1)');
        const background = tone === 'available' ? 'var(--accent-dim)' : (tone === 'active' ? 'var(--high-dim)' : 'var(--glass)');
        const assignmentLabel = item.latestTask
          ? item.latestTask.title
          : (item.need ? item.need.title : 'No active assignment');
        const workLabel = item.activeTask
          ? item.activeTask.workSummary
          : (item.pendingTask ? item.pendingTask.workSummary : (item.need ? `${item.need.category} response` : 'Ready for deployment'));
        return `
          <div class="glass-card" style="padding: 14px; border-left: 3px solid ${color};">
            <div style="display: flex; justify-content: space-between; gap: 12px; align-items: flex-start;">
              <div>
                <div style="font-family: Outfit; font-size: 14px; font-weight: 600; color: var(--text-1);">${item.volunteer.name}</div>
                <div style="font-family: Outfit; font-size: 12px; color: var(--text-2); margin-top: 4px;">📍 ${item.volunteer.state} · ${item.volunteer.skills.join(', ')}</div>
              </div>
              <span style="font-family: Outfit; font-size: 11px; font-weight: 700; text-transform: uppercase; padding: 4px 10px; border-radius: 999px; background: ${background}; color: ${color}; border: 1px solid ${color}; white-space: nowrap;">${item.currentStatus}</span>
            </div>
            <div style="margin-top: 12px;">
              <div style="font-family: Outfit; font-size: 11px; color: var(--text-3); text-transform: uppercase;">Assigned Work</div>
              <div style="font-family: Outfit; font-size: 13px; color: var(--text-1); margin-top: 4px;">${assignmentLabel}</div>
            </div>
            <div style="margin-top: 10px;">
              <div style="font-family: Outfit; font-size: 11px; color: var(--text-3); text-transform: uppercase;">Current Activity</div>
              <div style="font-family: Outfit; font-size: 13px; color: var(--text-1); margin-top: 4px;">${workLabel}</div>
            </div>
            <div style="display: flex; justify-content: space-between; gap: 10px; margin-top: 12px; font-family: Outfit; font-size: 12px; color: var(--text-2);">
              <span>Match score: <b style="color: var(--text-1);">${item.volunteer.matchScore || 0}</b></span>
              <span>Completed: <b style="color: var(--text-1);">${item.completedCount}</b></span>
            </div>
          </div>
        `;
      };

      statsGrid.innerHTML = [
        statCard('Volunteer Pool', snapshot.length, 'var(--text-1)', 'Total volunteers in the shared directory'),
        statCard('Available Now', availableVolunteers.length, 'var(--accent)', 'Ready to be assigned to new work'),
        statCard('Assigned', assignedVolunteers.length, 'var(--high)', 'Have pending or active field work'),
        statCard('Active Work', activeVolunteers.length, 'var(--critical)', 'Currently executing tasks in the field'),
        statCard('Completed Tasks', totalCompleted, 'var(--text-1)', 'Historical tasks completed by this team')
      ].join('');

      availableContainer.innerHTML = availableVolunteers.length
        ? availableVolunteers.map(item => volunteerCard(item, 'available')).join('')
        : `<div style="font-family: Outfit; font-size: 13px; color: var(--text-3);">No volunteers are currently free. Reassign an existing volunteer or wait for active work to close out.</div>`;

      assignedContainer.innerHTML = assignedVolunteers.length
        ? assignedVolunteers.map(item => volunteerCard(item, 'assigned')).join('')
        : `<div style="font-family: Outfit; font-size: 13px; color: var(--text-3);">No volunteers have active assignments yet.</div>`;

      activeContainer.innerHTML = activeVolunteers.length
        ? activeVolunteers.map(item => volunteerCard(item, 'active')).join('')
        : `<div style="font-family: Outfit; font-size: 13px; color: var(--text-3);">No volunteers are actively working in the field right now.</div>`;
    }

    function renderMatchingNeeds() {
      const container = document.getElementById('matching-needs-container');
      if (!container) return;
      const critical = app.needs.slice(0, 4);
      container.innerHTML = critical.map(n => {
        const isAssigned = app.assignments.some(a => String(a.needId) === String(n.id));
        return `
          <div class="glass-card" style="padding: 16px; cursor: pointer; transition: 0.2s; border: 1px solid ${isAssigned ? 'var(--accent)' : 'var(--glass-border) '}; opacity: ${isAssigned ? 0.8 : 1}" onmouseover="this.style.borderColor='var(--accent)'" onmouseout="this.style.borderColor='${isAssigned ? 'var(--accent)' : 'var(--glass-border)'}'" onclick="showMatches('${n.id}', '${n.state}', '${n.skills.join(',')}')">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <div class="fraunces" style="font-size: 16px; color: var(--text-1);">${n.title}</div>
              ${isAssigned ? '<span class="badge-cat" style="background:var(--accent-dim); color:var(--accent);">Assigned</span>' : ''}
            </div>
            <div style="font-family: Outfit; font-size: 13px; color: var(--text-2); margin-top: 4px;">Requires: ${n.skills.join(', ')}</div>
            <button class="btn btn-primary" style="margin-top: 12px; font-size: 12px; padding: 6px 14px; border-radius: 999px;">${isAssigned ? 'Update Assignment' : 'Find Matches &rarr;'}</button>
          </div>
        `;
      }).join('');
      renderVolunteerOperationsPanel();
    }

    window.assignVolunteer = function (volId, needId) {
      const vol = app.volunteers.find(v => v.id == volId);
      const need = app.needs.find(n => n.id == needId);
      const assignment = {
        id: `assign-${needId}-${volId}`,
        volId,
        needId,
        volunteerUid: vol?.userUid || null,
        volunteerName: vol?.name || 'Volunteer',
        status: 'assigned',
        timestamp: new Date().toISOString(),
        createdBy: app.user?.uid || null
      };

      // Remove previous assignment for this need if exists
      app.assignments = app.assignments.filter(a => a.needId !== needId && a.volId != volId);
      app.assignments.push(assignment);

      localStorage.setItem('impact_assignments', JSON.stringify(app.assignments));
      void setFirestoreRecord('assignments', assignment.id, assignment);
      createVolunteerTask({
        needId: need ? need.id : null,
        assignedVolunteerUid: vol?.userUid || null,
        assignedTo: vol ? vol.name : 'Volunteer',
        location: need ? `${need.district}, ${need.state}` : 'Field location pending',
        title: need ? need.title : 'New volunteer task',
        workSummary: need ? `Assigned by NGO coordinator for ${need.category.toLowerCase()} response` : 'Assigned by NGO coordinator',
        details: need ? `Complete field support for ${need.affected.toLocaleString('en-IN')} affected people. Skills requested: ${need.skills.join(', ')}.` : 'A coordinator has assigned a new task.',
        source: 'ngo-assignment'
      });
      showToast(`Success: ${vol.name} dispatched to address need.`, 'success');
      renderMatchingNeeds();
      document.getElementById('matching-sidebar').style.display = 'none';
    };

    window.showMatches = function (needId, state, skills) {
      document.getElementById('matching-sidebar').style.display = 'block';
      const container = document.getElementById('suggested-matches-container');

      const skillArray = skills.split(',');
      let matches = app.volunteers.map(v => {
        let sc = 50;
        if (v.state === state) sc += 20;
        v.skills.forEach(s => { if (skillArray.includes(s)) sc += 15; });
        return { ...v, calculatedScore: Math.min(99, sc) };
      }).sort((a, b) => b.calculatedScore - a.calculatedScore);

      container.innerHTML = matches.slice(0, 4).map(v => {
        const isCurrentAssign = app.assignments.some(a => a.volId == v.id && a.needId == needId);
        return `
          <div class="glass-card" style="padding: 14px; display: flex; align-items: center; justify-content: space-between; border: 1px solid ${isCurrentAssign ? 'var(--accent)' : 'var(--glass-border)'}">
            <div>
              <div style="font-family: Outfit; font-size: 14px; font-weight: 600; color: var(--text-1);">${v.name}</div>
              <div style="font-family: Outfit; font-size: 12px; color: var(--text-2); margin-top: 2px;">📍 ${v.state} · ${v.skills.join(', ')}</div>
            </div>
            <div style="display: flex; flex-direction: column; align-items: flex-end;">
              <div style="font-family: 'JetBrains Mono'; font-size: 16px; color: var(--accent); font-weight: bold;">${v.calculatedScore}%</div>
              <button class="btn ${isCurrentAssign ? 'btn-primary' : 'btn-ghost'}" style="padding: 4px 10px; font-size: 11px; margin-top: 4px; border: 1px solid var(--accent); color: ${isCurrentAssign ? '#fff' : 'var(--accent)'};" onclick="assignVolunteer('${v.id}', '${needId}')" data-admin-only="true">
                ${isCurrentAssign ? 'Assigned' : 'Assign'}
              </button>
            </div>
          </div>
        `;
      }).join('');
    };

   // 🔥 GOOGLE LOGIN
function toastGoogle() {
  const selectedRole = localStorage.getItem('role') || window.signupRole || 'Donor';
  localStorage.setItem('role', selectedRole);
  showToast("Connecting to Google...");
  userExplicitlyLoggingIn = true;

  waitForFirebaseServices()
    .then((services) => services.signInWithPopup(services.auth, services.googleProvider))
    .then(() => {
      showToast("Signed in via Google!");
    })
    .catch((error) => {
      console.error("Google Sign-In Error:", error.message);
      showToast("Google login failed ❌");
    });
}


// 🔥 EMAIL LOGIN
function validateSignIn() {
  const mail = document.getElementById('si-email').value;
  const pass = document.getElementById('si-pass').value;

  if (!mail || !pass) {
    showToast("Please enter both email and password.");
    return;
  }

  const selectedRole = localStorage.getItem('role') || window.signupRole || 'Donor';
  localStorage.setItem('role', selectedRole);
  showToast("Authenticating...");
  userExplicitlyLoggingIn = true;

  waitForFirebaseServices()
    .then((services) => services.signInWithEmailAndPassword(services.auth, mail, pass))
    .then(() => {
      showToast("Welcome back!");
    })
    .catch((error) => {
      console.error("Login failed:", error.message);
      showToast("Invalid email or password ❌");
    });
}


// 🔥 SIGNUP
function validateSignUp() {
  const name = document.getElementById('su-name').value;
  const mail = document.getElementById('su-email').value;
  const pass = document.getElementById('su-pass').value;

  if (!name || !mail || !pass) {
    showToast("Please fill all fields.");
    return;
  }

  const selectedRole = localStorage.getItem('role') || window.signupRole || 'Donor';
  localStorage.setItem('role', selectedRole);
  showToast("Creating account...");
  userExplicitlyLoggingIn = true;

  let createdUser = null;

  waitForFirebaseServices()
    .then((services) => {
      return services.createUserWithEmailAndPassword(services.auth, mail, pass)
        .then((userCredential) => {
          createdUser = userCredential.user;
          return services.updateProfile(userCredential.user, { displayName: name });
        })
        .then(() => saveUserProfile(createdUser, selectedRole));
    })
    .then(() => {
      showToast("Account created!");
    })
    .catch((error) => {
      console.error("Signup failed:", error.message);
      showToast("Signup failed ❌");
    });
}

    function launchApp() {
      if (!app.user) return;
      closeModal();
      userExplicitlyLoggingIn = false;
      const mainContent = document.getElementById('main-content');
      const shell = document.getElementById('app-shell');
      if (mainContent) mainContent.style.display = 'none';
      if (shell) shell.style.display = 'block';
      syncRoleBasedNavigation();
      syncDashboardRoleActions();

      document.getElementById('header-user-name').textContent = app.user.name;
      const hour = new Date().getHours();
      const greeting = hour < 12 ? 'Good morning' : (hour < 17 ? 'Good afternoon' : 'Good evening');
      document.getElementById('welcome-msg').textContent = `${greeting}, ${app.user.name} 👋`;

      navTo('dashboard');
      startAlertSimulator();
    }

    window.toastGoogle = toastGoogle;
    window.validateSignIn = validateSignIn;
    window.validateSignUp = validateSignUp;
    window.launchApp = launchApp;
    window.logoutApp = logoutApp;

    // Page titles map
    const pageTitles = {
      'dashboard': 'Dashboard',
      'needs': 'Urgent Needs',
      'nation-status': 'Nation Status',
      'charts': 'Charts & Analytics',
      'heatmap': 'Geographic Heatmap',
      'upload': 'Upload Data',
      'alerts': 'Alerts',
      'volunteer-matching': 'Volunteer Matching',
      'reports': 'Reports & Export',
      'blog': 'Blog & Awareness',
      'leaderboard': 'Leaderboard',
      'faq': 'FAQ',
      'donor-portal': 'Donor Portal',
      'survey-builder': 'Survey Builder',
      'settings': 'Settings'
    };

    function updateTopbarTitle(pageId) {
      document.title = `${pageTitles[pageId] || 'ImpactAtlas'} | Community Intelligence`;
    }

    function navTo(pageId) {
      const adminLinks = ['volunteer-matching', 'survey-builder', 'settings'];
      if (app.user && !isNgoAdmin() && adminLinks.includes(pageId)) {
        pageId = 'dashboard';
      }

      // Hide all pages
      document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
      // Deactivate links
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

      // Show target
      const target = document.getElementById('page-' + pageId);
      if (target) target.style.display = 'block';

      const activeLink = document.querySelector(`.nav-link[data-page="${pageId}"]`);
      if (activeLink) activeLink.classList.add('active');

      app.currentPage = pageId;
      updateTopbarTitle(pageId);
      window.scrollTo(0, 0);

      // --- ROLE RESTRICTIONS & STYLE RESET ---
      // Reset all buttons to default state first before applying restrictions
      document.querySelectorAll('.btn-primary, .btn-ghost').forEach(b => {
        b.style.opacity = '1';
        b.style.pointerEvents = 'auto';
        b.title = '';
      });

      if (app.user && !isNgoAdmin()) {
        // Scope selection within current page container
        const pageContainer = document.getElementById('page-' + pageId);
        if (pageContainer) {
          pageContainer.querySelectorAll('.btn-primary, .btn-ghost').forEach(b => {
            // Precise attribute-based selection or text-based fallback
            const matchesAdminAction = b.getAttribute('data-admin-only') === 'true'
              || b.textContent.includes('Assign')
              || (pageId !== 'upload' && b.textContent.includes('Submit'))
              || b.textContent.includes('Publish');
            if (matchesAdminAction) {
              b.style.opacity = '0.5';
              b.style.pointerEvents = 'none';
              b.title = 'Available for NGO Administrators only';
            }
          });
        }
      }

      setTimeout(() => {
        if (pageId === 'dashboard') {
          syncDashboardRoleActions();
          renderNeedsCards();
          animateCountersDashboard();
          initDashCharts();
        } else if (pageId === 'needs') {
          renderNeeds();
        } else if (pageId === 'nation-status') {
          renderStateGrid();
        } else if (pageId === 'charts') {
          initAdvancedCharts();
        } else if (pageId === 'alerts') {
          renderAlerts();
        } else if (pageId === 'volunteer-matching') {
          if (isNgoAdmin()) {
            renderMatchingNeeds();
          }
        } else if (pageId === 'heatmap') {
          renderHeatmap();
        } else if (pageId === 'upload') {
          initUploadPage();
        } else if (pageId === 'reports') {
          generateAINarrative();
        } else if (pageId === 'blog') {
          if (typeof renderBlog === 'function') renderBlog('Necessities');
        } else if (pageId === 'leaderboard') {
          if (typeof renderLeaderboard === 'function') renderLeaderboard('donors');
        } else if (pageId === 'donor-portal') {
          if (typeof renderDonorPortal === 'function') renderDonorPortal();
        } else if (pageId === 'survey-builder') {
          if (typeof initSurveyBuilder === 'function') initSurveyBuilder();
        } else if (pageId === 'faq') {
          if (typeof renderFAQ === 'function') renderFAQ();
        } else if (pageId === 'settings') {
          if (typeof showSettingsTab === 'function') showSettingsTab('organisation');
        }
      }, 50);
    }

    function logoutApp() {
      userExplicitlyLoggingIn = false;
      if (app.alertIntervalID) {
        clearInterval(app.alertIntervalID);
        app.alertIntervalID = null;
      }
      const currentAuth = window.firebaseServices?.auth;
      if (!currentAuth) {
        app.user = null;
        app.currentPage = null;
        document.getElementById('app-shell').style.display = 'none';
        document.getElementById('main-content').style.display = 'block';
        showToast("Logged out successfully.");
        window.history.replaceState(null, '', window.location.pathname);
        return;
      }
      const signOutFn = window._firebaseSignOut || (() => Promise.resolve());
      signOutFn(currentAuth).then(() => {
        app.user = null;
        app.currentPage = null;
        document.getElementById('app-shell').style.display = 'none';
        document.getElementById('main-content').style.display = 'block';
        showToast("Logged out successfully.");
        window.history.replaceState(null, '', window.location.pathname);
      }).catch((error) => {
        showToast(`Error signing out: ${error.message}`);
      });
    }

    function renderNeedsCards() {
      const grid = document.getElementById('top-needs-grid');
      if (!grid) return;
      const critical = app.needs.filter(n => n.featured).slice(0, 3);
      grid.innerHTML = critical.map(needCard).join('');

      // Animate progress bars
      setTimeout(() => {
        grid.querySelectorAll('.prog-fill').forEach(el => {
          el.style.width = el.getAttribute('data-pct') + '%';
        });
      }, 100);
    }

    function animateCountersDashboard() {
      document.getElementById('welcome-critical-count').innerText = "3";
      const easeOutQuint = t => 1 - Math.pow(1 - t, 5);
      const targets = [{ id: 'ctr1', val: 1200000, suf: 'L+', fmt: (v) => (v / 100000).toFixed(0) }, { id: 'ctr2', val: 43 }, { id: 'ctr3', val: 182 }, { id: 'ctr4', val: 48000000, pfx: '₹', suf: 'Cr', fmt: (v) => (v / 10000000).toFixed(1) }, { id: 'ctr5', val: 28 }];

      targets.forEach((t, i) => {
        const el = document.getElementById(t.id);
        if (!el) return;
        setTimeout(() => {
          let start = null;
          const step = timestamp => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / 2000, 1);
            const value = Math.floor(easeOutQuint(progress) * t.val);
            if (t.fmt) {
              el.innerText = (t.pfx || '') + t.fmt(value) + (t.suf || '');
            } else {
              el.innerText = value;
            }
            if (progress < 1) window.requestAnimationFrame(step);
          };
          window.requestAnimationFrame(step);
        }, i * 150);
      });
    }

    let dashDonutChart, dashLineChart;
    function initDashCharts() {
      if (dashDonutChart) dashDonutChart.destroy();
      if (dashLineChart) dashLineChart.destroy();
      if (typeof Chart === 'undefined') return;

      Chart.defaults.color = 'rgba(255,255,255,0.6)';
      Chart.defaults.font.family = 'Outfit';

      const ctxD = document.getElementById('dash-donut');
      if (ctxD) {
        dashDonutChart = new Chart(ctxD, {
          type: 'doughnut',
          data: {
            labels: ['Food', 'Medical', 'Shelter', 'Water', 'Education', 'Disaster'],
            datasets: [{
              data: [28, 22, 18, 14, 10, 8],
              backgroundColor: ['rgba(0,212,170,0.7)', 'rgba(255,176,32,0.7)', 'rgba(255,77,77,0.7)', 'rgba(74,144,217,0.7)', 'rgba(168,85,247,0.7)', 'rgba(249,115,22,0.7)'],
              borderColor: 'rgba(255,255,255,0.1)',
              borderWidth: 1
            }]
          },
          options: {
            plugins: {
              legend: { position: 'bottom', labels: { color: 'rgba(255,255,255,0.6)', font: { family: 'Outfit', size: 11 } } },
              tooltip: { backgroundColor: 'rgba(15,19,24,0.9)', titleColor: 'rgba(255,255,255,0.9)', bodyColor: 'rgba(255,255,255,0.6)', borderColor: 'rgba(255,255,255,0.12)', borderWidth: 1 }
            },
            cutout: '70%',
            maintainAspectRatio: false
          }
        });
      }

      const ctxL = document.getElementById('dash-line');
      if (ctxL) {
        dashLineChart = new Chart(ctxL, {
          type: 'line',
          data: {
            labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
            datasets: [{
              data: [24, 31, 28, 42, 38, 48],
              borderColor: '#00D4AA',
              backgroundColor: 'rgba(0,212,170,0.08)',
              fill: true,
              tension: 0.4,
              pointBackgroundColor: '#00D4AA',
              pointBorderWidth: 0,
              pointRadius: 4
            }]
          },
          options: {
            scales: {
              x: { grid: { color: 'rgba(255,255,255,0.06)' }, ticks: { color: 'rgba(255,255,255,0.4)' } },
              y: { grid: { color: 'rgba(255,255,255,0.06)' }, ticks: { color: 'rgba(255,255,255,0.4)', callback: function (v) { return '₹' + v + 'L'; } } }
            },
            plugins: {
              legend: { display: false },
              tooltip: { backgroundColor: 'rgba(15,19,24,0.9)', titleColor: 'rgba(255,255,255,0.9)', bodyColor: 'rgba(255,255,255,0.6)', borderColor: 'rgba(255,255,255,0.12)', borderWidth: 1 }
            },
            maintainAspectRatio: false
          }
        });
      }
    }


    function formatReportTimestamp(date = new Date()) {
      return date.toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }

    function getReportSnapshot() {
      const now = new Date();
      const totalAffected = app.needs.reduce((sum, need) => sum + Number(need.affected || 0), 0);
      const totalNeeds = app.needs.length;
      const criticalNeeds = app.needs.filter(need => need.severity === 'Critical');
      const fundedAverage = totalNeeds
        ? Math.round(app.needs.reduce((sum, need) => sum + Number(need.pctFunded || 0), 0) / totalNeeds)
        : 0;
      const topState = [...app.states].sort((a, b) => Number(b.activeNeeds || 0) - Number(a.activeNeeds || 0))[0] || null;
      const categorySummary = app.needs.reduce((acc, need) => {
        const existing = acc[need.category] || { category: need.category, cases: 0, affected: 0, avgFunding: 0 };
        existing.cases += 1;
        existing.affected += Number(need.affected || 0);
        existing.avgFunding += Number(need.pctFunded || 0);
        acc[need.category] = existing;
        return acc;
      }, {});
      const categories = Object.values(categorySummary)
        .map(entry => ({
          ...entry,
          avgFunding: Math.round(entry.avgFunding / entry.cases)
        }))
        .sort((a, b) => b.cases - a.cases);

      return {
        generatedAt: now,
        generatedAtLabel: formatReportTimestamp(now),
        totalNeeds,
        criticalCount: criticalNeeds.length,
        totalAffected,
        fundedAverage,
        topState,
        totalVolunteers: app.volunteers.length,
        totalAssignments: app.assignments.length,
        totalBookings: app.bookings.length,
        openAssignments: Math.max(totalNeeds - app.assignments.length, 0),
        categories,
        criticalNeeds: criticalNeeds
          .slice()
          .sort((a, b) => Number(a.hoursAgo || 0) - Number(b.hoursAgo || 0))
      };
    }

    function buildAINarrativeMarkup(snapshot) {
      const topStateLabel = snapshot.topState ? snapshot.topState.name : 'the highest-demand zone';
      const topStateNeeds = snapshot.topState ? snapshot.topState.activeNeeds : snapshot.criticalCount;
      const leadingCategory = snapshot.categories[0];
      const recommendationCount = Math.min(
        12,
        Math.max(3, snapshot.criticalCount * 2 + Math.ceil(snapshot.openAssignments / 2))
      );
      return `
        <div class="reveal visible" style="animation: fadeInUp 0.8s ease forwards;">
          <p style="margin-bottom: 20px;">
            <b>Strategic Overview:</b> As of ${snapshot.generatedAtLabel}, the platform is tracking <span style="color:var(--critical)">${snapshot.criticalCount} critical crises</span> across ${snapshot.totalNeeds} active needs, with an estimated <span style="color:var(--accent)">${snapshot.totalAffected.toLocaleString('en-IN')}</span> people affected.
          </p>
          <p style="margin-bottom: 20px;">
            <b>Geographic Hotspots:</b> <span style="color:var(--accent)">${topStateLabel}</span> currently leads with ${topStateNeeds} active needs. Volunteer coverage stands at ${snapshot.totalAssignments}/${snapshot.totalNeeds} mapped assignments, leaving ${snapshot.openAssignments} needs still awaiting fresh deployment decisions.
          </p>
          <p style="margin-bottom: 20px;">
            <b>Impact Metrics:</b> Average funding progress across open needs is <span style="color:var(--accent)">${snapshot.fundedAverage}%</span>. ${leadingCategory ? `"${leadingCategory.category}" is the heaviest demand category right now with ${leadingCategory.cases} active cases affecting ${leadingCategory.affected.toLocaleString('en-IN')} people.` : 'Category-level demand will appear here as needs are added.'}
          </p>
          <div class="accent-glass" style="padding: 16px; border-radius: 12px; border-left: 4px solid var(--accent);">
            <span style="font-weight: 600; color:var(--text-1);">AI Recommendation:</span> Prioritize the next ${recommendationCount} volunteer reassignments toward ${topStateLabel}, and package donor updates around the ${snapshot.criticalCount} most urgent needs so funders receive the latest field picture.
          </div>
        </div>
      `;
    }

    function buildAINarrativeText(snapshot) {
      const topStateLabel = snapshot.topState ? snapshot.topState.name : 'the highest-demand zone';
      const topStateNeeds = snapshot.topState ? snapshot.topState.activeNeeds : snapshot.criticalCount;
      const leadingCategory = snapshot.categories[0];
      const recommendationCount = Math.min(
        12,
        Math.max(3, snapshot.criticalCount * 2 + Math.ceil(snapshot.openAssignments / 2))
      );
      return [
        `Strategic Overview: As of ${snapshot.generatedAtLabel}, the platform is tracking ${snapshot.criticalCount} critical crises across ${snapshot.totalNeeds} active needs, with an estimated ${snapshot.totalAffected.toLocaleString('en-IN')} people affected.`,
        `Geographic Hotspots: ${topStateLabel} currently leads with ${topStateNeeds} active needs. Volunteer coverage stands at ${snapshot.totalAssignments}/${snapshot.totalNeeds} mapped assignments, leaving ${snapshot.openAssignments} needs still awaiting fresh deployment decisions.`,
        `Impact Metrics: Average funding progress across open needs is ${snapshot.fundedAverage}%. ${leadingCategory ? `"${leadingCategory.category}" is the heaviest demand category right now with ${leadingCategory.cases} active cases affecting ${leadingCategory.affected.toLocaleString('en-IN')} people.` : 'Category-level demand will appear here as needs are added.'}`,
        `AI Recommendation: Prioritize the next ${recommendationCount} volunteer reassignments toward ${topStateLabel}, and package donor updates around the ${snapshot.criticalCount} most urgent needs so funders receive the latest field picture.`
      ].join('\n\n');
    }

    function updateReportTimestamp(snapshot) {
      const footer = document.getElementById('ai-report-generated-at');
      if (footer) footer.textContent = `Auto-generated by ImpactAtlas AI · ${snapshot.generatedAtLabel}`;
    }

    function generateReportFileName(source) {
      const label = source || 'report';
      const stamp = new Date().toISOString().replace(/[:.]/g, '-');
      return `impactatlas-${label}-${stamp}.pdf`;
    }

    function downloadTextFallback(snapshot, source) {
      const lines = [
        'ImpactAtlas Impact Report',
        `Generated: ${snapshot.generatedAtLabel}`,
        `Source: ${source}`,
        '',
        buildAINarrativeText(snapshot),
        '',
        'Critical Needs',
        ...snapshot.criticalNeeds.map((need, index) => `${index + 1}. ${need.title} | ${need.state} | ${need.category} | ${need.pctFunded}% funded | ${need.affected.toLocaleString('en-IN')} affected`),
        '',
        'Donor Bookings',
        `${snapshot.totalBookings} confirmed donation sessions`,
        '',
        'Volunteer Coverage',
        `${snapshot.totalVolunteers} volunteers in directory | ${snapshot.totalAssignments} active assignments`
      ].join('\n');
      const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = generateReportFileName(source).replace(/\.pdf$/, '.txt');
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      showToast('PDF library unavailable, downloaded a text report instead.');
    }

    function exportImpactReport(source) {
      const snapshot = getReportSnapshot();
      app.lastNarrativeGeneratedAt = snapshot.generatedAt.toISOString();
      updateReportTimestamp(snapshot);

      if (!window.jspdf || !window.jspdf.jsPDF) {
        downloadTextFallback(snapshot, source || 'report');
        return;
      }

      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ unit: 'pt', format: 'a4' });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 48;
      const contentWidth = pageWidth - margin * 2;
      let y = margin;

      const ensureSpace = (heightNeeded = 18) => {
        if (y + heightNeeded <= pageHeight - margin) return;
        pdf.addPage();
        y = margin;
      };

      const addWrappedText = (text, fontSize = 11, color = [44, 52, 64], extraGap = 10) => {
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(fontSize);
        pdf.setTextColor(...color);
        const lines = pdf.splitTextToSize(text, contentWidth);
        const blockHeight = lines.length * (fontSize + 4);
        ensureSpace(blockHeight + extraGap);
        pdf.text(lines, margin, y);
        y += blockHeight + extraGap;
      };

      pdf.setFillColor(8, 17, 25);
      pdf.rect(0, 0, pageWidth, 118, 'F');
      pdf.setTextColor(255, 255, 255);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(24);
      pdf.text('ImpactAtlas Impact Report', margin, 54);
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(11);
      pdf.text(`Generated ${snapshot.generatedAtLabel}`, margin, 76);
      pdf.text(`Source: ${source || 'platform'}`, margin, 92);
      y = 150;

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(16);
      pdf.setTextColor(12, 17, 23);
      pdf.text('Live Snapshot', margin, y);
      y += 22;

      const cards = [
        `Active needs: ${snapshot.totalNeeds}`,
        `Critical crises: ${snapshot.criticalCount}`,
        `People affected: ${snapshot.totalAffected.toLocaleString('en-IN')}`,
        `Assignments: ${snapshot.totalAssignments}`,
        `Volunteers: ${snapshot.totalVolunteers}`,
        `Donor bookings: ${snapshot.totalBookings}`
      ];
      cards.forEach((item, index) => {
        const col = index % 2;
        const row = Math.floor(index / 2);
        const boxWidth = (contentWidth - 12) / 2;
        const x = margin + col * (boxWidth + 12);
        const boxY = y + row * 62;
        if (index === 0) ensureSpace(3 * 62 + 12);
        pdf.setFillColor(242, 247, 247);
        pdf.roundedRect(x, boxY, boxWidth, 50, 10, 10, 'F');
        pdf.setTextColor(0, 102, 87);
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(12);
        pdf.text(item, x + 14, boxY + 29);
      });
      y += Math.ceil(cards.length / 2) * 62 + 8;

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(16);
      pdf.setTextColor(12, 17, 23);
      ensureSpace(30);
      pdf.text('AI Narrative', margin, y);
      y += 22;
      addWrappedText(buildAINarrativeText(snapshot), 11, [44, 52, 64], 18);

      ensureSpace(30);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(16);
      pdf.setTextColor(12, 17, 23);
      pdf.text('Priority Needs', margin, y);
      y += 20;
      if (!snapshot.criticalNeeds.length) {
        addWrappedText('No critical needs are currently active.', 11, [44, 52, 64], 10);
      } else {
        snapshot.criticalNeeds.forEach((need, index) => {
          addWrappedText(
            `${index + 1}. ${need.title} | ${need.state} | ${need.category} | ${need.pctFunded}% funded | ${need.affected.toLocaleString('en-IN')} affected | reported ${need.hoursAgo}h ago`,
            10,
            [44, 52, 64],
            8
          );
        });
      }

      ensureSpace(30);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(16);
      pdf.setTextColor(12, 17, 23);
      pdf.text('Category Breakdown', margin, y);
      y += 20;
      snapshot.categories.forEach(category => {
        addWrappedText(
          `${category.category}: ${category.cases} active needs | ${category.affected.toLocaleString('en-IN')} affected | ${category.avgFunding}% average funding`,
          10,
          [44, 52, 64],
          8
        );
      });

      ensureSpace(30);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(16);
      pdf.setTextColor(12, 17, 23);
      pdf.text('Operational Summary', margin, y);
      y += 20;
      addWrappedText(
        `Volunteer directory size: ${snapshot.totalVolunteers}. Active assignments: ${snapshot.totalAssignments}. Unassigned open needs: ${snapshot.openAssignments}. Confirmed donor sessions: ${snapshot.totalBookings}.`,
        10,
        [44, 52, 64],
        8
      );

      const pageCount = pdf.internal.getNumberOfPages();
      for (let page = 1; page <= pageCount; page += 1) {
        pdf.setPage(page);
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(9);
        pdf.setTextColor(120, 130, 140);
        pdf.text(`ImpactAtlas · Live export · Page ${page} of ${pageCount}`, margin, pageHeight - 22);
      }

      pdf.save(generateReportFileName(source || 'report'));
      showToast('Impact report downloaded with the latest live data.');
    }

    // --- REPORTS (AI NARRATIVE) ---
    function generateAINarrative() {
      const container = document.getElementById('ai-report-content');
      if (!container) return;

      // Simulate analysis delay
      container.innerHTML = `
        <div class="flex-col items-center justify-center" style="height: 300px; color: var(--text-3);">
          <div class="spinner" style="width: 40px; height: 40px; border: 3px solid var(--glass-border); border-top-color: var(--accent); border-radius: 50%; animation: spin 1s linear infinite; margin-bottom: 16px;"></div>
          Analyzing community data pulses...
        </div>
      `;

      setTimeout(() => {
        const snapshot = getReportSnapshot();
        app.lastNarrativeGeneratedAt = snapshot.generatedAt.toISOString();
        updateReportTimestamp(snapshot);
        container.innerHTML = buildAINarrativeMarkup(snapshot);
      }, 1500);
    }

    // --- UPLOAD & OCR ---
    const uploadManager = {
      initialized: false,
      uploadState: 'idle',
      batchQueue: [],
      currentIndex: -1,
      currentReviewId: null,
      duplicateAction: 'different',
      reviewRecord: null,
      cameraStream: null,
      speechRecognition: null,
      mediaRecorder: null,
      mediaChunks: [],
      typedDraft: ''
    };

    function setUploadState(state) {
      uploadManager.uploadState = state;
      const sections = {
        idle: ['upload-state-idle'],
        queued: ['upload-state-idle', 'upload-batch-panel'],
        processing: ['upload-state-processing', 'upload-batch-panel'],
        review: ['upload-state-idle', 'upload-batch-panel', 'upload-review-panel'],
        confirmed: ['upload-confirmed-panel', 'upload-batch-panel'],
        camera: ['upload-state-camera'],
        voice: ['upload-state-voice'],
        typing: ['upload-state-typing']
      };

      ['upload-state-idle', 'upload-state-camera', 'upload-state-processing', 'upload-state-voice', 'upload-state-typing', 'upload-batch-panel', 'upload-review-panel', 'upload-confirmed-panel'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
      });

      (sections[state] || ['upload-state-idle']).forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = (id === 'upload-batch-panel' || id === 'upload-review-panel' || id === 'upload-confirmed-panel') ? 'block' : '';
      });

      const count = document.getElementById('upload-file-count');
      if (count) {
        const ready = uploadManager.batchQueue.filter(item => item.status !== 'discarded').length;
        count.style.display = ready > 1 ? 'inline-flex' : 'none';
        count.textContent = `${ready} files ready to process`;
      }
    }

    function initUploadPage() {
      if (uploadManager.initialized) return;
      uploadManager.initialized = true;

      const dropZone = document.getElementById('drop-zone');
      if (!dropZone) return;

      ['dragenter', 'dragover'].forEach(type => {
        dropZone.addEventListener(type, event => {
          event.preventDefault();
          dropZone.style.borderColor = 'var(--accent)';
          dropZone.style.boxShadow = '0 0 0 1px rgba(0,212,170,0.3)';
        });
      });

      ['dragleave', 'drop'].forEach(type => {
        dropZone.addEventListener(type, event => {
          event.preventDefault();
          if (type === 'drop') {
            enqueueUploadFiles(event.dataTransfer.files);
          }
          dropZone.style.borderColor = 'rgba(255,255,255,0.1)';
          dropZone.style.boxShadow = 'none';
        });
      });

      dropZone.querySelectorAll('button, input, select, textarea, video').forEach(el => {
        el.addEventListener('click', event => event.stopPropagation());
      });

      setUploadState('idle');
      const typedDraft = document.getElementById('typed-report-input');
      if (typedDraft && !typedDraft.dataset.bound) {
        typedDraft.addEventListener('input', event => {
          uploadManager.typedDraft = event.target.value;
        });
        typedDraft.dataset.bound = 'true';
      }
      renderBatchQueue();
    }

    function bytesToSize(bytes) {
      if (!bytes) return '0 B';
      const units = ['B', 'KB', 'MB', 'GB'];
      const value = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
      return `${(bytes / Math.pow(1024, value)).toFixed(value === 0 ? 0 : 1)} ${units[value]}`;
    }

    function createQueueItem(file, sourceType) {
      return {
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        file,
        sourceType: sourceType || 'file',
        status: 'pending',
        result: null,
        duplicateOf: null
      };
    }

    window.enqueueUploadFiles = function (files, sourceType) {
      const list = Array.from(files || []);
      if (!list.length) return;

      list.forEach(file => {
        const existing = uploadManager.batchQueue.find(item => item.file && file && item.file.name === file.name && item.file.size === file.size && item.file.lastModified === file.lastModified);
        const queueItem = createQueueItem(file, sourceType || 'file');
        if (existing) {
          queueItem.status = 'duplicate';
          queueItem.duplicateOf = existing.id;
        }
        uploadManager.batchQueue.push(queueItem);
      });

      const fileInput = document.getElementById('file-input');
      if (fileInput) fileInput.value = '';
      const fallbackInput = document.getElementById('camera-fallback-input');
      if (fallbackInput) fallbackInput.value = '';

      renderBatchQueue();
      setUploadState('queued');
    };

    function renderBatchQueue() {
      const rows = document.getElementById('batch-rows');
      const progressText = document.getElementById('batch-progress-text');
      const progressBar = document.getElementById('batch-overall-progress');
      if (!rows) return;

      const activeItems = uploadManager.batchQueue.filter(item => item.status !== 'discarded');
      const doneCount = activeItems.filter(item => item.status === 'done').length;
      const processingIndex = uploadManager.currentIndex >= 0 ? uploadManager.currentIndex + 1 : 0;

      if (progressText) {
        progressText.textContent = activeItems.length
          ? `Processing ${Math.min(processingIndex, activeItems.length)} of ${activeItems.length} files`
          : '0 files queued';
      }

      if (progressBar) {
        progressBar.style.width = activeItems.length ? `${(doneCount / activeItems.length) * 100}%` : '0%';
      }

      rows.innerHTML = activeItems.length ? activeItems.map(item => {
        const badgeColor = item.status === 'done' ? 'var(--accent)' : item.status === 'processing' ? 'var(--high)' : item.status === 'error' ? 'var(--critical)' : item.status === 'duplicate' ? 'var(--high)' : 'var(--text-3)';
        const badgeBg = item.status === 'done' ? 'var(--accent-dim)' : item.status === 'processing' ? 'var(--high-dim)' : item.status === 'error' ? 'var(--critical-dim)' : 'var(--glass)';
        return `
          <div class="glass-card" style="padding:14px 16px; border-radius:14px;">
            <div style="display:flex; justify-content:space-between; gap:16px; align-items:flex-start; flex-wrap:wrap;">
              <div style="min-width:0;">
                <div style="font-family:Outfit; font-size:14px; color:var(--text-1); font-weight:600; word-break:break-word;">${item.file && item.file.name ? item.file.name : item.sourceType}</div>
                <div style="font-family:Outfit; font-size:12px; color:var(--text-3); margin-top:4px;">${item.file && item.file.size ? bytesToSize(item.file.size) : item.sourceType}</div>
              </div>
              <div style="display:flex; gap:8px; align-items:center;">
                <span class="pill" style="margin:0; color:${badgeColor}; border-color:${badgeColor}; background:${badgeBg};">${item.status}</span>
                <button type="button" class="btn btn-ghost btn-sm" onclick="removeUploadQueueItem('${item.id}')">Remove</button>
              </div>
            </div>
            ${item.result ? `
              <div style="margin-top:12px; padding-top:12px; border-top:1px solid var(--glass-border); font-family:Outfit; font-size:12px; color:var(--text-2);">
                ${item.result.fields ? `${item.result.fields.resource_required || 'Unknown resource'} · ${item.result.fields.target_state || 'Unknown state'} · ${item.result.fields.category || 'Other'}` : (item.result.error || 'Ready')}
              </div>
            ` : ''}
          </div>
        `;
      }).join('') : '<div style="font-family:Outfit; font-size:13px; color:var(--text-3);">No files queued yet.</div>';
    }

    window.removeUploadQueueItem = function (id) {
      uploadManager.batchQueue = uploadManager.batchQueue.filter(item => item.id !== id);
      renderBatchQueue();
      setUploadState(uploadManager.batchQueue.length ? 'queued' : 'idle');
    };

    window.clearUploadQueue = function () {
      uploadManager.batchQueue = [];
      uploadManager.currentIndex = -1;
      uploadManager.currentReviewId = null;
      uploadManager.reviewRecord = null;
      renderBatchQueue();
      setUploadState('idle');
    };

    function updateProcessingStatus(step, detail) {
      const status = document.getElementById('ocr-status');
      const label = document.getElementById('upload-progress-label');
      const bar = document.getElementById('upload-progress-bar');
      const widths = {
        'Running OCR...': '22%',
        'Normalizing transcript...': '38%',
        'Translating...': '54%',
        'Extracting fields...': '76%',
        'Checking duplicates...': '92%'
      };
      if (status) status.textContent = step;
      if (label) label.textContent = detail || '';
      if (bar) bar.style.width = widths[step] || '12%';
    }

    async function fileToDataURL(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }

    async function preprocessImageForOCR(file) {
      const dataUrl = await fileToDataURL(file);
      const image = new Image();
      image.src = dataUrl;
      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = reject;
      });

      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(image, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
        const contrasted = avg > 140 ? 255 : avg > 90 ? 180 : 28;
        data[i] = contrasted;
        data[i + 1] = contrasted;
        data[i + 2] = contrasted;
      }
      ctx.putImageData(imageData, 0, 0);
      return canvas;
    }

    async function runTesseractOCR(file) {
      const worker = await Tesseract.createWorker('eng+hin+ben+mar+tam+tel+kan+mal+guj+pan+ori+urd');
      try {
        const target = file.type && file.type.startsWith('image/') ? await preprocessImageForOCR(file) : file;
        const { data } = await worker.recognize(target);
        return data.text || '';
      } finally {
        await worker.terminate();
      }
    }

    function normalizeIndicDigits(text) {
      const digitMap = {
        '०': '0', '१': '1', '२': '2', '३': '3', '४': '4', '५': '5', '६': '6', '७': '7', '८': '8', '९': '9',
        '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4', '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9',
        '૦': '0', '૧': '1', '૨': '2', '૩': '3', '૪': '4', '૫': '5', '૬': '6', '૭': '7', '૮': '8', '૯': '9',
        '०': '0', '१': '1', '२': '2', '३': '3', '४': '4', '५': '5', '६': '6', '७': '7', '८': '8', '९': '9'
      };
      return String(text || '').replace(/[०-९০-৯૦-૯]/g, digit => digitMap[digit] || digit);
    }

    const stateAliasMap = {
      'andhra pradesh': ['andhra pradesh', 'आंध्र प्रदेश', 'ఆంధ్ర ప్రదేశ్'],
      'assam': ['assam', 'অসম', 'আসাম', 'असम'],
      'bihar': ['bihar', 'बिहार', 'বিহার'],
      'chhattisgarh': ['chhattisgarh', 'छत्तीसगढ़', 'छत्तीसगढ़', 'ছত্তীসগढ़'],
      'delhi': ['delhi', 'नई दिल्ली', 'दिल्ली', 'দিল্লি'],
      'gujarat': ['gujarat', 'गुजरात', 'ગુજરાત'],
      'haryana': ['haryana', 'हरियाणा', 'হরিয়ানা'],
      'himachal pradesh': ['himachal pradesh', 'हिमाचल प्रदेश'],
      'jharkhand': ['jharkhand', 'झारखंड', 'झारखण्ड'],
      'karnataka': ['karnataka', 'कर्नाटक', 'ಕರ್ನಾಟಕ'],
      'kerala': ['kerala', 'केरल', 'കേരളം'],
      'madhya pradesh': ['madhya pradesh', 'मध्य प्रदेश', 'মধ্য প্রদেশ'],
      'maharashtra': ['maharashtra', 'महाराष्ट्र', 'মহারাষ্ট্র'],
      'odisha': ['odisha', 'orissa', 'ओडिशा', 'उड़ीसा', 'ଓଡ଼ିଶା'],
      'punjab': ['punjab', 'पंजाब', 'ਪੰਜਾਬ'],
      'rajasthan': ['rajasthan', 'राजस्थान', 'রাজস্থান'],
      'tamil nadu': ['tamil nadu', 'तमिल नाडु', 'தமிழ்நாடு'],
      'telangana': ['telangana', 'तेलंगाना', 'తెలంగాణ'],
      'uttar pradesh': ['uttar pradesh', 'उत्तर प्रदेश', 'উত্তর প্রদেশ'],
      'uttarakhand': ['uttarakhand', 'उत्तराखंड', 'उत्तराखण्ड'],
      'west bengal': ['west bengal', 'पश्चिम बंगाल', 'পশ্চিমবঙ্গ', 'bangal', 'bengal']
    };

    function findIndianState(text) {
      const lowered = normalizeIndicDigits(text).toLowerCase();
      const entries = Object.entries(stateAliasMap);
      for (let i = 0; i < entries.length; i += 1) {
        const [canonical, aliases] = entries[i];
        if (aliases.some(alias => lowered.includes(alias.toLowerCase()))) {
          return canonical.split(' ').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
        }
      }
      return null;
    }

    function inferQuantityFromText(text) {
      const normalized = normalizeIndicDigits(text).toLowerCase();
      const quantityMatch = normalized.match(/(\d+(?:\.\d+)?)\s*(kg|kgs|kit|kits|litres|liters|liter|litre|l|packets|packet|units|unit|families|family|people|persons|beds|bed|blankets|blanket|tarpaulins|tarpaulin|meals|meal|bottles|bottle|boxes|box|dozens|dozen|किट|किलो|लीटर|लिटर|परिवार|लोग|बेड|কম্বল|লিটার|কিট|ବ୍ଲାଙ୍କେଟ୍|ଲିଟର|కిట్లు|లీటర్లు|போர்வைகள்|லிட்டர்|ಕಿಟ್|ಲೀಟರ್)?/i);
      if (!quantityMatch) return null;
      const unitMap = {
        'kgs': 'kg',
        'liter': 'litres',
        'litre': 'litres',
        'l': 'litres',
        'kit': 'kits',
        'packet': 'packets',
        'unit': 'units',
        'family': 'families',
        'person': 'people',
        'persons': 'people',
        'bed': 'beds',
        'blanket': 'blankets',
        'tarpaulin': 'tarpaulins',
        'meal': 'meals',
        'bottle': 'bottles',
        'box': 'boxes',
        'dozen': 'dozens',
        'किट': 'kits',
        'किलो': 'kg',
        'लीटर': 'litres',
        'लिटर': 'litres',
        'परिवार': 'families',
        'लोग': 'people',
        'बेड': 'beds',
        'কম্বল': 'blankets',
        'লিটার': 'litres',
        'কিট': 'kits',
        'ବ୍ଲାଙ୍କେଟ୍': 'blankets',
        'ଲିଟର': 'litres',
        'కిట్లు': 'kits',
        'లీటర్లు': 'litres',
        'போர்வைகள்': 'blankets',
        'லிட்டர்': 'litres',
        'ಕಿಟ್': 'kits',
        'ಲೀಟರ್': 'litres'
      };
      const normalizedUnit = quantityMatch[2] ? (unitMap[quantityMatch[2].toLowerCase()] || quantityMatch[2]) : 'units';
      return `${quantityMatch[1]} ${normalizedUnit}`.trim();
    }

    function normalizeExtractedFields(fields, text) {
      const normalized = { ...(fields || {}) };
      normalized.resource_required = normalized.resource_required || null;
      normalized.quantity = normalized.quantity || inferQuantityFromText(text);
      normalized.target_state = normalized.target_state || findIndianState(text);
      normalized.requirement_status = normalized.requirement_status || 'needed';
      normalized.category = normalized.category || 'Other';
      normalized.confidence = Number(normalized.confidence || 0);
      normalized.recognized = {
        resource_required: !!normalized.resource_required,
        quantity: !!normalized.quantity,
        target_state: !!normalized.target_state,
        requirement_status: !!normalized.requirement_status,
        category: !!normalized.category && normalized.category !== 'Other'
      };
      return normalized;
    }

    async function maybeCallGemini(systemPrompt, userText, options) {
      const apiKey = window.GEMINI_API_KEY || localStorage.getItem('AIzaSyDncvNrSocox5h5eEhKwsTkaLGS6IkGx2M') || '';
      if (!apiKey) return null;

      const model = (options && options.model) || 'gemini-2.5-flash';
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemPrompt }]
          },
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 900
          },
          contents: [
            {
              role: 'user',
              parts: [{ text: userText }]
            }
          ]
        })
      });

      if (!response.ok) {
        throw new Error(`Gemini API failed: ${response.status}`);
      }

      const json = await response.json();
      const parts = json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts;
      const text = parts ? parts.map(part => part.text || '').join('').trim() : '';
      return text || null;
    }

    async function correctAndTranslateText(rawText) {
      const prompt = 'The following is raw OCR output from a scanned humanitarian field form, possibly in a mix of Indian languages. 1. Detect the language. 2. Correct OCR errors. 3. Translate everything to English. 4. Return only the corrected, translated text.';
      try {
        const response = await maybeCallGemini('You are a multilingual OCR cleanup assistant.', `${prompt}\n\n${rawText}`);
        if (response) {
          return { text: response, language: 'Detected via Gemini' };
        }
      } catch (error) {
        console.warn(error);
      }
      return { text: rawText, language: 'Unknown / local fallback' };
    }

    function inferFieldsFromText(text) {
      const lower = (text || '').toLowerCase();
      const resourceMap = [
        ['blood', 'Blood'],
        ['water', 'Water'],
        ['medical', 'Medical kits'],
        ['food', 'Food packets'],
        ['shelter', 'Shelter tarpaulins'],
        ['teacher', 'Teaching support']
      ];
      const resource = (resourceMap.find(entry => lower.includes(entry[0])) || [null, 'Relief supplies'])[1];
      const quantityMatch = text.match(/(\d+(?:\.\d+)?)\s*(kg|kits|litres|liter|l|packets|units|families|people|beds)?/i);
      const state = states.find(entry => lower.includes(entry.toLowerCase())) || null;
      const category = lower.includes('blood') || lower.includes('medical') ? 'Medical'
        : lower.includes('food') ? 'Food'
          : lower.includes('water') ? 'Water'
            : lower.includes('school') || lower.includes('education') ? 'Education'
              : lower.includes('shelter') ? 'Shelter'
              : lower.includes('logistics') ? 'Logistics'
                  : 'Other';
      const status = lower.includes('urgent') ? 'urgent'
        : lower.includes('available') ? 'available'
          : lower.includes('fulfilled') ? 'fulfilled'
            : 'needed';

      return {
        resource_required: resource,
        quantity: inferQuantityFromText(text),
        target_state: findIndianState(text),
        requirement_status: status,
        category,
        confidence: findIndianState(text) ? 88 : 62
      };
    }

    async function extractStructuredFields(text) {
      const prompt = "Extract the following fields from this humanitarian report text. Return ONLY valid JSON, no markdown. Fields: resource_required (string), quantity (string including unit), target_state (string — must be an Indian state name), requirement_status ('needed' | 'available' | 'urgent' | 'fulfilled'), category ('Food' | 'Medical' | 'Shelter' | 'Water' | 'Education' | 'Safety' | 'Logistics' | 'Other'), confidence (0–100). If a field cannot be determined, set it to null.";
      try {
        const response = await maybeCallGemini('You extract structured humanitarian report data as strict JSON.', `${prompt}\n\n${text}`);
        if (response) {
          return normalizeExtractedFields(JSON.parse(response.replace(/```json|```/g, '').trim()), text);
        }
      } catch (error) {
        console.warn(error);
      }
      return normalizeExtractedFields(inferFieldsFromText(text), text);
    }

    function tokenize(text) {
      return new Set((text || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean));
    }

    function jaccardSimilarity(a, b) {
      const sa = tokenize(a);
      const sb = tokenize(b);
      const union = new Set([...sa, ...sb]);
      let intersection = 0;
      sa.forEach(token => {
        if (sb.has(token)) intersection += 1;
      });
      return union.size ? (intersection / union.size) * 100 : 0;
    }

    function detectDuplicate(record) {
      const recentHours = 72;
      let match = null;
      app.needs.forEach(need => {
        if (need.hoursAgo <= recentHours) {
          const sameFields = need.state === record.fields.target_state &&
            need.category === record.fields.category &&
            need.title.toLowerCase().includes((record.fields.resource_required || '').toLowerCase());
          const similarity = jaccardSimilarity(record.correctedText, `${need.title} ${need.category} ${need.state}`);
          if (sameFields || similarity > 70) {
            match = { title: need.title, hoursAgo: need.hoursAgo, similarity: Math.round(similarity) };
          }
        }
      });
      return match;
    }

    async function transcribeAudioFallback(blob, language) {
      const file = new File([blob], 'voice-note.webm', { type: blob.type || 'audio/webm' });
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result).split(',')[1]);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      try {
        const transcript = await maybeCallGemini(
          'You transcribe multilingual humanitarian field audio into English text.',
          `Transcribe this humanitarian voice note recorded in ${language}. Return only the transcript in English, correcting obvious errors. Audio base64:\n${base64}`
        );
        return transcript || '';
      } catch (error) {
        console.warn(error);
        return '';
      }
    }

    async function extractTextFromSource(item) {
      if (item.sourceType === 'voice-text' || item.sourceType === 'typed-text') {
        return { rawText: item.file.text || '', sourceKind: 'text' };
      }

      if (item.file && (String(item.file.type || '').startsWith('text/') || String(item.file.type || '').includes('csv') || String(item.file.name || '').endsWith('.txt') || String(item.file.name || '').endsWith('.csv'))) {
        return { rawText: await item.file.text(), sourceKind: 'text' };
      }

      return { rawText: await runTesseractOCR(item.file), sourceKind: 'ocr' };
    }

    async function processQueueItem(item) {
      item.status = 'processing';
      renderBatchQueue();
      updateProcessingStatus('Running OCR...', 'Preparing intake asset');

      const { rawText, sourceKind } = await extractTextFromSource(item);
      updateProcessingStatus(sourceKind === 'text' ? 'Normalizing transcript...' : 'Translating...', 'Correcting and translating content');

      const corrected = await correctAndTranslateText(rawText);
      updateProcessingStatus('Extracting fields...', 'Building structured report');

      const fields = await extractStructuredFields(corrected.text);
      updateProcessingStatus('Checking duplicates...', 'Comparing against recent needs');

      const duplicate = detectDuplicate({ fields, correctedText: corrected.text });
      item.status = duplicate ? 'duplicate' : 'done';
      item.result = {
        rawText,
        correctedText: corrected.text,
        language: corrected.language,
        fields,
        duplicate
      };
      uploadManager.currentReviewId = item.id;
      uploadManager.reviewRecord = item.result;
      uploadManager.duplicateAction = duplicate ? 'pending' : 'different';
      renderBatchQueue();
      renderExtractionReview();
    }

    window.processAllUploads = async function () {
      const activeItems = uploadManager.batchQueue.filter(item => item.status === 'pending' || item.status === 'error');
      if (!activeItems.length) {
        showToast('There are no pending files to process.');
        return;
      }

      setUploadState('processing');
      for (let i = 0; i < uploadManager.batchQueue.length; i += 1) {
        const item = uploadManager.batchQueue[i];
        if (!(item.status === 'pending' || item.status === 'error')) continue;
        uploadManager.currentIndex = i;
        try {
          await processQueueItem(item);
        } catch (error) {
          console.error(error);
          item.status = 'error';
          item.result = { error: error.message || 'Processing failed' };
          renderBatchQueue();
        }
      }

      uploadManager.currentIndex = -1;
      setUploadState(uploadManager.reviewRecord ? 'review' : 'queued');
    };

    function getConfidenceForField(record, field) {
      const base = record.fields.confidence || 0;
      if (record.fields.recognized && record.fields.recognized[field] === false) return 42;
      if (field === 'target_state') return Math.min(100, base + 8);
      if (field === 'category') return Math.min(100, base + 5);
      if (field === 'requirement_status') return Math.max(45, base - 10);
      return base;
    }

    function confidenceBadge(confidence) {
      if (confidence >= 85) return { color: 'var(--accent)', label: `${confidence}%` };
      if (confidence >= 60) return { color: 'var(--high)', label: `${confidence}%` };
      return { color: 'var(--critical)', label: `${confidence}%` };
    }

    function fieldLabel(field) {
      return {
        resource_required: 'Resource Required',
        quantity: 'Quantity',
        target_state: 'Target State',
        requirement_status: 'Requirement Status',
        category: 'Category'
      }[field] || field;
    }

    function renderExtractionReview() {
      const record = uploadManager.reviewRecord;
      const table = document.getElementById('upload-extraction-table');
      const warning = document.getElementById('upload-duplicate-warning');
      const translated = document.getElementById('upload-translated-text');
      const language = document.getElementById('upload-language-detected');
      if (!record || !table) return;

      table.innerHTML = ['resource_required', 'quantity', 'target_state', 'requirement_status', 'category'].map(field => {
        const confidence = getConfidenceForField(record, field);
        const badge = confidenceBadge(confidence);
        const value = record.fields[field];
        const missingCriticalField = (field === 'quantity' || field === 'target_state') && !(record.fields.recognized && record.fields.recognized[field]);
        const editable = missingCriticalField || confidence < 85;
        const actionLabel = missingCriticalField ? `Enter ${fieldLabel(field)}` : (value || 'Click to edit');
        return `
          <div class="glass-card" style="padding:14px 16px; border-radius:12px; display:grid; grid-template-columns:180px minmax(0, 1fr) 90px; gap:12px; align-items:center;">
            <div style="font-family:Outfit; font-size:12px; color:var(--text-3); text-transform:uppercase;">${fieldLabel(field)}</div>
            <div>
              ${editable
                ? `<input class="input-field" style="margin-top:0;" value="${value || ''}" oninput="updateExtractionField('${field}', this.value)" placeholder="Enter ${fieldLabel(field)}">`
                : `<button type="button" class="btn btn-ghost" style="padding:0; border:none; color:var(--text-1); font-size:14px;" onclick="makeExtractionFieldEditable('${field}')">${actionLabel}</button>`
              }
            </div>
            <span class="pill" style="margin:0; color:${badge.color}; border-color:${badge.color};">${badge.label}</span>
          </div>
        `;
      }).join('');

      if (translated) translated.value = record.correctedText || '';
      if (language) language.textContent = `Detected language: ${record.language}`;

      if (warning) {
        if (record.duplicate) {
          warning.style.display = 'block';
          warning.innerHTML = `<div style="font-family:Outfit; font-size:14px; color:var(--text-1);">This report looks similar to an existing entry: <b>${record.duplicate.title}</b> submitted ${record.duplicate.hoursAgo} hours ago. Are you sure this is a new report?</div>`;
          ['upload-dup-different', 'upload-dup-merge', 'upload-dup-discard'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.style.display = 'inline-flex';
          });
        } else {
          warning.style.display = 'none';
          ['upload-dup-different', 'upload-dup-merge', 'upload-dup-discard'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.style.display = 'none';
          });
        }
      }
    }

    window.makeExtractionFieldEditable = function (field) {
      const record = uploadManager.reviewRecord;
      if (!record) return;
      record.fields.confidence = Math.min(record.fields.confidence || 80, 84);
      record.fields.recognized = record.fields.recognized || {};
      if (record.fields[field]) record.fields.recognized[field] = true;
      renderExtractionReview();
    };

    window.updateExtractionField = function (field, value) {
      if (!uploadManager.reviewRecord) return;
      uploadManager.reviewRecord.fields[field] = value || null;
      uploadManager.reviewRecord.fields.recognized = uploadManager.reviewRecord.fields.recognized || {};
      uploadManager.reviewRecord.fields.recognized[field] = !!value;
    };

    window.toggleRawTranscript = function () {
      const raw = document.getElementById('upload-raw-transcript');
      if (!raw) return;
      raw.style.display = raw.style.display === 'none' ? 'block' : 'none';
    };

    window.resolveDuplicateDecision = function (decision) {
      uploadManager.duplicateAction = decision;
      if (decision === 'discard') {
        showToast('Duplicate report discarded.');
        resetUploadExperience();
      } else if (decision === 'merge') {
        const duplicate = uploadManager.reviewRecord && uploadManager.reviewRecord.duplicate;
        if (duplicate) {
          const existing = app.needs.find(need => need.title === duplicate.title);
          if (existing) existing.affected += 100;
          showToast('Merged with existing report.');
          resetUploadExperience();
        }
      } else {
        showToast("Marked as a distinct report.");
      }
    };

    function inferSeverity(fields) {
      if (fields.requirement_status === 'urgent') return 'Critical';
      if (fields.requirement_status === 'needed') return 'High';
      return 'Moderate';
    }

    function categorySkills(category) {
      return {
        Medical: ['Medical', 'First Aid'],
        Food: ['Logistics'],
        Shelter: ['Construction', 'Logistics'],
        Water: ['Water Sanitation'],
        Education: ['Teaching'],
        Safety: ['Counselling'],
        Logistics: ['Logistics']
      }[category] || ['Logistics'];
    }

    window.submitOCRResult = function () {
      const record = uploadManager.reviewRecord;
      if (!record) return;
      if (record.duplicate && uploadManager.duplicateAction !== 'different') {
        showToast('Resolve the duplicate decision before submitting.');
        return;
      }

      const fields = record.fields;
      if (!fields.quantity || !fields.target_state) {
        showToast('Please complete quantity and target state before submitting the report.');
        return;
      }
      const state = fields.target_state || 'Bihar';
      const resource = fields.resource_required || 'Relief supplies';
      const severity = inferSeverity(fields);
      const quantityNum = parseInt((String(fields.quantity || '').match(/\d+/) || [0])[0], 10) || 1;

      const newNeed = {
        id: Date.now(),
        title: `${resource} — ${state}`,
        state,
        district: `${state} District`,
        category: fields.category || 'Other',
        severity,
        affected: quantityNum * 100,
        hoursAgo: 0,
        pctFunded: 0,
        featured: severity === 'Critical',
        skills: categorySkills(fields.category || 'Other')
      };

      app.needs.unshift(newNeed);
      void setFirestoreRecord('needs', newNeed.id, {
        ...newNeed,
        createdBy: app.user?.uid || null,
        createdAt: new Date().toISOString()
      });

      if (severity === 'Critical') {
        const alertRecord = {
          id: Date.now() + 1,
          type: 'Critical',
          msg: `${resource} marked urgent in ${state}. New report added from intake pipeline.`,
          time: 'Just now'
        };
        app.alerts.unshift(alertRecord);
        void setFirestoreRecord('alerts', alertRecord.id, {
          ...alertRecord,
          createdBy: app.user?.uid || null,
          createdAt: new Date().toISOString()
        });
      }

      const summary = document.getElementById('upload-confirmed-summary');
      if (summary) summary.textContent = `${resource} · ${state} has been added and is ready for dashboard review.`;
      setUploadState('confirmed');
      renderNeedsCards();
      const criticalCount = document.getElementById('welcome-critical-count');
      if (criticalCount) criticalCount.textContent = app.alerts.filter(a => a.type === 'Critical').length;
      showToast(`Report added — ${resource} · ${state} is now visible on the dashboard`);

      setTimeout(() => {
        navTo('dashboard');
        setTimeout(() => {
          const topNeeds = document.getElementById('top-needs-grid');
          if (topNeeds) topNeeds.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }, 300);
    };

    window.resetUploadExperience = function () {
      uploadManager.batchQueue = [];
      uploadManager.currentIndex = -1;
      uploadManager.currentReviewId = null;
      uploadManager.reviewRecord = null;
      uploadManager.duplicateAction = 'different';
      uploadManager.typedDraft = '';
      const typedDraft = document.getElementById('typed-report-input');
      if (typedDraft) typedDraft.value = '';
      renderBatchQueue();
      setUploadState('idle');
    };

    window.startCameraCapture = async function () {
      initUploadPage();
      try {
        if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) {
          document.getElementById('camera-fallback-input').click();
          return;
        }
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        uploadManager.cameraStream = stream;
        const video = document.getElementById('upload-camera-preview');
        if (video) video.srcObject = stream;
        setUploadState('camera');
      } catch (error) {
        console.warn(error);
        document.getElementById('camera-fallback-input').click();
      }
    };

    window.captureCameraFrame = function () {
      const video = document.getElementById('upload-camera-preview');
      const canvas = document.getElementById('upload-camera-canvas');
      if (!video || !canvas) return;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(blob => {
        if (!blob) return;
        const file = new File([blob], `camera-capture-${Date.now()}.png`, { type: 'image/png' });
        enqueueUploadFiles([file], 'camera');
        cancelCameraCapture();
      }, 'image/png');
    };

    window.cancelCameraCapture = function () {
      if (uploadManager.cameraStream) {
        uploadManager.cameraStream.getTracks().forEach(track => track.stop());
        uploadManager.cameraStream = null;
      }
      setUploadState(uploadManager.batchQueue.length ? 'queued' : 'idle');
    };

    window.startVoiceRecording = function () {
      initUploadPage();
      const lang = document.getElementById('voice-language');
      const selectedLanguage = lang ? lang.value : 'en-IN';
      const transcriptPreview = document.getElementById('voice-transcript-preview');
      if (transcriptPreview) transcriptPreview.value = '';

      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.lang = selectedLanguage;
        recognition.continuous = true;
        recognition.interimResults = true;
        let finalText = '';

        recognition.onresult = event => {
          let interim = '';
          for (let i = event.resultIndex; i < event.results.length; i += 1) {
            if (event.results[i].isFinal) {
              finalText += `${event.results[i][0].transcript} `;
            } else {
              interim += event.results[i][0].transcript;
            }
          }
          if (transcriptPreview) {
            transcriptPreview.style.color = interim ? 'var(--text-3)' : 'var(--text-1)';
            transcriptPreview.value = `${finalText}${interim}`;
          }
        };

        recognition.onend = () => {
          uploadManager.speechRecognition = null;
          if (finalText.trim()) {
            uploadManager.batchQueue.push({
              id: `${Date.now()}-voice`,
              file: { text: finalText.trim() },
              sourceType: 'voice-text',
              status: 'pending',
              result: null
            });
            renderBatchQueue();
            setUploadState('queued');
          } else if (uploadManager.uploadState === 'voice') {
            setUploadState('idle');
          }
        };

        uploadManager.speechRecognition = recognition;
        recognition.start();
        setUploadState('voice');
        return;
      }

      navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
        const recorder = new MediaRecorder(stream);
        uploadManager.mediaChunks = [];
        uploadManager.mediaRecorder = recorder;
        recorder.ondataavailable = event => {
          if (event.data.size > 0) uploadManager.mediaChunks.push(event.data);
        };
        recorder.onstop = async () => {
          stream.getTracks().forEach(track => track.stop());
          const blob = new Blob(uploadManager.mediaChunks, { type: 'audio/webm' });
          const transcript = await transcribeAudioFallback(blob, selectedLanguage);
          if (transcript) {
            uploadManager.batchQueue.push({
              id: `${Date.now()}-voice-fallback`,
              file: { text: transcript },
              sourceType: 'voice-text',
              status: 'pending',
              result: null
            });
            renderBatchQueue();
            setUploadState('queued');
          } else {
            setUploadState('idle');
            showToast('Audio recorded, but transcription could not be completed.');
          }
        };
        recorder.start();
        setUploadState('voice');
      }).catch(error => {
        console.warn(error);
        showToast('Voice recording is not supported in this browser.');
      });
    };

    window.stopVoiceRecording = function () {
      if (uploadManager.speechRecognition) {
        uploadManager.speechRecognition.stop();
      } else if (uploadManager.mediaRecorder && uploadManager.mediaRecorder.state !== 'inactive') {
        uploadManager.mediaRecorder.stop();
      }
    };

    window.cancelVoiceRecording = function () {
      if (uploadManager.speechRecognition) {
        uploadManager.speechRecognition.onend = null;
        uploadManager.speechRecognition.stop();
        uploadManager.speechRecognition = null;
      }
      if (uploadManager.mediaRecorder && uploadManager.mediaRecorder.state !== 'inactive') {
        uploadManager.mediaRecorder.stop();
      }
      setUploadState(uploadManager.batchQueue.length ? 'queued' : 'idle');
    };

    window.startTypedReport = function () {
      initUploadPage();
      const typedDraft = document.getElementById('typed-report-input');
      if (typedDraft) typedDraft.value = uploadManager.typedDraft || '';
      setUploadState('typing');
    };

    window.cancelTypedReport = function () {
      setUploadState(uploadManager.batchQueue.length ? 'queued' : 'idle');
    };

    window.submitTypedReport = function () {
      const typedDraft = document.getElementById('typed-report-input');
      const text = typedDraft ? typedDraft.value.trim() : '';
      if (!text) {
        showToast('Type a report before sending it to extraction.');
        return;
      }
      uploadManager.typedDraft = text;
      uploadManager.batchQueue.push({
        id: `${Date.now()}-typed`,
        file: { text, name: 'typed-report.txt', size: text.length },
        sourceType: 'typed-text',
        status: 'pending',
        result: null
      });
      renderBatchQueue();
      setUploadState('queued');
      showToast('Typed report added to the upload queue.');
    };

    let fullPageMap = null;

    // --- HEATMAP (Leaflet) ---
    function renderHeatmap() {
      const container = document.getElementById('india-map-container');
      if (!container) return;

      container.innerHTML = '<div id="leaflet-full-map" style="width:100%;height:100%;border-radius:var(--radius-lg);"></div>';
      const tooltip = document.getElementById('map-tooltip');
      if (tooltip) tooltip.style.opacity = 0;

      setTimeout(function () {
        if (fullPageMap) {
          fullPageMap.remove();
          fullPageMap = null;
        }

        fullPageMap = L.map('leaflet-full-map', { zoomControl: true }).setView([20.5937, 78.9629], 5);

        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
          maxZoom: 19,
          attribution: '© OpenStreetMap © CARTO'
        }).addTo(fullPageMap);

        const statePoints = [
          { name: "West Bengal", lat: 22.9868, lng: 87.8550, needs: 34, sev: "Critical" },
          { name: "Odisha", lat: 20.9517, lng: 85.0985, needs: 29, sev: "Critical" },
          { name: "Madhya Pradesh", lat: 22.9734, lng: 78.6569, needs: 26, sev: "Critical" },
          { name: "Bihar", lat: 25.0961, lng: 85.3131, needs: 22, sev: "High" },
          { name: "Uttar Pradesh", lat: 26.8467, lng: 80.9462, needs: 21, sev: "High" },
          { name: "Delhi", lat: 28.7041, lng: 77.1025, needs: 18, sev: "High" },
          { name: "Rajasthan", lat: 27.0238, lng: 74.2179, needs: 17, sev: "High" },
          { name: "Jharkhand", lat: 23.6102, lng: 85.2799, needs: 16, sev: "High" },
          { name: "Assam", lat: 26.2006, lng: 92.9376, needs: 14, sev: "High" },
          { name: "Chhattisgarh", lat: 21.2787, lng: 81.8661, needs: 12, sev: "High" },
          { name: "Maharashtra", lat: 19.7515, lng: 75.7139, needs: 10, sev: "Moderate" },
          { name: "Kerala", lat: 8.5241, lng: 76.9366, needs: 8, sev: "Moderate" },
          { name: "Tamil Nadu", lat: 11.1271, lng: 78.6569, needs: 7, sev: "Moderate" },
          { name: "Gujarat", lat: 22.2587, lng: 71.1924, needs: 6, sev: "Moderate" },
          { name: "Karnataka", lat: 15.3173, lng: 75.7139, needs: 5, sev: "Moderate" }
        ];

        const heatData = statePoints.map(s => [s.lat, s.lng, s.needs / 34]);
        L.heatLayer(heatData, {
          radius: 35,
          blur: 25,
          maxZoom: 8,
          gradient: { 0.3: '#00D4AA', 0.6: '#FFB020', 1.0: '#FF4D4D' }
        }).addTo(fullPageMap);

        const colorMap = { Critical: '#FF4D4D', High: '#FFB020', Moderate: '#00D4AA' };

        statePoints.forEach(s => {
          const color = colorMap[s.sev] || '#00D4AA';
          const radius = 6 + (s.needs / 34) * 14;

          const circle = L.circleMarker([s.lat, s.lng], {
            radius: radius,
            fillColor: color,
            color: 'rgba(255,255,255,0.3)',
            weight: 1,
            fillOpacity: 0.75
          }).addTo(fullPageMap);

          circle.bindPopup(`
            <div style="font-family:Outfit; min-width:160px;">
              <div style="font-weight:700; font-size:14px; margin-bottom:4px;">${s.name}</div>
              <div style="font-size:12px; color:#aaa;">Active Needs: <b style="color:#fff">${s.needs}</b></div>
              <div style="font-size:12px; color:#aaa;">Severity: <b style="color:${color}">${s.sev}</b></div>
            </div>
          `, { className: 'leaflet-dark-popup' });

          circle.on('mouseover', function () { this.openPopup(); });
        });

        const hotspotState = document.getElementById('hotspot-state');
        const hotspotDetails = document.getElementById('hotspot-details');
        if (hotspotState) hotspotState.textContent = statePoints[0].name;
        if (hotspotDetails) hotspotDetails.textContent = statePoints[0].needs + ' Critical Needs';

        fullPageMap.invalidateSize();
      }, 300);
    }

    // --- ALERT SIMULATOR ---
    function startAlertSimulator() {
      setInterval(() => {
        const types = ['Critical', 'High', 'Update'];
        const type = types[Math.floor(Math.random() * types.length)];
        const states = app.states.map(s => s.name);
        const state = states[Math.floor(Math.random() * states.length)];
        const category = ['Medical', 'Food', 'Water', 'Shelter'][Math.floor(Math.random() * 4)];

        const newAlert = {
          id: Date.now(),
          type: type,
          msg: `New ${category} need detected in ${state}. AI priority score: ${Math.floor(Math.random() * 40 + 60)}.`,
          time: "Just now"
        };

        app.alerts.unshift(newAlert);
        if (app.alerts.length > 20) app.alerts.pop();

        if (app.currentPage === 'alerts') renderAlerts();
        showToast(newAlert.msg);

        // Update dashboard count
        const countEl = document.getElementById('welcome-critical-count');
        if (countEl) countEl.textContent = app.alerts.filter(a => a.type === 'Critical').length;
      }, 45000);
    }

    // --- BLOG ---
    const blogPosts = {
      'Necessities': [
        { cat: "Food Security", title: "Why 40% of India's stored grain never reaches those who need it", excerpt: "Post-harvest losses and supply chain gaps leave millions without food even during surplus seasons.", author: "Kavitha Rao · Mar 18, 2026", body: "India can produce enough grain and still fail to deliver it where it is urgently needed. Storage losses, fragmented procurement, weak last-mile transport, and delayed local distribution create a gap between what exists and what communities actually receive.\n\nFor NGOs, that means food insecurity is often not just a production problem. It is a coordination problem. Local visibility into stock, transport bottlenecks, and district-level shortages helps teams intervene before households slip into crisis.\n\nImpactAtlas turns scattered field reports into a clearer picture of where supply chains are failing, so food support can move earlier and with better targeting." },
        { cat: "Clean Water", title: "The silent crisis: 163 million Indians still lack safe drinking water", excerpt: "Groundwater depletion and contamination are converging in rural Rajasthan and MP.", author: "Rajan Mehta · Mar 12, 2026", body: "Water stress rarely arrives as a single dramatic event. In many districts it builds slowly through falling groundwater, damaged pumps, seasonal contamination, and long collection times that especially burden women and girls.\n\nWhen field teams map these signals together, they can prioritize tanker support, filtration, repair crews, or sanitation education before health consequences accelerate. Reliable local reporting is what makes that possible.\n\nThe most useful response plans combine infrastructure fixes with community-level monitoring so a temporary intervention does not become a repeating emergency every season." },
        { cat: "Shelter", title: "Flood survivors six months later: when temporary becomes permanent", excerpt: "In Assam's Dhubri district, 2,400 families are still in relief camps.", author: "Ananya Bose · Mar 5, 2026", body: "Temporary shelter becomes dangerous when it stretches from days into months. Families lose privacy, safety, schooling continuity, and access to stable work. Relief camps also become harder to operate efficiently as donor attention fades.\n\nLong-tail shelter crises are easy to miss because they are less visible than the first days of disaster response. But they often reveal where rebuilding is stalling and where support systems are weakest.\n\nTracking unresolved shelter needs over time helps NGOs move from emergency response into recovery planning with far more confidence." }
      ],
      'Health Alerts': [
        { cat: "Disease Outbreak", title: "Cholera cases rising in flood-affected Odisha districts", excerpt: "Three weeks after Cyclone Remal, waterborne disease cases are spiking in Kendrapara.", author: "Dr. Sunita Patel · Mar 20, 2026", body: "Health alerts matter most when they are specific enough to trigger action. In Kendrapara, field reports now point to a pattern: contaminated standing water, crowded temporary settlements, and limited access to clean rehydration support.\n\nThat combination changes how teams should prioritize volunteers and supplies. Medical outreach, water purification, and rapid public information campaigns need to move together rather than as separate interventions.\n\nA good alert is not just a warning. It is a decision tool that helps teams know where to deploy next." }
      ],
      'Volunteer Stories': [
        { cat: "Field Report", title: "I spent 3 weeks in a flood relief camp. Here is what I learned.", excerpt: "Arjun Kumar, a first-time volunteer from Patna, describes the chaos, the coordination, and the moment it clicked.", author: "Arjun Kumar · Mar 22, 2026", body: "The first surprise was how much of the work was listening. People needed supplies, yes, but they also needed someone to take their information seriously and route it somewhere useful.\n\nThe second surprise was that coordination tools changed everything. Once the team could see who needed medical support, who had not received kits, and which volunteers were closest, the pace of response felt completely different.\n\nWhat stayed with me most was not the scale of the crisis. It was how quickly things improved when the right information reached the right people." }
      ],
      'How to Help': [
        { cat: "Donors", title: "How your donation is tracked from payment to impact", excerpt: "ImpactAtlas shows donors exactly where funds go, which needs they address, and how many people are reached.", author: "ImpactAtlas Team · Mar 19, 2026", body: "Trust grows when people can see the path from contribution to outcome. That is why donation tracking should not stop at payment confirmation. Donors need to understand what category of need was funded, which location benefited, and what happened next.\n\nFor field teams, transparent tracking also reduces repetitive reporting work. The same operational data used to coordinate response can power donor updates, campaign summaries, and impact reports.\n\nThe goal is simple: make generosity easier to trust and easier to repeat." }
      ]
    };
    function renderBlog(tab) {
      if (!app.blogPosts) app.blogPosts = blogPosts;
      const posts = app.blogPosts[tab] || [];
      const tabs = document.querySelectorAll('.blog-tab');
      if (!tabs || tabs.length === 0) return;
      tabs.forEach(t => {
        t.classList.toggle('active', t.dataset.tab === tab);
        t.style.color = (t.dataset.tab === tab) ? 'var(--text-1)' : 'var(--text-2)';
        t.style.borderBottomColor = (t.dataset.tab === tab) ? 'var(--accent)' : 'transparent';
      });
      const grid = document.getElementById('blog-grid');
      if (!grid) return;
      grid.innerHTML = posts.map(p => `
        <div class="glass-card hover" style="display:flex; flex-direction:column; overflow:hidden">
          <div style="padding:16px 16px 0">
            <span class="badge-cat">${p.cat}</span>
          </div>
          <div style="padding:10px 16px 0; font-family:Fraunces; font-style:italic; font-size:17px; color:var(--text-1); line-height:1.35; flex:1">${p.title}</div>
          <div style="padding:8px 16px 0; font-family:Outfit; font-size:13px; color:var(--text-2); line-height:1.6; flex:1">${p.excerpt}</div>
          <div style="padding:12px 16px 16px; display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--glass-border); margin-top:12px">
            <span style="font-family:Outfit; font-size:11px; color:var(--text-3)">${p.author}</span>
            <button type="button" style="font-family:Outfit; font-size:12px; color:var(--accent); cursor:pointer; background:none; border:none;" onclick="openBlogPost('${tab.replace(/'/g, "\\'")}', '${p.title.replace(/'/g, "\\'")}')">Read more &rarr;</button>
          </div>
        </div>`).join('');
    }

    function openBlogPost(tab, title) {
      if (!app.blogPosts || !app.blogPosts[tab]) return;
      const post = app.blogPosts[tab].find(item => item.title === title);
      const modal = document.getElementById('modal-blog');
      if (!post || !modal) return;

      document.getElementById('modal-blog-cat').textContent = post.cat;
      document.getElementById('modal-blog-title').textContent = post.title;
      document.getElementById('modal-blog-meta').textContent = post.author;
      document.getElementById('modal-blog-body').innerHTML = (post.body || post.excerpt)
        .split('\n\n')
        .map(paragraph => `<p style="margin-bottom:16px;">${paragraph}</p>`)
        .join('');

      document.getElementById('gen-overlay').style.display = 'block';
      modal.style.display = 'flex';
      trapModalFocus(modal);
    }

    function closeBlogModal() {
      document.getElementById('modal-blog').style.display = 'none';
      document.getElementById('gen-overlay').style.display = 'none';
      removeModalFocusTrap();
    }

    // --- LEADERBOARD ---
    function renderLeaderboard(view) {
      const iDonor = (view === 'donors');
      const table = document.getElementById('leaderboard-table');
      if (!table) return;

      const donorsTab = document.getElementById('leaderboard-donors-tab');
      const volsTab = document.getElementById('leaderboard-vols-tab');

      if (!app.donors) app.donors = [
        { name: 'Acme Corp', org: 'Tech for Good', amount: 50000000, state: 'Maharashtra', badge: 'Top Supporter' },
        { name: 'Empower India', org: 'Community Fund', amount: 32000000, state: 'Delhi', badge: 'Major Donor' },
        { name: 'Global Impact', org: 'International', amount: 28000000, state: 'Karnataka', badge: 'Sustaining' },
        { name: 'Hope Foundation', org: 'Local NGO', amount: 16000000, state: 'Tamil Nadu', badge: 'Community' },
        { name: 'Jan Seva', org: 'Ground Partners', amount: 12000000, state: 'Bihar', badge: 'Committed' }
      ];
      if (!app.volunteerLeaders) {
        app.volunteerLeaders = app.volunteers.map((vol, index) => ({
          name: vol.name,
          skills: vol.skills.join(', '),
          tasks: Math.max(18, Math.round((vol.matchScore || 70) / 2) + (app.volunteers.length - index) * 3),
          state: vol.state,
          badge: vol.type === 'medical' ? 'Medical Lead' : 'Logistics Lead'
        })).sort((a, b) => b.tasks - a.tasks);
      }

      if (donorsTab) {
        donorsTab.style.background = iDonor ? 'var(--accent-dim)' : 'var(--glass)';
        donorsTab.style.borderColor = iDonor ? 'rgba(0,212,170,0.3)' : 'var(--glass-border)';
        donorsTab.style.color = iDonor ? 'var(--accent)' : 'var(--text-2)';
      }

      if (volsTab) {
        volsTab.style.background = !iDonor ? 'var(--accent-dim)' : 'var(--glass)';
        volsTab.style.borderColor = !iDonor ? 'rgba(0,212,170,0.3)' : 'var(--glass-border)';
        volsTab.style.color = !iDonor ? 'var(--accent)' : 'var(--text-2)';
      }

      const currentData = iDonor ? app.donors : app.volunteerLeaders;

      if (!currentData || !currentData.length) {
        table.innerHTML = '<div class="glass-card" style="padding:24px; color:var(--text-3); font-family:Outfit;">No leaderboard data available yet.</div>';
        return;
      }

      table.innerHTML = `
        <div class="glass-card" style="overflow:hidden; border-radius:var(--radius-lg); min-width:600px;">
          <div style="display:grid; grid-template-columns:50px 1fr 140px 100px 130px; gap:16px; padding:12px 20px; border-bottom:1px solid var(--glass-border)">
            <span style="font-size:11px; color:var(--text-3); text-transform:uppercase; letter-spacing:0.08em;">Rank</span>
            <span style="font-size:11px; color:var(--text-3); text-transform:uppercase; letter-spacing:0.08em;">${iDonor ? 'Name & Organisation' : 'Name & Skills'}</span>
            <span style="font-size:11px; color:var(--text-3); text-transform:uppercase; letter-spacing:0.08em;">${iDonor ? 'Amount Donated' : 'Tasks Done'}</span>
            <span style="font-size:11px; color:var(--text-3); text-transform:uppercase; letter-spacing:0.08em;">State</span>
            <span style="font-size:11px; color:var(--text-3); text-transform:uppercase; letter-spacing:0.08em;">Badge</span>
          </div>
          ${currentData.map((item, i) => `
            <div style="display:grid; grid-template-columns:50px 1fr 140px 100px 130px; gap:16px; padding:14px 20px; border-bottom:1px solid var(--glass-border); align-items:center;">
              <span style="text-align:center; font-size:20px;">
                ${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '<span style="font-family:JetBrains Mono;font-size:14px;color:var(--text-3);">' + (i + 1) + '</span>'}
              </span>
              <div style="display:flex; gap:10px; align-items:center;">
                <div style="width:32px; height:32px; border-radius:50%; background:var(--accent-dim); border:1px solid rgba(0,212,170,0.2); display:flex; align-items:center; justify-content:center; font-family:Outfit; font-size:11px; color:var(--accent); flex-shrink:0;">
                  ${item.name.trim().split(/\s+/).map(w => w[0]).join('').slice(0,2)}
                </div>
                <div>
                  <div style="font-family:Outfit; font-size:14px; color:var(--text-1); font-weight:600;">${item.name}</div>
                  <div style="font-family:Outfit; font-size:11px; color:var(--text-3); margin-top:2px;">${iDonor ? item.org : item.skills}</div>
                </div>
              </div>
              <span style="font-family:JetBrains Mono; font-size:14px; color:var(--text-1);">
                ${iDonor ? '₹' + item.amount.toLocaleString('en-IN') : item.tasks + ' tasks'}
              </span>
              <span style="font-family:Outfit; font-size:13px; color:var(--text-2);">${item.state}</span>
              <span><span class="badge-cat">${item.badge}</span></span>
            </div>`).join('')}
        </div>`;
    }

    // --- FAQ ---
    const faqData = [
      { q: "What is ImpactAtlas and who is it for?", a: "ImpactAtlas is a community data intelligence and volunteer coordination platform built for NGOs, grassroots organisers, donor teams, and field coordinators who need a single view of needs, volunteers, and impact.", section: 'general' },
      { q: "Is ImpactAtlas free to use?", a: "ImpactAtlas is free to start for registered NGOs and community organisations. Larger teams may later use premium features such as custom branding, advanced reporting, API access, and multi-workspace administration.", section: 'general' },
      { q: "What kinds of data can I upload?", a: "You can upload PDFs, scanned paper forms, images, typed reports, and other field documents. The platform is designed to support both structured and messy real-world humanitarian data.", section: 'general' },
      { q: "Can ImpactAtlas read handwritten or regional-language surveys?", a: "Yes. ImpactAtlas uses OCR and AI-assisted cleanup to process many scanned surveys, including forms written in regional Indian languages. Accuracy depends on image quality, handwriting clarity, and document condition.", section: 'general' },
      { q: "How does the urgency score work?", a: "Urgency is estimated from factors like reported severity, number of affected people, frequency of similar submissions, time since report, volunteer coverage gaps, and sometimes regional trend signals. It is meant to support human decision-making, not replace it.", section: 'general' },
      { q: "How are volunteers matched to tasks?", a: "Volunteers are matched using skill relevance, proximity, current availability, and in some cases language or role fit. Teams can review recommendations before assigning, so local judgement always remains part of the process.", section: 'general' },
      { q: "Can donors use the platform too?", a: "Yes. Donors can access impact dashboards, review campaign progress, download reports, and in this demo flow also explore donation pathways tied to major crises or a general fund.", section: 'general' },
      { q: "Can I track where donations are going?", a: "Yes. The donor portal is designed to show donation history, campaign allocation, category-level impact, and progress toward delivery outcomes so supporters can understand how funds are being used.", section: 'general' },
      { q: "Does the platform support multiple states or districts at once?", a: "Yes. ImpactAtlas is built for organisations operating across multiple geographies. Dashboards, heatmaps, filters, and reports can be used to compare and prioritise needs across regions.", section: 'general' },
      { q: "Can I export reports for funders or board meetings?", a: "Yes. Reports can be turned into donor-friendly summaries, exports, or presentation-ready views. The platform is intended to make impact communication faster and more understandable for non-technical audiences.", section: 'general' },
      { q: "Can I use ImpactAtlas for one emergency and then stop?", a: "Yes. Some organisations use it continuously for programme visibility, while others use it during floods, droughts, outbreaks, or relief campaigns when rapid coordination matters most.", section: 'general' },
      { q: "Does the platform work for small NGOs?", a: "Yes. Small teams often benefit the most because the platform reduces manual coordination, scattered spreadsheets, and repeated follow-up calls. It helps smaller organisations operate with more clarity and structure.", section: 'general' },
      { q: "Can field teams submit reports from mobile devices?", a: "Yes. The workflow is designed to support lightweight submission paths, including uploaded files, captured images, and quick form-based reporting that can later be reviewed centrally.", section: 'general' },
      { q: "What happens after I submit a new ground report?", a: "Submitted reports are processed, extracted, categorized, and surfaced in dashboards or matching flows. Depending on the workflow, staff can then review the record, prioritize it, and trigger volunteer or donor action.", section: 'general' },
      { q: "Can one organisation manage multiple team members?", a: "Yes. Team members can work from the same workspace, review shared dashboards, and collaborate on uploads, assignments, and reports. Role and permission controls can be layered as needed.", section: 'general' },
      { q: "Does ImpactAtlas replace existing survey tools?", a: "Not necessarily. Many teams use it alongside paper surveys, external forms, spreadsheets, and legacy reporting tools. Its main value is turning fragmented information into a more actionable operating picture.", section: 'general' },
      { q: "Can I monitor trends over time, not just current crises?", a: "Yes. Trend views, reports, category distributions, and region-level summaries are meant to help organisations spot recurring issues and rising pressure before they become full emergencies.", section: 'general' },
      { q: "Is volunteer matching automatic or manual?", a: "It can be both. The system can recommend likely matches automatically, but teams can still review, adjust, and confirm assignments manually before sending volunteers into the field.", section: 'general' },
      { q: "Can I create awareness content inside the platform?", a: "Yes. The blog and awareness area can be used to share need explainers, public education content, volunteer stories, and donor-facing updates that strengthen engagement around active issues.", section: 'general' },
      { q: "Can ImpactAtlas help with monthly reporting?", a: "Yes. The platform is built to reduce monthly reporting overhead by collecting data continuously and turning it into dashboards, summaries, and narrative-style updates that are easier to present internally or externally.", section: 'general' },

      { q: "Who can see the data I upload?", a: "By default, uploaded data is intended to be visible only to authorised users within your organisation or workspace. Public-facing views such as donor dashboards should expose only the specific information you choose to share.", section: 'privacy' },
      { q: "Can I export all my data and delete my account?", a: "Yes. Organisations should be able to export their data and request deletion flows when needed. In a production setup, this is commonly handled through admin settings and account support processes.", section: 'privacy' },
      { q: "Is our organisation's data used to train public AI models?", a: "Sensitive operational or humanitarian data should not be reused casually. In a real deployment, organisations should clearly define whether any AI processing is transient, private, or retained, and review vendor policies carefully.", section: 'privacy' },
      { q: "How is sensitive community information protected?", a: "Sensitive information should be protected through access control, least-privilege permissions, secure storage, careful export policies, and limited exposure of personally identifiable details in shared dashboards.", section: 'privacy' },
      { q: "Can donors see personally identifiable beneficiary information?", a: "No, they generally should not. Donor views are best limited to aggregated metrics, campaign outcomes, and anonymised impact summaries unless there is a very specific and justified reason otherwise.", section: 'privacy' },
      { q: "Are volunteer phone numbers and emails visible to everyone?", a: "They should be restricted to users who actually need them for coordination. Operational contact details should not be broadly visible across roles that do not require direct outreach access.", section: 'privacy' },
      { q: "Can we control which staff members can upload, assign, or export?", a: "Yes. A secure workspace should separate permissions for viewers, operators, coordinators, and admins so that sensitive actions like assignment, exporting, or publishing are only available to trusted roles.", section: 'privacy' },
      { q: "Does ImpactAtlas support read-only access for partners?", a: "Yes. Read-only access is useful for donors, advisors, board members, auditors, and partner teams who need visibility without the ability to alter records or assignments.", section: 'privacy' },
      { q: "How long should uploaded files be retained?", a: "Retention policy should be defined by the organisation's operational, legal, and ethical requirements. Some teams keep only what is necessary for reporting and audit trails, while others archive for longitudinal analysis.", section: 'privacy' },
      { q: "Can we remove a report if it was uploaded by mistake?", a: "Yes. Mistaken uploads, duplicate records, or sensitive files should be removable or archivable by authorised admins so that inaccurate or unsafe information does not continue circulating.", section: 'privacy' },
      { q: "Is the donor portal safe to share publicly?", a: "It can be, if the content is intentionally limited to approved campaign summaries, high-level impact numbers, and anonymised reporting. Public sharing should never expose raw operational records by accident.", section: 'privacy' },
      { q: "What happens if a user leaves our organisation?", a: "Their access should be revoked promptly, especially if they had permission to assign volunteers, export reports, or view sensitive field data. Good access hygiene is a key part of data security.", section: 'privacy' },
      { q: "Can we audit who made changes?", a: "A mature deployment should track important actions such as uploads, assignment changes, exports, and edits so administrators can understand what changed, when it changed, and who triggered it.", section: 'privacy' },
      { q: "Should raw beneficiary data be included in exported reports?", a: "Usually no. External reports are best kept aggregated and minimal. Personal data should be included only when truly required, legally justified, and shared through a secure process.", section: 'privacy' },
      { q: "How should we think about consent when uploading field data?", a: "Teams should have a clear consent and handling policy for any personal or sensitive information collected in the field. Ethical data use is especially important when working with vulnerable communities.", section: 'privacy' },
      { q: "Can multiple partner NGOs share one workspace safely?", a: "They can, but only with carefully designed role boundaries, visibility rules, and export controls. Shared workspaces should be structured so one partner does not accidentally access another partner's restricted data.", section: 'privacy' },
      { q: "Is cached login behaviour safe for shared devices?", a: "Shared devices should be treated cautiously. Teams should log out when finished, avoid storing sessions on public machines, and use device-level protections where possible.", section: 'privacy' },
      { q: "Do read-only dashboards mean the data cannot be copied?", a: "Not necessarily. Read-only limits editing, but organisations should still think carefully about what information is shown, because anything visible to a user may still be captured, shared, or exported externally.", section: 'privacy' }
    ];
    function renderFAQ() {
      const gCon = document.getElementById('faq-general');
      const pCon = document.getElementById('faq-privacy');
      if (!gCon) return;
      gCon.innerHTML = ''; pCon.innerHTML = '';
      faqData.forEach((item, i) => {
        const id = 'faq-' + i;
        const html = `
          <div id="${id}" class="glass-card faq-item" style="overflow:hidden; transition: 0.3s;">
            <div style="padding:18px 20px; display:flex; justify-content:space-between; align-items:center; cursor:pointer;" onclick="toggleFAQ(${i})">
              <div style="font-family:Outfit; font-size:14px; color:var(--text-1); font-weight:600; flex:1;">${item.q}</div>
              <div class="faq-chevron" style="font-size:12px; color:var(--text-3); transition:transform 0.3s ease;">▼</div>
            </div>
            <div class="faq-answer" style="max-height:0; overflow:hidden; transition:max-height 0.4s ease; padding:0 20px;">
              <div style="font-family:Outfit; font-size:14px; color:var(--text-2); line-height:1.7; border-top:1px solid var(--glass-border); padding-top:14px; padding-bottom:18px;">${item.a}</div>
            </div>
          </div>
        `;
        if (item.section === 'general') gCon.innerHTML += html;
        else pCon.innerHTML += html;
      });
    }

    function toggleFAQ(n) {
      const item = document.getElementById('faq-' + n);
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-answer').style.maxHeight = '0';
        i.querySelector('.faq-chevron').style.transform = 'rotate(0deg)';
      });
      if (!isOpen) {
        item.classList.add('open');
        item.querySelector('.faq-answer').style.maxHeight = '300px';
        item.querySelector('.faq-chevron').style.transform = 'rotate(180deg)';
      }
    }
    function filterFAQ(query) {
      document.querySelectorAll('.faq-item').forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = (!query || text.includes(query.toLowerCase())) ? 'block' : 'none';
      });
    }

    function showFAQTab(tab) {
      const general = document.getElementById('faq-general');
      const privacy = document.getElementById('faq-privacy');
      if (tab === 'general') {
        if (general) general.style.display = 'block';
        if (privacy) privacy.style.display = 'none';
      } else {
        if (general) general.style.display = 'none';
        if (privacy) privacy.style.display = 'block';
      }
    }

    // --- DONOR PORTAL ---
    const donorPortalState = {
      activeTab: 'overview',
      clothes: {
        step: 1,
        category: 'Winter wear',
        condition: 'Good',
        quantity: 6,
        fulfillment: 'pickup',
        state: 'West Bengal',
        district: 'South 24 Parganas',
        selectedSlotId: '',
        selectedCoordinatorId: null
      },
      blood: {
        step: 1,
        age: 28,
        bloodGroup: 'O-',
        lastDonationDate: '2025-11-15',
        state: 'Odisha',
        selectedSlotId: '',
        selectedCoordinatorId: null
      }
    };

    function persistDonorBookings() {
      localStorage.setItem('impact_donor_bookings', JSON.stringify(app.bookings));
    }

    function getDonationSlots(kind) {
      const source = kind === 'clothes'
        ? [
          { id: 'cloth-1', date: 'Apr 05', time: '09:00 AM', centre: 'Kolkata Sorting Hub', state: 'West Bengal', mode: 'Drop-off', capacity: 6 },
          { id: 'cloth-2', date: 'Apr 05', time: '01:00 PM', centre: 'South Bengal Pickup Route', state: 'West Bengal', mode: 'Pick-up', capacity: 4 },
          { id: 'cloth-3', date: 'Apr 06', time: '11:30 AM', centre: 'Delhi Donation Warehouse', state: 'Delhi', mode: 'Drop-off', capacity: 5 },
          { id: 'cloth-4', date: 'Apr 07', time: '04:00 PM', centre: 'Bhopal Relief Van', state: 'Madhya Pradesh', mode: 'Pick-up', capacity: 3 }
        ]
        : [
          { id: 'blood-1', date: 'Apr 04', time: '08:30 AM', centre: 'Kendrapara District Hospital', state: 'Odisha', mode: 'Blood Drive', capacity: 8 },
          { id: 'blood-2', date: 'Apr 04', time: '01:00 PM', centre: 'Patna Mobile Blood Van', state: 'Bihar', mode: 'Blood Drive', capacity: 6 },
          { id: 'blood-3', date: 'Apr 05', time: '10:00 AM', centre: 'AIIMS Bhubaneswar Camp', state: 'Odisha', mode: 'Blood Drive', capacity: 7 },
          { id: 'blood-4', date: 'Apr 06', time: '03:30 PM', centre: 'Delhi Central Blood Bank', state: 'Delhi', mode: 'Blood Drive', capacity: 10 }
        ];

      return source.map(slot => {
        const reserved = app.bookings.filter(b => b.kind === kind && b.slotId === slot.id).length;
        return { ...slot, remaining: Math.max(0, slot.capacity - reserved) };
      });
    }

    function scoreDonationCoordinators(kind, state) {
      const requiredType = kind === 'clothes' ? 'logistics' : 'medical';
      const requiredSkills = kind === 'clothes'
        ? ['Logistics', 'Pickup Coordination', 'Inventory Sorting']
        : ['Medical', 'Blood Drive', 'Donor Care'];

      return app.volunteers
        .filter(v => v.type === requiredType)
        .map(v => {
          let score = v.matchScore || 70;
          if (v.state === state) score += 12;
          v.skills.forEach(skill => {
            if (requiredSkills.includes(skill)) score += 4;
          });
          return { ...v, score: Math.min(score, 99) };
        })
        .sort((a, b) => b.score - a.score);
    }

    function getCriticalBloodNeed(group) {
      const medicalNeed = app.needs.find(n => n.category === 'Medical' && n.severity === 'Critical') || app.needs[0];
      const surgeries = group === 'O-' ? 3 : group === 'A-' ? 2 : 1;
      return `${group} critically needed - ${surgeries} emergency surgeries pending in ${medicalNeed.district}, ${medicalNeed.state}.`;
    }

    function renderSlotCards(kind) {
      const selectedId = donorPortalState[kind].selectedSlotId;
      return getDonationSlots(kind).map(slot => `
        <button class="glass-card" onclick="selectDonationSlot('${kind}', '${slot.id}')"
          style="padding:16px; text-align:left; border-radius:14px; border:1px solid ${selectedId === slot.id ? 'var(--accent)' : 'var(--glass-border)'}; background:${selectedId === slot.id ? 'var(--accent-dim)' : 'var(--glass)'}; opacity:${slot.remaining === 0 ? 0.45 : 1};" ${slot.remaining === 0 ? 'disabled' : ''}>
          <div style="display:flex; justify-content:space-between; gap:10px; align-items:center;">
            <div style="font-family:Outfit; font-size:14px; color:var(--text-1); font-weight:600;">${slot.date} · ${slot.time}</div>
            <span class="pill" style="margin:0; color:${slot.remaining > 1 ? 'var(--accent)' : 'var(--high)'}; border-color:${slot.remaining > 1 ? 'var(--accent)' : 'var(--high)'};">${slot.remaining}/${slot.capacity}</span>
          </div>
          <div style="font-family:Outfit; font-size:12px; color:var(--text-2); margin-top:8px;">${slot.centre}</div>
          <div style="font-family:Outfit; font-size:11px; color:var(--text-3); margin-top:4px;">${slot.state} · ${slot.mode}</div>
        </button>
      `).join('');
    }

    function renderCoordinatorCards(kind) {
      const state = donorPortalState[kind].state;
      const selectedId = donorPortalState[kind].selectedCoordinatorId;
      return scoreDonationCoordinators(kind, state).map(person => `
        <button class="glass-card" onclick="selectDonationCoordinator('${kind}', ${person.id})"
          style="padding:14px; text-align:left; border-radius:12px; border:1px solid ${selectedId === person.id ? 'var(--accent)' : 'var(--glass-border)'}; background:${selectedId === person.id ? 'var(--accent-dim)' : 'var(--glass)'};">
          <div style="display:flex; justify-content:space-between; gap:12px; align-items:center;">
            <div>
              <div style="font-family:Outfit; font-size:14px; color:var(--text-1); font-weight:600;">${person.name}</div>
              <div style="font-family:Outfit; font-size:12px; color:var(--text-2); margin-top:4px;">${person.state} · ${person.skills.join(', ')}</div>
            </div>
            <div style="font-family:JetBrains Mono; font-size:18px; color:var(--accent);">${person.score}%</div>
          </div>
        </button>
      `).join('');
    }

    function renderClothesPanel() {
      const s = donorPortalState.clothes;
      const selectedSlot = getDonationSlots('clothes').find(slot => slot.id === s.selectedSlotId);
      const selectedCoordinator = scoreDonationCoordinators('clothes', s.state).find(person => person.id === s.selectedCoordinatorId);
      return `
        <div class="glass-card" style="padding:24px;">
          <div style="display:flex; justify-content:space-between; gap:16px; flex-wrap:wrap; margin-bottom:18px;">
            <div>
              <div style="font-family:Outfit; font-size:11px; color:var(--text-3); text-transform:uppercase;">Donate Clothes</div>
              <h3 class="fraunces italic" style="font-size:24px; color:var(--text-1); margin-top:8px;">Step ${s.step} of 3</h3>
              <p style="font-family:Outfit; font-size:14px; color:var(--text-2); line-height:1.6; max-width:560px;">Enter item details, choose a live slot with remaining capacity, then assign a logistics volunteer from the shared pool.</p>
            </div>
            <div class="accent-glass" style="padding:14px 16px; border-radius:14px; max-width:320px;">
              <div style="font-family:Outfit; font-size:12px; color:var(--text-2);">${s.quantity} items · ${s.condition} · ${s.fulfillment}</div>
              <div style="font-family:Outfit; font-size:12px; color:var(--text-3); margin-top:6px;">${selectedSlot ? `${selectedSlot.date}, ${selectedSlot.time}` : 'No slot yet'}${selectedCoordinator ? ` · ${selectedCoordinator.name}` : ''}</div>
            </div>
          </div>
          ${s.step === 1 ? `
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">
              <select id="clothes-category" class="input-field" style="margin-top:0;">${['Winter wear', 'School uniforms', 'Infant clothing', 'Blankets', 'Footwear'].map(v => `<option ${s.category === v ? 'selected' : ''}>${v}</option>`).join('')}</select>
              <select id="clothes-condition" class="input-field" style="margin-top:0;">${['New', 'Excellent', 'Good', 'Needs sorting'].map(v => `<option ${s.condition === v ? 'selected' : ''}>${v}</option>`).join('')}</select>
              <input id="clothes-quantity" class="input-field" type="number" min="1" value="${s.quantity}">
              <select id="clothes-fulfillment" class="input-field" style="margin-top:0;"><option value="drop-off" ${s.fulfillment === 'drop-off' ? 'selected' : ''}>drop-off</option><option value="pickup" ${s.fulfillment === 'pickup' ? 'selected' : ''}>pickup</option></select>
              <select id="clothes-state" class="input-field" style="margin-top:0;">${['West Bengal', 'Delhi', 'Madhya Pradesh', 'Odisha', 'Bihar'].map(v => `<option ${s.state === v ? 'selected' : ''}>${v}</option>`).join('')}</select>
              <input id="clothes-district" class="input-field" value="${s.district}" placeholder="District or locality">
            </div>
            <button class="btn btn-primary" style="margin-top:18px;" onclick="advanceClothesFlow()">Continue to Slots</button>
          ` : s.step === 2 ? `
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">${renderSlotCards('clothes')}</div>
            <div style="display:flex; gap:10px; margin-top:18px;">
              <button class="btn btn-ghost" onclick="setDonorPortalStep('clothes', 1)">Back</button>
              <button class="btn btn-primary" onclick="advanceClothesFlow()" ${s.selectedSlotId ? '' : 'style="opacity:0.5; pointer-events:none;"'}>Continue to Match</button>
            </div>
          ` : `
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px;">
              <div style="display:flex; flex-direction:column; gap:10px;">${renderCoordinatorCards('clothes')}</div>
              <div class="accent-glass" style="padding:16px; border-radius:14px;">
                <div style="font-family:Outfit; font-size:12px; color:var(--text-3); text-transform:uppercase;">Booking Summary</div>
                <div style="font-family:Outfit; font-size:14px; color:var(--text-1); margin-top:10px;">${s.quantity} ${s.category.toLowerCase()} items</div>
                <div style="font-family:Outfit; font-size:12px; color:var(--text-2); margin-top:8px;">${selectedSlot ? `${selectedSlot.date}, ${selectedSlot.time} · ${selectedSlot.centre}` : 'No slot selected'}</div>
                <div style="font-family:Outfit; font-size:12px; color:var(--text-2); margin-top:8px;">Coordinator: ${selectedCoordinator ? selectedCoordinator.name : 'Select a volunteer'}</div>
                <button class="btn btn-primary" style="width:100%; margin-top:18px;" onclick="confirmDonationBooking('clothes')">Confirm Clothes Booking</button>
              </div>
            </div>
          `}
        </div>
      `;
    }

    function renderBloodPanel() {
      const s = donorPortalState.blood;
      const selectedSlot = getDonationSlots('blood').find(slot => slot.id === s.selectedSlotId);
      const selectedCoordinator = scoreDonationCoordinators('blood', s.state).find(person => person.id === s.selectedCoordinatorId);
      return `
        <div class="glass-card" style="padding:24px;">
          <div class="critical-glass" style="padding:16px; border-radius:14px; margin-bottom:18px;">
            <div style="font-family:Outfit; font-size:11px; color:var(--text-3); text-transform:uppercase;">Critical Need Match</div>
            <div style="font-family:Outfit; font-size:14px; color:var(--text-1); margin-top:8px;">${getCriticalBloodNeed(s.bloodGroup)}</div>
          </div>
          ${s.step === 1 ? `
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">
              <input id="blood-age" class="input-field" type="number" min="18" max="65" value="${s.age}">
              <select id="blood-group" class="input-field" style="margin-top:0;">${['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'].map(v => `<option ${s.bloodGroup === v ? 'selected' : ''}>${v}</option>`).join('')}</select>
              <input id="blood-last-date" class="input-field" type="date" value="${s.lastDonationDate}">
              <select id="blood-state" class="input-field" style="margin-top:0;">${['Odisha', 'Bihar', 'Delhi', 'West Bengal'].map(v => `<option ${s.state === v ? 'selected' : ''}>${v}</option>`).join('')}</select>
            </div>
            <button class="btn btn-primary" style="margin-top:18px;" onclick="checkBloodEligibility()">Check Eligibility</button>
          ` : s.step === 2 ? `
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">${renderSlotCards('blood')}</div>
            <div style="display:flex; gap:10px; margin-top:18px;">
              <button class="btn btn-ghost" onclick="setDonorPortalStep('blood', 1)">Back</button>
              <button class="btn btn-primary" onclick="advanceBloodFlow()" ${s.selectedSlotId ? '' : 'style="opacity:0.5; pointer-events:none;"'}>Continue to Match</button>
            </div>
          ` : `
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px;">
              <div style="display:flex; flex-direction:column; gap:10px;">${renderCoordinatorCards('blood')}</div>
              <div class="accent-glass" style="padding:16px; border-radius:14px;">
                <div style="font-family:Outfit; font-size:12px; color:var(--text-3); text-transform:uppercase;">Booking Summary</div>
                <div style="font-family:Outfit; font-size:14px; color:var(--text-1); margin-top:10px;">Blood group ${s.bloodGroup} · Age ${s.age}</div>
                <div style="font-family:Outfit; font-size:12px; color:var(--text-2); margin-top:8px;">${selectedSlot ? `${selectedSlot.date}, ${selectedSlot.time} · ${selectedSlot.centre}` : 'No slot selected'}</div>
                <div style="font-family:Outfit; font-size:12px; color:var(--text-2); margin-top:8px;">Coordinator: ${selectedCoordinator ? selectedCoordinator.name : 'Select a volunteer'}</div>
                <button class="btn btn-primary" style="width:100%; margin-top:18px;" onclick="confirmDonationBooking('blood')">Confirm Blood Donation</button>
              </div>
            </div>
          `}
        </div>
      `;
    }

    function renderBookingsPanel() {
      return `
        <div class="glass-card" style="padding:24px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; flex-wrap:wrap; margin-bottom:18px;">
            <div>
              <div style="font-family:Outfit; font-size:11px; color:var(--text-3); text-transform:uppercase;">My Bookings</div>
              <h3 class="fraunces italic" style="font-size:24px; color:var(--text-1); margin-top:8px;">Confirmed donation sessions</h3>
            </div>
            <div class="accent-glass" style="padding:14px 16px; border-radius:14px;">
              <div style="font-family:JetBrains Mono; font-size:24px; color:var(--accent);">${app.bookings.length}</div>
            </div>
          </div>
          ${app.bookings.length ? [...app.bookings].reverse().map(booking => `
            <div class="glass-card" style="padding:16px; margin-bottom:10px; border-radius:14px;">
              <div style="display:flex; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                <div>
                  <div style="font-family:Outfit; font-size:14px; color:var(--text-1); font-weight:600;">${booking.kind === 'clothes' ? 'Donate Clothes' : 'Donate Blood'}</div>
                  <div style="font-family:Outfit; font-size:12px; color:var(--text-2); margin-top:6px;">${booking.date} · ${booking.time} · ${booking.centre}</div>
                  <div style="font-family:Outfit; font-size:12px; color:var(--text-3); margin-top:6px;">Coordinator: ${booking.coordinatorName}</div>
                </div>
                <div style="text-align:right;">
                  <span class="pill" style="margin:0; color:var(--accent); border-color:var(--accent);">${booking.status}</span>
                  <div style="font-family:Outfit; font-size:12px; color:var(--text-3); margin-top:8px;">Booked ${booking.bookedAt}</div>
                </div>
              </div>
            </div>
          `).join('') : `<div style="padding:18px; font-family:Outfit; color:var(--text-3);">No confirmed sessions yet.</div>`}
        </div>
      `;
    }

    function renderDonorPortal() {
      const cont = document.getElementById('page-donor-portal');
      if (!cont) return;
      cont.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:24px; flex-wrap:wrap; gap:14px;">
          <div>
            <h2 class="fraunces italic" style="font-size:32px; color:var(--text-1); margin:0;">Your Impact</h2>
            <div style="font-family:Outfit; font-size:14px; color:var(--text-2); margin-top:4px;">Q1 2026 · Jan Seva Foundation</div>
          </div>
          <div style="text-align:right;">
            <div style="font-family:Outfit; font-size:11px; color:var(--text-3); margin-bottom:8px;">Read-only · Data updated in real time</div>
            <button class="btn btn-primary btn-sm" onclick="exportImpactReport('donor')">Download Impact Report</button>
          </div>
        </div>

        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:20px;">
          ${[
            ['overview', 'Overview'],
            ['clothes', 'Donate Clothes'],
            ['blood', 'Donate Blood'],
            ['bookings', `My Bookings${app.bookings.length ? ` (${app.bookings.length})` : ''}`]
          ].map(([key, label]) => `
            <button class="btn btn-ghost" onclick="setDonorPortalTab('${key}')"
              style="padding:10px 16px; border-radius:999px; border:1px solid ${donorPortalState.activeTab === key ? 'var(--accent)' : 'var(--glass-border)'}; color:${donorPortalState.activeTab === key ? 'var(--accent)' : 'var(--text-2)'}; background:${donorPortalState.activeTab === key ? 'var(--accent-dim)' : 'transparent'};">
              ${label}
            </button>
          `).join('')}
        </div>

        ${donorPortalState.activeTab === 'overview' ? `
        <div class="glass-card" style="padding:28px; margin-bottom:24px; background:var(--accent-dim); border-color:rgba(0,212,170,0.3);">
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:32px; align-items:start; flex-wrap:wrap;">
            <div>
              <div style="font-family:Outfit; font-size:11px; color:var(--text-3); text-transform:uppercase; letter-spacing:0.1em; margin-bottom:10px;">Make a Donation</div>
              <h3 class="fraunces italic" style="font-size:22px; color:var(--text-1); margin:0 0 6px 0;">Support a crisis directly</h3>
              <p style="font-family:Outfit; font-size:13px; color:var(--text-2); line-height:1.6; margin:0 0 20px 0;">100% of donations reach the field. ImpactAtlas tracks every rupee from payment to resolution.</p>

              <div style="margin-bottom:16px;">
                <label style="font-family:Outfit; font-size:11px; color:var(--text-3); text-transform:uppercase; letter-spacing:0.08em; display:block; margin-bottom:8px;">Select Crisis</label>
                <select id="donate-crisis" class="input-field" style="margin-top:0; width:100%; background:rgba(0,0,0,0.2); border:1px solid rgba(255,255,255,0.12); border-radius:10px; padding:10px 14px; color:var(--text-1); font-family:Outfit; font-size:14px;">
                  <option value="cyclone">🔴 Cyclone Relief — Kendrapara, Odisha</option>
                  <option value="flood">🔴 Flood Relief — South Bengal</option>
                  <option value="drought">🟡 Drought Water Crisis — Bundelkhand</option>
                  <option value="malnutrition">🟡 Child Malnutrition — Bihar</option>
                  <option value="general">🟢 General Fund (AI-allocated)</option>
                </select>
              </div>

              <div style="margin-bottom:16px;">
                <label style="font-family:Outfit; font-size:11px; color:var(--text-3); text-transform:uppercase; letter-spacing:0.08em; display:block; margin-bottom:8px;">Amount</label>
                <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
                  ${[500, 1000, 2500, 5000].map(amt => `
                    <button onclick="setDonationAmount(${amt})" class="donate-preset btn btn-ghost" data-amt="${amt}"
                      style="padding:8px 16px; border-radius:999px; font-family:Outfit; font-size:13px; font-weight:600; border:1px solid var(--glass-border); color:var(--text-2);">
                      ₹${amt.toLocaleString('en-IN')}
                    </button>`).join('')}
                </div>
                <input type="number" id="donate-amount" class="input-field" placeholder="Or enter custom amount (₹)" min="100"
                  style="margin-top:0; width:100%; background:rgba(0,0,0,0.2); border:1px solid rgba(255,255,255,0.12); border-radius:10px; padding:10px 14px; color:var(--text-1); font-family:Outfit; font-size:14px;"
                  oninput="updateDonateImpact(this.value)">
              </div>

              <div style="margin-bottom:20px;">
                <label style="font-family:Outfit; font-size:11px; color:var(--text-3); text-transform:uppercase; letter-spacing:0.08em; display:block; margin-bottom:8px;">Frequency</label>
                <div style="display:flex; gap:8px;">
                  ${['One-time', 'Monthly', 'Quarterly'].map((f, i) => `
                    <button onclick="setFrequency(this)" class="freq-btn btn btn-ghost"
                      style="flex:1; padding:8px 10px; border-radius:999px; font-family:Outfit; font-size:12px; font-weight:600; border:1px solid ${i === 0 ? 'var(--accent)' : 'var(--glass-border)'}; color:${i === 0 ? 'var(--accent)' : 'var(--text-2)'}; background:${i === 0 ? 'var(--accent-dim)' : 'transparent'};">
                      ${f}
                    </button>`).join('')}
                </div>
              </div>

              <button class="btn btn-primary" style="width:100%; padding:14px; font-size:15px; font-family:Outfit; font-weight:600; border-radius:12px;"
                onclick="processDonation()">
                Donate Now →
              </button>
              <div style="font-family:Outfit; font-size:11px; color:var(--text-3); text-align:center; margin-top:10px;">🔒 Secure · Tracked on ImpactAtlas · 80G Tax Benefit</div>
            </div>

            <div>
              <div style="font-family:Outfit; font-size:11px; color:var(--text-3); text-transform:uppercase; letter-spacing:0.1em; margin-bottom:10px;">Your Donation Impact</div>
              <div id="impact-preview" class="glass-card" style="padding:20px; border-radius:12px;">
                <div style="font-family:Outfit; font-size:13px; color:var(--text-2); margin-bottom:16px; line-height:1.6;">Select an amount to see its real-world impact.</div>
                <div style="display:flex; flex-direction:column; gap:10px;" id="impact-rows">
                  <div style="display:flex; align-items:center; gap:10px; opacity:0.4;">
                    <span style="font-size:20px;">🏥</span>
                    <span style="font-family:Outfit; font-size:13px; color:var(--text-1);">Medical kits for N families</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; opacity:0.4;">
                    <span style="font-size:20px;">🍱</span>
                    <span style="font-family:Outfit; font-size:13px; color:var(--text-1);">Food packets for N days</span>
                  </div>
                  <div style="display:flex; align-items:center; gap:10px; opacity:0.4;">
                    <span style="font-size:20px;">💧</span>
                    <span style="font-family:Outfit; font-size:13px; color:var(--text-1);">Clean water for N people</span>
                  </div>
                </div>
              </div>

              <div class="glass-card" style="padding:16px; margin-top:14px; border-radius:12px;">
                <div style="font-family:Outfit; font-size:11px; color:var(--text-3); text-transform:uppercase; margin-bottom:10px;">Your Donation History</div>
                ${[
                  { date: 'Mar 12, 2026', cause: 'Cyclone Relief', amt: '₹2,500', status: 'Deployed' },
                  { date: 'Feb 8, 2026', cause: 'Child Nutrition', amt: '₹1,000', status: 'Resolved' },
                  { date: 'Jan 20, 2026', cause: 'Flood Relief', amt: '₹5,000', status: 'Resolved' }
                ].map(d => `
                  <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid var(--glass-border); font-family:Outfit;">
                    <div>
                      <div style="font-size:13px; color:var(--text-1); font-weight:600;">${d.cause}</div>
                      <div style="font-size:11px; color:var(--text-3);">${d.date}</div>
                    </div>
                    <div style="text-align:right;">
                      <div style="font-family:JetBrains Mono; font-size:13px; color:var(--accent);">${d.amt}</div>
                      <span style="font-size:10px; padding:2px 8px; border-radius:999px; background:var(--accent-dim); color:var(--accent); border:1px solid rgba(0,212,170,0.25);">${d.status}</span>
                    </div>
                  </div>`).join('')}
              </div>
            </div>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px,1fr)); gap:14px; margin-bottom:20px;">
          <div class="glass-card" style="text-align:center; padding:22px 16px;">
            <div style="font-family:JetBrains Mono; font-size:40px; color:var(--accent);">3,200</div>
            <div style="font-family:Outfit; font-size:12px; color:var(--text-2); margin-top:6px;">People Reached</div>
          </div>
          <div class="glass-card" style="text-align:center; padding:22px 16px;">
            <div style="font-family:JetBrains Mono; font-size:40px; color:var(--accent);">6</div>
            <div style="font-family:Outfit; font-size:12px; color:var(--text-2); margin-top:6px;">States Covered</div>
          </div>
          <div class="glass-card" style="text-align:center; padding:22px 16px;">
            <div style="font-family:JetBrains Mono; font-size:40px; color:var(--accent);">89%</div>
            <div style="font-family:Outfit; font-size:12px; color:var(--text-2); margin-top:6px;">Issues Resolved</div>
          </div>
          <div class="glass-card" style="text-align:center; padding:22px 16px;">
            <div style="font-family:JetBrains Mono; font-size:40px; color:var(--accent);">47</div>
            <div style="font-family:Outfit; font-size:12px; color:var(--text-2); margin-top:6px;">Volunteers Deployed</div>
          </div>
        </div>

        <div class="glass-card" style="padding:20px 24px; margin-bottom:20px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <div style="font-family:Outfit; font-size:13px; color:var(--text-2);">Progress toward annual target</div>
            <div style="font-family:Outfit; font-size:13px; color:var(--accent); font-weight:600;">67% · On Track</div>
          </div>
          <div style="width:100%; height:8px; background:var(--glass); border-radius:999px;">
            <div id="donor-progress" style="height:8px; background:linear-gradient(90deg, rgba(0,212,170,0.6), var(--accent)); border-radius:999px; width:0%; transition:width 0.8s ease 0.3s;"></div>
          </div>
        </div>

        <div class="glass-card" style="padding:22px 24px; margin-bottom:20px;">
          <div style="font-family:Outfit; font-size:14px; color:var(--text-2); font-weight:600; margin-bottom:16px;">Impact by Category</div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${[{ n: 'Healthcare', p: 28 }, { n: 'Food', p: 22 }, { n: 'Shelter', p: 18 }, { n: 'Water', p: 14 }, { n: 'Education', p: 8 }, { n: 'Livelihood', p: 4 }, { n: 'Safety', p: 2 }, { n: 'Sanitation', p: 2 }, { n: 'Childcare', p: 1 }, { n: 'Elderly', p: 1 }]
              .map(c => `
              <div style="display:flex; align-items:center; gap:12px;">
                <div style="font-family:Outfit; font-size:12px; color:var(--text-1); width:110px; flex-shrink:0;">${c.n}</div>
                <div style="flex:1; height:6px; background:var(--glass); border-radius:999px;">
                  <div class="cat-fill" data-pct="${c.p}" style="height:6px; background:var(--accent); border-radius:999px; width:0%; transition:width 0.6s ease;"></div>
                </div>
                <div style="font-family:JetBrains Mono; font-size:12px; color:var(--text-2); width:36px; text-align:right;">${c.p}%</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="accent-glass" style="padding:18px 24px; border-radius:var(--radius-lg);">
          <div style="font-family:Outfit; font-size:11px; color:var(--text-3); text-transform:uppercase;">Volunteer Impact</div>
          <div style="font-family:Outfit; font-size:14px; color:var(--text-1); margin-top:4px;">47 volunteers deployed across 6 states in Q1 2026</div>
          <div style="display:flex; gap:24px; flex-wrap:wrap; margin-top:12px;">
            <div><div style="font-family:JetBrains Mono; font-size:18px; color:var(--accent);">34 tasks</div><div style="font-family:Outfit; font-size:11px; color:var(--text-3);">Completed</div></div>
            <div><div style="font-family:JetBrains Mono; font-size:18px; color:var(--accent);">18 hrs</div><div style="font-family:Outfit; font-size:11px; color:var(--text-3);">Avg response</div></div>
            <div><div style="font-family:JetBrains Mono; font-size:18px; color:var(--accent);">₹4.8Cr</div><div style="font-family:Outfit; font-size:11px; color:var(--text-3);">Aid coordinated</div></div>
          </div>
        </div>
        ` : donorPortalState.activeTab === 'clothes' ? renderClothesPanel() : donorPortalState.activeTab === 'blood' ? renderBloodPanel() : renderBookingsPanel()}
      `;
      setTimeout(() => {
        const prog = document.getElementById('donor-progress');
        if (prog) prog.style.width = '67%';
        document.querySelectorAll('.cat-fill').forEach(el => {
          el.style.width = el.dataset.pct + '%';
        });
      }, 200);
    }

    window.setDonorPortalTab = function (tab) {
      donorPortalState.activeTab = tab;
      renderDonorPortal();
    };

    window.setDonorPortalStep = function (kind, step) {
      donorPortalState[kind].step = step;
      renderDonorPortal();
    };

    window.advanceClothesFlow = function () {
      const s = donorPortalState.clothes;
      if (s.step === 1) {
        s.category = document.getElementById('clothes-category').value;
        s.condition = document.getElementById('clothes-condition').value;
        s.quantity = Math.max(1, parseInt(document.getElementById('clothes-quantity').value, 10) || 1);
        s.fulfillment = document.getElementById('clothes-fulfillment').value;
        s.state = document.getElementById('clothes-state').value;
        s.district = document.getElementById('clothes-district').value || s.state;
        s.step = 2;
      } else if (s.step === 2) {
        if (!s.selectedSlotId) {
          showToast('Choose an available slot first.');
          return;
        }
        s.step = 3;
      }
      renderDonorPortal();
    };

    window.checkBloodEligibility = function () {
      const s = donorPortalState.blood;
      s.age = parseInt(document.getElementById('blood-age').value, 10) || 0;
      s.bloodGroup = document.getElementById('blood-group').value;
      s.lastDonationDate = document.getElementById('blood-last-date').value;
      s.state = document.getElementById('blood-state').value;

      const today = new Date('2026-04-03T00:00:00');
      const lastDate = s.lastDonationDate ? new Date(s.lastDonationDate) : null;
      const daysSince = lastDate ? Math.floor((today - lastDate) / (1000 * 60 * 60 * 24)) : 365;
      const eligible = s.age >= 18 && s.age <= 65 && daysSince >= 90;

      if (!eligible) {
        showToast('This donor is not eligible yet. Age must be 18-65 and last donation should be at least 90 days ago.');
        return;
      }

      s.step = 2;
      showToast(`Eligible to donate ${s.bloodGroup}. Matching an urgent drive now.`);
      renderDonorPortal();
    };

    window.advanceBloodFlow = function () {
      if (!donorPortalState.blood.selectedSlotId) {
        showToast('Choose a blood donation slot first.');
        return;
      }
      donorPortalState.blood.step = 3;
      renderDonorPortal();
    };

    window.selectDonationSlot = function (kind, slotId) {
      donorPortalState[kind].selectedSlotId = slotId;
      renderDonorPortal();
    };

    window.selectDonationCoordinator = function (kind, coordinatorId) {
      donorPortalState[kind].selectedCoordinatorId = coordinatorId;
      renderDonorPortal();
    };

    window.confirmDonationBooking = function (kind) {
      const state = donorPortalState[kind];
      const slot = getDonationSlots(kind).find(item => item.id === state.selectedSlotId);
      const coordinator = scoreDonationCoordinators(kind, state.state).find(person => person.id === state.selectedCoordinatorId);

      if (!slot || !coordinator) {
        showToast('Select both a slot and a coordinator before confirming.');
        return;
      }

      const bookingRecord = {
        id: `${kind}-${Date.now()}`,
        kind,
        slotId: slot.id,
        date: slot.date,
        time: slot.time,
        centre: slot.centre,
        coordinatorId: coordinator.id,
        coordinatorName: coordinator.name,
        status: 'Confirmed',
        bookedAt: new Date().toISOString(),
        userUid: app.user?.uid || null
      };
      app.bookings.push(bookingRecord);
      persistDonorBookings();
      void setFirestoreRecord('bookings', bookingRecord.id, bookingRecord);

      state.step = 1;
      state.selectedSlotId = '';
      state.selectedCoordinatorId = null;
      donorPortalState.activeTab = 'bookings';
      showToast(`${kind === 'clothes' ? 'Clothes' : 'Blood'} donation booked successfully.`);
      renderDonorPortal();
    };

    window.setDonationAmount = function (amt) {
      document.getElementById('donate-amount').value = amt;
      document.querySelectorAll('.donate-preset').forEach(b => {
        const active = parseInt(b.dataset.amt, 10) === amt;
        b.style.borderColor = active ? 'var(--accent)' : 'var(--glass-border)';
        b.style.color = active ? 'var(--accent)' : 'var(--text-2)';
        b.style.background = active ? 'var(--accent-dim)' : 'transparent';
      });
      updateDonateImpact(amt);
    };

    window.setFrequency = function (el) {
      document.querySelectorAll('.freq-btn').forEach(b => {
        b.style.borderColor = 'var(--glass-border)';
        b.style.color = 'var(--text-2)';
        b.style.background = 'transparent';
      });
      el.style.borderColor = 'var(--accent)';
      el.style.color = 'var(--accent)';
      el.style.background = 'var(--accent-dim)';
    };

    window.updateDonateImpact = function (val) {
      const amt = parseInt(val, 10) || 0;
      const rows = document.getElementById('impact-rows');
      if (!rows) return;
      const kits = Math.max(1, Math.floor(amt / 250));
      const packets = Math.max(1, Math.floor(amt / 80));
      const water = Math.max(1, Math.floor(amt / 150));
      rows.innerHTML = `
        <div style="display:flex; align-items:center; gap:10px;">
          <span style="font-size:20px;">🏥</span>
          <span style="font-family:Outfit; font-size:13px; color:var(--text-1);">Medical kits for <b style="color:var(--accent);">${kits}</b> ${kits === 1 ? 'family' : 'families'}</span>
        </div>
        <div style="display:flex; align-items:center; gap:10px;">
          <span style="font-size:20px;">🍱</span>
          <span style="font-family:Outfit; font-size:13px; color:var(--text-1);">Food packets for <b style="color:var(--accent);">${packets}</b> days</span>
        </div>
        <div style="display:flex; align-items:center; gap:10px;">
          <span style="font-size:20px;">💧</span>
          <span style="font-family:Outfit; font-size:13px; color:var(--text-1);">Clean water for <b style="color:var(--accent);">${water}</b> people</span>
        </div>
      `;
    };

   window.processDonation = function () {
  const amtInput = document.getElementById('donate-amount');
  const crisis = document.getElementById('donate-crisis');

  const amt = parseInt(amtInput?.value, 10);

  // 🔴 Validation
  if (!amt || amt < 100) {
    showToast('Please enter a minimum donation of ₹100.');
    return;
  }

  // 🟢 Get crisis name safely
  const crisisName = crisis
    ? crisis.options[crisis.selectedIndex].text
    : 'General Fund';

  // 🟢 Get logged-in user (important for your app)
  const user = window.app?.user;

  if (!user) {
    showToast("Please login before donating.");
    return;
  }

  // 🟢 Show success toast
  showToast(`Processing ₹${amt.toLocaleString('en-IN')} for ${crisisName}...`);

  // 🔥 Debug (VERY IMPORTANT)
  console.log("🔥 Donation Details:", {
    amount: amt,
    crisis: crisisName,
    user: user
  });

  const donationRecord = {
    id: `donation-${Date.now()}`,
    userUid: user.uid || null,
    userName: user.name || '',
    amount: amt,
    crisis: crisisName,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  void setFirestoreRecord('donations', donationRecord.id, donationRecord);

  // 👉 OPTIONAL: reset input after donation
  amtInput.value = "";
};

    // --- SURVEY BUILDER ---
    let fieldCounter = 0;
    function initSurveyBuilder() {
      const list = document.getElementById('fields-list');
      if (list) list.innerHTML = '';
      const count = document.getElementById('field-count');
      if (count) count.textContent = '0 fields';

      fieldCounter = 0;
      addField('Dropdown', 'State / District');
      addField('Dropdown', 'Primary Community Need');
      addField('Rating', 'Urgency Level (1–5)');
    }

    function addField(type, label) {
      const id = 'field-' + (++fieldCounter);
      const card = document.createElement('div');
      card.id = id;
      card.className = 'glass-card field-card';
      card.style.cssText = 'padding:14px 16px; border-radius:10px; display:flex; align-items:center; gap:12px; margin-bottom: 8px; background: var(--glass);';
      card.innerHTML = `
        <span style="font-size:16px; color:var(--text-3); cursor:grab; user-select:none;">⋮⋮</span>
        <div style="flex:1">
          <input class="input" style="font-size:13px; padding:5px 8px; border-radius:6px; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.1);" value="${label || 'New ' + type + ' field'}">
          <span class="badge-cat" style="margin-top:6px; display:inline-block;">${type}</span>
        </div>
        <div style="display:flex; flex-direction:column; gap:4px;">
          <button onclick="moveField('${id}', -1)" style="background:none; border:none; color:var(--text-3); cursor:pointer; font-size:12px; padding:2px 6px;" title="Move up">↑</button>
          <button onclick="moveField('${id}', 1)" style="background:none; border:none; color:var(--text-3); cursor:pointer; font-size:12px; padding:2px 6px;" title="Move down">↓</button>
        </div>
        <button onclick="removeField('${id}')" style="background:none; border:none; color:var(--text-3); cursor:pointer; font-size:18px; padding:2px 8px;" title="Remove">×</button>
      `;
      const list = document.getElementById('fields-list');
      if (list) list.appendChild(card);
      updateFieldCount();
    }

    function removeField(id) {
      const el = document.getElementById(id);
      if (el) el.remove();
      updateFieldCount();
    }

    function moveField(id, dir) {
      const el = document.getElementById(id);
      const list = document.getElementById('fields-list');
      if (dir === -1 && el.previousElementSibling) {
        list.insertBefore(el, el.previousElementSibling);
      } else if (dir === 1 && el.nextElementSibling) {
        list.insertBefore(el.nextElementSibling, el);
      }
    }

    function updateFieldCount() {
      const list = document.getElementById('fields-list');
      if (!list) return;
      const n = list.querySelectorAll('.field-card').length;
      document.getElementById('field-count').textContent = n + ' field' + (n !== 1 ? 's' : '');
    }

    function escapeHtml(text) {
      const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;', '/': '&#x2F;' };
      return text.replace(/[&<>"'\/]/g, s => map[s]);
    }

    function openPreviewModal() {
      const fields = document.querySelectorAll('.field-card');
      const fieldsHtml = Array.from(fields).map(f => {
        const rawLabel = f.querySelector('input').value;
        const label = escapeHtml(rawLabel);
        const type = f.querySelector('.badge-cat').textContent;
        let inputHtml = `<input type="${type === 'Number' ? 'number' : 'text'}" class="input-field" placeholder="${label}...">`;

        if (type === 'Rating') {
          inputHtml = '<div style="display:flex;gap:6px">' + [1, 2, 3, 4, 5].map(n => `<span style="font-size:20px;cursor:pointer;color:var(--text-3)" onclick="this.parentNode.querySelectorAll('span').forEach((s,i)=>s.style.color=i<=this.dataset.i?'#FFB020':'var(--text-3)')" data-i="${n - 1}">★</span>`).join('') + '</div>';
        } else if (type === 'Yes/No') {
          inputHtml = '<div style="display:flex;gap:8px">' + ['Yes', 'No'].map(o => `<button class="btn btn-ghost btn-sm">${o}</button>`).join('') + '</div>';
        } else if (type === 'Geo-pin') {
          inputHtml = '<div style="color:var(--accent);font-size:13px; font-family:Outfit;"><span style="margin-right:6px">📍</span>Location will be captured automatically</div>';
        } else if (type === 'Photo') {
          inputHtml = '<input type="file" accept="image/*" class="input-field" style="padding:6px; background:transparent;">';
        } else if (type === 'Dropdown') {
          inputHtml = '<select class="select"><option>Select...</option>' + ['Food', 'Healthcare', 'Shelter', 'Water'].map(o => `<option>${o}</option>`).join('') + '</select>';
        }

        return `<div style="margin-bottom:16px">
          <label style="font-family:Outfit; font-size:12px; color:var(--text-3); text-transform:uppercase; letter-spacing:0.06em; display:block; margin-bottom:6px">${label}</label>
          ${inputHtml}
        </div>`;
      }).join('');

      const modal = document.getElementById('modal-preview');
      modal.querySelector('.modal-title').textContent = document.getElementById('survey-name-input')?.value || 'Survey Preview';
      modal.querySelector('.modal-body').innerHTML = fieldsHtml;
      document.getElementById('gen-overlay').style.display = 'block';
      modal.style.display = 'flex';
      trapModalFocus(modal);
    }

    function openPublishModal() {
      document.getElementById('gen-overlay').style.display = 'block';
      document.getElementById('modal-publish').style.display = 'block';
      trapModalFocus(document.getElementById('modal-publish'));
    }

    function closePreviewModal() {
      document.getElementById('modal-preview').style.display = 'none';
      document.getElementById('gen-overlay').style.display = 'none';
      removeModalFocusTrap();
    }

    function closePublishModal() {
      document.getElementById('modal-publish').style.display = 'none';
      const blogModal = document.getElementById('modal-blog');
      if (blogModal) blogModal.style.display = 'none';
      document.getElementById('gen-overlay').style.display = 'none';
      removeModalFocusTrap();
    }

    // Modal Focus Management
    let currentModalFocusElements = { first: null, last: null };

    function trapModalFocus(modalElement) {
      if (!modalElement) return;
      const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
      const focusableContent = modalElement.querySelectorAll(focusableElements);
      if (focusableContent.length === 0) return;

      currentModalFocusElements.first = focusableContent[0];
      currentModalFocusElements.last = focusableContent[focusableContent.length - 1];

      // Move focus into modal
      setTimeout(() => {
        if (currentModalFocusElements.first) currentModalFocusElements.first.focus();
      }, 50);

      document.addEventListener('keydown', handleModalKeyup);
    }

    function removeModalFocusTrap() {
      currentModalFocusElements = { first: null, last: null };
      document.removeEventListener('keydown', handleModalKeyup);
    }

    function handleModalKeyup(e) {
      if (e.key === 'Escape') {
        const previewModal = document.getElementById('modal-preview');
        const publishModal = document.getElementById('modal-publish');
        const blogModal = document.getElementById('modal-blog');
        if (previewModal && previewModal.style.display !== 'none') {
          closePreviewModal();
          return;
        }
        if (publishModal && publishModal.style.display !== 'none') {
          closePublishModal();
          return;
        }
        if (blogModal && blogModal.style.display !== 'none') {
          closeBlogModal();
          return;
        }
      }

      if (e.key === 'Tab' && (currentModalFocusElements.first && currentModalFocusElements.last)) {
        if (e.shiftKey) {
          if (document.activeElement === currentModalFocusElements.first) {
            currentModalFocusElements.last.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === currentModalFocusElements.last) {
            currentModalFocusElements.first.focus();
            e.preventDefault();
          }
        }
      }
    }

    // --- SETTINGS ---
    function showSettingsTab(name) {
      const tabs = document.querySelectorAll('.settings-tab-content');
      if (tabs && tabs.length > 0) {
        tabs.forEach(t => t.style.display = 'none');
      }
      const tabContent = document.getElementById('stab-' + name);
      if (tabContent) tabContent.style.display = 'block';

      const settingsTabs = document.querySelectorAll('.settings-tab');
      if (settingsTabs && settingsTabs.length > 0) {
        settingsTabs.forEach(t => {
          t.classList.toggle('active', t.dataset.tab === name);
          t.style.color = (t.dataset.tab === name) ? 'var(--text-1)' : 'var(--text-2)';
          t.style.borderBottomColor = (t.dataset.tab === name) ? 'var(--accent)' : 'transparent';
        });
      }

      if (name === 'team') {
        const teamList = document.getElementById('team-list');
        if (teamList && teamList.children.length === 0) {
          if (!window.teamMembers) {
            window.teamMembers = [
              { name: 'Rajesh Kumar', email: 'rajesh@ngofund.org', role: 'Director', status: 'Active' },
              { name: 'Priya Sharma', email: 'priya@ngofund.org', role: 'Coordinator', status: 'Active' },
              { name: 'Amit Singh', email: 'amit@ngofund.org', role: 'Field Manager', status: 'Inactive' },
              { name: 'Sneha Das', email: 'sneha@ngofund.org', role: 'Analytics', status: 'Active' }
            ];
          }
          teamList.innerHTML = window.teamMembers.map((m, idx) => `
            <div class="glass-card" data-member-index="${idx}" style="padding: 14px 18px; display: grid; grid-template-columns: 32px 1fr 140px 100px 30px; gap: 14px; align-items: center;">
              <div style="width: 32px; height: 32px; border-radius: 50%; background: var(--accent-dim); display: flex; align-items: center; justify-content: center; font-family: Outfit; font-size: 12px; color: var(--accent);">
                ${m.name[0]}
              </div>
              <div>
                <div style="font-family: Outfit; font-size: 14px; color: var(--text-1); font-weight: 600;">${m.name}</div>
                <div style="font-family: Outfit; font-size: 11px; color: var(--text-3); margin-top: 2px;">${m.email}</div>
              </div>
              <div><span class="badge-role">${m.role}</span></div>
              <div><span class="badge-${m.status === 'Active' ? 'moderate' : 'high'}">${m.status}</span></div>
              <button style="background: none; border: none; color: var(--text-3); cursor: pointer; font-size: 18px;" class="remove-member-btn" data-member-name="${m.name}">&times;</button>
            </div>
          `).join('');

          // Attach click listeners for persistent team member removal
          document.querySelectorAll('.remove-member-btn').forEach(btn => {
            btn.addEventListener('click', function () {
              const memberName = this.dataset.memberName;
              // Update persistent state array before DOM changes
              if (window.teamMembers) {
                window.teamMembers = window.teamMembers.filter(m => m.name !== memberName);
              }
              this.closest('.glass-card').remove(); // Actually remove from DOM to keep match with state
              showToast(memberName + ' removed.', 'success');
            });
          });
        }
      }
    }

    window.updateReportPreview = updateReportPreview;
    window.renderBlog = renderBlog;
    window.openBlogPost = openBlogPost;
    window.closeBlogModal = closeBlogModal;
    window.renderLeaderboard = renderLeaderboard;
    window.renderFAQ = renderFAQ;
    window.toggleFAQ = toggleFAQ;
    window.filterFAQ = filterFAQ;
    window.showFAQTab = showFAQTab;
    window.renderDonorPortal = renderDonorPortal;
    window.initSurveyBuilder = initSurveyBuilder;
    window.addField = addField;
    window.removeField = removeField;
    window.moveField = moveField;
    window.openPreviewModal = openPreviewModal;
    window.openPublishModal = openPublishModal;
    window.showSettingsTab = showSettingsTab;

    // Initialize blog tab click handlers
    document.addEventListener('DOMContentLoaded', function () {
      const blogTabs = document.querySelectorAll('.blog-tab');
      if (blogTabs && blogTabs.length > 0) {
        blogTabs.forEach(tab => {
          tab.addEventListener('click', function () {
            const tabName = this.getAttribute('data-tab');
            if (typeof renderBlog === 'function') renderBlog(tabName);
          });
        });
      }

      // Initialize leaderboard tab click handlers
      const leaderboardDonorsTab = document.getElementById('leaderboard-donors-tab');
      const leaderboardVolsTab = document.getElementById('leaderboard-vols-tab');
      if (leaderboardDonorsTab) {
        leaderboardDonorsTab.addEventListener('click', function () {
          if (typeof renderLeaderboard === 'function') renderLeaderboard('donors');
        });
      }
      if (leaderboardVolsTab) {
        leaderboardVolsTab.addEventListener('click', function () {
          if (typeof renderLeaderboard === 'function') renderLeaderboard('volunteers');
        });
      }

      // Initialize settings tab click handlers
      const settingsTabs = document.querySelectorAll('.settings-tab');
      if (settingsTabs && settingsTabs.length > 0) {
        settingsTabs.forEach(tab => {
          const onClickAttr = tab.getAttribute('onclick');
          if (!onClickAttr) {
            tab.addEventListener('click', function () {
              const tabName = this.getAttribute('data-tab');
              if (typeof showSettingsTab === 'function') showSettingsTab(tabName);
            });
          }
        });
      }
    }, false);

    // Export HTML global functions
    window.openModal = openModal;
    window.toggleMobileNav = toggleMobileNav;
    window.toastGoogle = toastGoogle;
    window.closeModal = closeModal;
    window.switchTab = switchTab;
    window.validateSignIn = validateSignIn;
    window.validateSignUp = validateSignUp;
    window.navTo = navTo;
    window.logoutApp = logoutApp;
    window.showToast = showToast;
    window.openPreviewModal = openPreviewModal;
    window.closePreviewModal = closePreviewModal;
    window.openPublishModal = openPublishModal;
    window.closePublishModal = closePublishModal;
    window.exportImpactReport = exportImpactReport;

    // Custom Cursor Logic
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');

    window.addEventListener('mousemove', function (e) {
      if (cursorDot && cursorOutline) {
        cursorDot.style.left = e.clientX + 'px';
        cursorDot.style.top = e.clientY + 'px';

        cursorOutline.style.left = e.clientX + 'px';
        cursorOutline.style.top = e.clientY + 'px';
      }
    }, { capture: true, passive: true });

    const setupCursorHover = () => {
      document.querySelectorAll('a, button, .hover, input, select, textarea, [onclick], .state-row, .need-card').forEach(el => {
        if (!el.dataset.cursorBound) {
          el.addEventListener('mouseenter', () => {
            if (cursorOutline) cursorOutline.classList.add('hover-active');
          });
          el.addEventListener('mouseleave', () => {
            if (cursorOutline) cursorOutline.classList.remove('hover-active');
          });
          el.dataset.cursorBound = "true";
        }
      });
    };

    const setupSelectCarets = () => {
      document.querySelectorAll('select').forEach(el => {
        if (el.dataset.selectCaretBound) return;

        const openCaret = () => el.classList.add('select-open');
        const closeCaret = () => el.classList.remove('select-open');

        el.addEventListener('focus', openCaret);
        el.addEventListener('mousedown', openCaret);
        el.addEventListener('touchstart', openCaret, { passive: true });
        el.addEventListener('blur', closeCaret);
        el.addEventListener('change', () => setTimeout(closeCaret, 0));
        el.addEventListener('keydown', event => {
          if (event.key === 'Escape' || event.key === 'Enter' || event.key === 'Tab') {
            setTimeout(closeCaret, 0);
          } else if (event.key === ' ' || event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            openCaret();
          }
        });

        el.dataset.selectCaretBound = 'true';
      });
    };

    setupCursorHover();
    setupSelectCarets();
    const cursorObserver = new MutationObserver((mutations) => {
      let needsSetup = false;
      mutations.forEach(mutation => {
        if (mutation.addedNodes.length > 0) needsSetup = true;
      });
      if (needsSetup) {
        setTimeout(setupCursorHover, 50);
        setTimeout(setupSelectCarets, 50);
      }
    });
    cursorObserver.observe(document.body, { childList: true, subtree: true });

    console.log('ImpactAtlas v1.1 Shell Ready: Logic modules initialized.');
    void processPendingFirebaseUser();

    // Initialize Leaflet preview map after the card has painted.
    setTimeout(function () {
      const previewEl = document.getElementById('map');
      if (!previewEl) return;

      var map = L.map('map').setView([20.5937, 78.9629], 4);
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap © CARTO'
      }).addTo(map);

      var heat = L.heatLayer([
        [25.0961, 85.3131, 1.0],
        [26.8467, 80.9462, 0.8],
        [27.0238, 74.2179, 0.7],
        [19.7515, 75.7139, 0.6],
        [22.9868, 87.8550, 0.5]
      ], {
        radius: 20,
        blur: 15,
        maxZoom: 10,
        gradient: { 0.4: 'blue', 0.6: 'cyan', 0.7: 'lime', 0.8: 'yellow', 1.0: 'red' }
      }).addTo(map);

      map.invalidateSize();
    }, 500);
