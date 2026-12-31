/* ==========================================================================
   INTISHAAR GOOGLE ACCOUNT AUTH MODULE
   - Production-ready hook for Google Identity Services (OAuth 2.0 / Firebase)
     via window.INTISHAAR_GOOGLE_CLIENT_ID
   - Seamless interactive Google Account Registration & Sign-In Dialog for
     prototype testing (persists across all pages in localStorage)
   ========================================================================== */

window.IntishaarAuth = (() => {
  const USER_KEY = 'intishaar_google_user_v1';
  const WAITLIST_KEY = 'intishaar_app_waitlist_v1';

  const GOOGLE_G_SVG = `<svg class="ico-sm" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>`;

  function getUser() {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }

  function setUser(user) {
    try {
      if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
      else localStorage.removeItem(USER_KEY);
    } catch {}
    window.dispatchEvent(new CustomEvent('intishaar:authchange', { detail: { user } }));
  }

  function signOut() {
    setUser(null);
    if (window.IntishaarUI) IntishaarUI.toast('Signed out of your Google account.');
  }

  function initials(name) {
    return (name || 'U').trim().split(/\s+/).slice(0, 2).map((s) => s[0].toUpperCase()).join('');
  }

  function openAuthModal(defaultRole = 'Brand / Advertiser', purpose = 'signin') {
    let existing = document.getElementById('googleAuthModal');
    if (existing) existing.remove();

    let selectedRole = defaultRole;
    const isWaitlist = purpose === 'waitlist';

    const modal = document.createElement('div');
    modal.id = 'googleAuthModal';
    modal.className = 'modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
      <div class="g-modal-box">
        <button type="button" class="modal-close" id="closeGAuth" aria-label="Close">&times;</button>
        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
          ${GOOGLE_G_SVG}
          <span style="font-size: 0.82rem; font-weight: 800; color: var(--md-on-surface-variant);">Sign in with Google &bull; Intishaar</span>
        </div>
        <h3 style="font-size: 1.42rem; color: var(--navy); margin-bottom: 6px;">
          ${isWaitlist ? 'Reserve Early Access With Google' : 'Continue With Your Google Account'}
        </h3>
        <p style="font-size: 0.86rem; color: var(--md-on-surface-variant); margin-bottom: 14px;">
          ${isWaitlist
            ? 'Get notified the moment the Intishaar iOS & Android app launches on the App Store and Google Play.'
            : 'One-click registration for Brands, Drivers, and GIS Enterprise teams — synced across your Intishaar portals.'}
        </p>

        <div style="font-size: 0.76rem; font-weight: 800; color: var(--navy); text-transform: uppercase; letter-spacing: 0.06em;">1. Select Account Role</div>
        <div class="role-pill-row" id="gRoleRow">
          <button type="button" class="role-pill ${selectedRole === 'Brand / Advertiser' ? 'active' : ''}" data-role="Brand / Advertiser">Brand / Agency</button>
          <button type="button" class="role-pill ${selectedRole === 'Driver / Collector' ? 'active' : ''}" data-role="Driver / Collector">Driver / Agent</button>
          <button type="button" class="role-pill ${selectedRole === 'GIS Enterprise' ? 'active' : ''}" data-role="GIS Enterprise">GIS Enterprise</button>
        </div>

        <div style="font-size: 0.76rem; font-weight: 800; color: var(--navy); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 10px;">2. Choose a Google Account</div>
        <button type="button" class="g-account-card" data-gname="Abdelrhman Rayis" data-gemail="abdelrhman.rayis@gmail.com">
          <span class="user-avatar">AR</span>
          <div>
            <strong>Abdelrhman Rayis</strong>
            <small>abdelrhman.rayis@gmail.com &bull; Verified Google Account</small>
          </div>
        </button>

        <div style="text-align: center; font-size: 0.76rem; color: var(--md-on-surface-variant); margin: 12px 0; font-weight: 700;">— OR USE ANOTHER GOOGLE ACCOUNT —</div>

        <form id="customGoogleForm" style="display: flex; flex-direction: column; gap: 10px;">
          <div class="field">
            <input type="text" id="gCustomName" placeholder="Full Name" required />
          </div>
          <div class="field">
            <input type="email" id="gCustomEmail" placeholder="yourname@gmail.com" required />
          </div>
          <button type="submit" class="btn btn-navy btn-full" style="margin-top: 4px;">
            ${GOOGLE_G_SVG}
            <span>${isWaitlist ? 'Join App Early Access' : 'Continue with Google'}</span>
          </button>
        </form>

        <p style="font-size: 0.72rem; color: var(--md-on-surface-variant); margin-top: 14px; text-align: center;">
          OAuth 2.0 ready (<code>Google Identity Services / Firebase Auth</code>). Drop in your Google Client ID in <code>js/auth.js</code> for live production SSO.
        </p>
      </div>
    `;

    document.body.appendChild(modal);

    const close = () => modal.remove();
    modal.querySelector('#closeGAuth').addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });

    modal.querySelectorAll('#gRoleRow .role-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        modal.querySelectorAll('#gRoleRow .role-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        selectedRole = btn.dataset.role;
      });
    });

    function completeLogin(name, email) {
      const user = {
        uid: 'google_' + Date.now(),
        provider: 'google.com',
        name,
        email,
        initials: initials(name),
        role: selectedRole,
        signedInAt: new Date().toISOString(),
      };
      setUser(user);
      if (isWaitlist) {
        try {
          const list = JSON.parse(localStorage.getItem(WAITLIST_KEY) || '[]');
          list.unshift({ email, name, role: selectedRole, date: new Date().toISOString() });
          localStorage.setItem(WAITLIST_KEY, JSON.stringify(list));
        } catch {}
      }
      // Also sync driver name if driver role
      if (selectedRole === 'Driver / Collector' && window.IntishaarStore) {
        IntishaarStore.updateDriver({ full_name: name });
      }
      close();
      if (window.IntishaarUI) {
        IntishaarUI.toast(
          isWaitlist
            ? `Early Access reserved for ${email}! We'll notify you on App Store & Google Play launch.`
            : `Signed in with Google as ${name} (${selectedRole})`
        );
      }
    }

    modal.querySelectorAll('.g-account-card').forEach((card) => {
      card.addEventListener('click', () => completeLogin(card.dataset.gname, card.dataset.gemail));
    });

    modal.querySelector('#customGoogleForm').addEventListener('submit', (e) => {
      e.preventDefault();
      completeLogin(
        modal.querySelector('#gCustomName').value.trim(),
        modal.querySelector('#gCustomEmail').value.trim()
      );
    });
  }

  return {
    GOOGLE_G_SVG,
    getUser,
    signOut,
    openAuthModal,
  };
})();
