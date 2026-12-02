  <!-- AUTH MODAL -->
  <div id="auth-overlay"
    style="position:fixed; inset:0; z-index:9000; background:rgba(5,8,16,0.7); backdrop-filter:blur(8px); opacity:0; pointer-events:none; transition:0.3s ease; display:none;">
  </div>

  <div id="auth-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"
    style="position:fixed; top:50%; left:50%; transform:translate(-50%, calc(-50% + 20px)); z-index:9001; opacity:0; pointer-events:none; max-width:440px; width:calc(100% - 48px); max-height: 90vh; overflow-y: auto; padding:40px 36px; transition:0.4s cubic-bezier(0.16,1,0.3,1); display:none;"
    class="glass-card">

    <div class="flex justify-between items-center">
      <div class="fraunces" style="font-size:20px; color:var(--text-1); font-weight:500;">
        ImpactAtlas<span aria-hidden="true"
          style="display:inline-block; width:6px; height:6px; background:var(--accent); border-radius:50%; margin-left:3px; vertical-align:middle;"></span><span
          id="modal-title" class="sr-only"
          style="position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); border:0;">Authentication</span>
      </div>
      <button onclick="closeModal()" aria-label="Close modal"
        style="color:var(--text-3); font-size:24px; line-height:1;" onmouseover="this.style.color='var(--text-1)'"
        onmouseout="this.style.color='var(--text-3)'">×</button>
    </div>

    <!-- TABS -->
    <div class="flex" style="gap:0; margin-top:28px;">
      <button id="tab-signIn" onclick="switchTab('signIn')"
        style="flex:1; font-size:14px; padding-bottom:12px; border-bottom:2px solid var(--accent); color:var(--text-1);">Sign
        In</button>
      <button id="tab-signUp" onclick="switchTab('signUp')"
        style="flex:1; font-size:14px; padding-bottom:12px; border-bottom:2px solid transparent; color:var(--text-3);">Create
        Account</button>
    </div>

    <!-- FORMS WRAPPER -->
    <div style="position:relative; margin-top:24px; min-height:300px;">
      <style>
        .input-field {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--glass-border);
          border-radius: 10px;
          padding: 12px 16px;
          color: var(--text-1);
          font-family: 'Outfit';
          font-size: 14px;
          width: 100%;
          margin-top: 16px;
          outline: none;
          transition: 0.2s ease;
        }

        .input-field:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(0, 212, 170, 0.12);
        }

        .input-field::placeholder {
          color: var(--text-3);
        }

        .form-pane {
          width: 100%;
          transition: 0.2s opacity;
          display: none;
        }

        .form-pane.active-pane {
          display: block;
          opacity: 1;
        }

        .divider {
          display: flex;
          align-items: center;
          margin: 20px 0;
          font-size: 12px;
          color: var(--text-3);
          gap: 12px;
        }

        .divider::before,
        .divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: var(--glass-border);
        }
      </style>

      <!-- SIGN IN FORM -->
      <form id="form-signIn" class="form-pane active-pane" onsubmit="event.preventDefault(); validateSignIn();">
        <button type="button" class="btn btn-google" style="width:100%; display:flex; justify-content:center;"
          onclick="toastGoogle();">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Continue with Google
        </button>
        <div class="divider">or</div>

        <div>
          <label for="si-email"
            style="display:block; font-size:11px; color:var(--text-3); text-transform:uppercase; letter-spacing:0.08em; margin-bottom:8px;">Email
            Address</label>
          <input type="email" id="si-email" class="input-field" placeholder="Email address" aria-label="Email address"
            required>
        </div>

        <div style="position:relative; margin-top:20px;">
          <input type="password" id="si-pass" class="input-field" placeholder="Password" aria-label="Password"
            style="margin-top:0;" required>
          <button type="button"
            style="position:absolute; right:16px; top:12px; font-size:12px; color:var(--text-3); background:none; border:none; cursor:pointer;"
            onmouseover="this.style.color='var(--text-1)'" onmouseout="this.style.color='var(--text-3)'"
            aria-label="Toggle password visibility"
            onclick="const p=document.getElementById('si-pass'); p.type=p.type==='password'?'text':'password'; this.textContent=p.type==='password'?'Show':'Hide';">Show</button>
        </div>

        <div style="text-align:right; margin-top:8px;">
          <a href="#" style="font-size:12px; color:var(--text-3);" onmouseover="this.style.color='var(--accent)'"
            onmouseout="this.style.color='var(--text-3)'">Forgot password?</a>
        </div>

        <div style="margin-top:16px;">
          <label
            style="display:block; font-size:11px; color:var(--text-3); text-transform:uppercase; letter-spacing:0.08em; margin-bottom:8px;">Sign
            in as</label>
          <div style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:10px; margin-top:8px;">
            <div class="role-card selected-role" data-role="Donor" onclick="selectRole('Donor', this)">
              <div style="font-size:24px; margin-bottom:6px;">🤝</div>
              <div style="font-family:'Outfit'; font-size:13px; font-weight:600; color:var(--text-1);">Donor / Viewer
              </div>
              <div style="font-family:'Outfit'; font-size:11px; color:var(--text-3); line-height:1.4; margin-top:4px;">
                View needs, donate & track impact</div>
            </div>
            <div class="role-card" data-role="Volunteer" onclick="selectRole('Volunteer', this)">
              <div style="font-size:24px; margin-bottom:6px;">🙋</div>
              <div style="font-family:'Outfit'; font-size:13px; font-weight:600; color:var(--text-1);">Volunteer</div>
              <div style="font-family:'Outfit'; font-size:11px; color:var(--text-3); line-height:1.4; margin-top:4px;">
                Join field efforts and community drives</div>
            </div>
            <div class="role-card" data-role="Admin" onclick="selectRole('Admin', this)">
              <div style="font-size:24px; margin-bottom:6px;">🛠️</div>
              <div style="font-family:'Outfit'; font-size:13px; font-weight:600; color:var(--text-1);">NGO Administrator</div>
              <div style="font-family:'Outfit'; font-size:11px; color:var(--text-3); line-height:1.4; margin-top:4px;">
                Manage uploads, volunteers and operations</div>
            </div>
          </div>
        </div>

        <button type="submit" class="btn btn-primary" style="width:100%; margin-top:20px; font-size:15px;">Sign
          In</button>

        <div style="text-align:center; font-size:13px; color:var(--text-3); margin-top:20px;">
          Don't have an account? <span style="color:var(--accent); cursor:pointer;" onclick="switchTab('signUp')">Create
            one →</span>
        </div>
      </form>

      <!-- SIGN UP FORM -->
      <form id="form-signUp" class="form-pane" onsubmit="event.preventDefault(); validateSignUp();">
        <button type="button" class="btn btn-google" style="width:100%; display:flex; justify-content:center;"
          onclick="toastGoogle();">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Continue with Google
        </button>
        <div class="divider">or</div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 16px;">
          <input type="text" id="su-name" class="input-field" placeholder="Full Name" aria-label="Full Name"
            style="margin-top:0;" required>
          <input type="text" id="su-org" class="input-field" placeholder="Organisation Name"
            aria-label="Organisation Name" style="margin-top:0;">
          <input type="email" id="su-email" class="input-field" placeholder="Email address" aria-label="Email address"
            style="margin-top:0;" required>
          <input type="password" id="su-pass" class="input-field" placeholder="Password" aria-label="Password"
            style="margin-top:0;" required>
        </div>

        <style>
          .role-card {
            padding: 14px 12px;
            border-radius: 12px;
            cursor: pointer;
            text-align: center;
            border: 1px solid var(--glass-border);
            transition: 0.2s;
            background: var(--glass);
          }

          .role-card:hover {
            border-color: rgba(255, 255, 255, 0.3);
            background: var(--glass-2);
          }

          .role-card.selected-role {
            border-color: var(--accent);
            background: var(--accent-dim);
            box-shadow: 0 0 16px rgba(0, 212, 170, 0.12);
          }
        </style>
        <div style="margin-top:16px;">
          <label
            style="display:block; font-size:11px; color:var(--text-3); text-transform:uppercase; letter-spacing:0.08em; margin-bottom:8px;">I
            am joining as</label>
          <div style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:10px; margin-top:8px;">
            <div class="role-card selected-role" data-role="Donor" onclick="selectRole('Donor', this)">
              <div style="font-size:24px; margin-bottom:6px;">🤝</div>
              <div style="font-family:'Outfit'; font-size:13px; font-weight:600; color:var(--text-1);">Donor / Viewer
              </div>
              <div style="font-family:'Outfit'; font-size:11px; color:var(--text-3); line-height:1.4; margin-top:4px;">
                View needs, donate & track impact</div>
            </div>
            <div class="role-card" data-role="Volunteer" onclick="selectRole('Volunteer', this)">
              <div style="font-size:24px; margin-bottom:6px;">🙋</div>
              <div style="font-family:'Outfit'; font-size:13px; font-weight:600; color:var(--text-1);">Volunteer</div>
              <div style="font-family:'Outfit'; font-size:11px; color:var(--text-3); line-height:1.4; margin-top:4px;">
                Join field efforts and community drives</div>
            </div>
            <div class="role-card" data-role="Admin" onclick="selectRole('Admin', this)">
              <div style="font-size:24px; margin-bottom:6px;">🛠️</div>
              <div style="font-family:'Outfit'; font-size:13px; font-weight:600; color:var(--text-1);">NGO Administrator</div>
              <div style="font-family:'Outfit'; font-size:11px; color:var(--text-3); line-height:1.4; margin-top:4px;">
                Manage uploads, volunteers and operations</div>
            </div>
          </div>
        </div>

        <script>
          function selectRole(role, el) {
            window.signupRole = role;
            document.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected-role'));
            document.querySelectorAll(`.role-card[data-role="${role}"]`).forEach(c => c.classList.add('selected-role'));
          }
          window.signupRole = 'Donor'; // default
        </script>

        <button type="submit" class="btn btn-primary" style="width:100%; margin-top:20px; font-size:15px;">Create
          Account</button>

        <div style="text-align:center; font-size:13px; color:var(--text-3); margin-top:20px;">
          Already have an account? <span style="color:var(--accent); cursor:pointer;" onclick="switchTab('signIn')">Sign
            In →</span>
        </div>
      </form>

    </div>
  </div>

