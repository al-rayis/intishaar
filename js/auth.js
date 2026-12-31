/* ==========================================================================
   INTISHAAR GOOGLE ACCOUNT MODULE
   Set window.INTISHAAR_GOOGLE_CLIENT_ID (before this file loads) to turn on
   real Google Identity Services sign-in. Without it, visitors can still save a
   profile; the dialog says plainly that it stays on their own device.
   ========================================================================== */
window.IntishaarAuth = (() => {
  const { t, esc } = IntishaarI18n;
  const USER_KEY = 'intishaar_google_user_v1';
  const WAITLIST_KEY = 'intishaar_app_waitlist_v1';
  const CLIENT_ID = window.INTISHAAR_GOOGLE_CLIENT_ID || '';

  const G = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.490 12.270c0-.79-.07-1.540-.2-2.270H12v4.510h6.470c-.29 1.480-1.140 2.730-2.400 3.580v3h3.860c2.260-2.090 3.560-5.170 3.560-8.820z"/><path fill="#34A853" d="M12 24c3.240 0 5.950-1.080 7.930-2.910l-3.860-3c-1.080.72-2.450 1.160-4.070 1.160-3.130 0-5.780-2.110-6.730-4.960H1.290v3.090C3.260 21.300 7.310 24 12 24z"/><path fill="#FBBC05" d="M5.270 14.290c-.25-.72-.38-1.490-.38-2.290s.14-1.570.38-2.290V6.620H1.290C.47 8.240 0 10.060 0 12s.47 3.760 1.290 5.380l3.980-3.090z"/><path fill="#EA4335" d="M12 4.750c1.770 0 3.350.61 4.600 1.800l3.420-3.420C17.950 1.190 15.240 0 12 0 7.310 0 3.260 2.700 1.290 6.620l3.980 3.090c.95-2.850 3.600-4.960 6.730-4.960z"/></svg>';

  function getUser() {
    try {
      const u = JSON.parse(localStorage.getItem(USER_KEY));
      return u && typeof u.name === 'string' && u.name ? u : null;
    } catch { return null; }
  }
  function setUser(user) {
    try {
      if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
      else localStorage.removeItem(USER_KEY);
    } catch { /* private mode */ }
    window.dispatchEvent(new CustomEvent('intishaar:authchange', { detail: { user } }));
  }
  function signOut() {
    setUser(null);
    window.google?.accounts?.id?.disableAutoSelect();
    IntishaarUI.toast(t('You are signed out.', 'تم تسجيل خروجك.'));
  }
  const initials = (name) => name.trim().split(/\s+/).slice(0, 2).map((s) => [...s][0].toUpperCase()).join('');

  function decodeJwt(token) {
    const b = atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(b, (c) => c.charCodeAt(0))));
  }
  function loadGoogle() {
    return new Promise((resolve, reject) => {
      if (window.google?.accounts?.id) { resolve(); return; }
      const s = Object.assign(document.createElement('script'), { src: 'https://accounts.google.com/gsi/client', async: true, onload: resolve, onerror: reject });
      document.head.appendChild(s);
    });
  }

  /** open('Brand / Advertiser' | 'Driver / Collector' | 'GIS Enterprise', 'signin' | 'waitlist') */
  function open(role = 'Brand / Advertiser', purpose = 'signin') {
    document.getElementById('googleAuthModal')?.remove();
    const waitlist = purpose === 'waitlist';
    let selected = role;
    const roles = [
      ['Brand / Advertiser', t('Brand', 'شركة')],
      ['Driver / Collector', t('Driver', 'سائق')],
      ['GIS Enterprise', t('GIS client', 'عميل GIS')],
    ];
    const modal = document.createElement('div');
    modal.id = 'googleAuthModal';
    modal.className = 'modal';
    modal.hidden = true;
    modal.innerHTML = `
      <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="gTitle">
        <button type="button" class="modal-x" data-close aria-label="${t('Close', 'إغلاق')}">${IntishaarUI.icon('cross')}</button>
        <h2 id="gTitle">${waitlist ? t('Get early access to the app', 'احجز وصولك المبكر للتطبيق') : t('Sign in to Intishaar', 'الدخول إلى إنتشار')}</h2>
        <p>${waitlist
          ? t('Save your place for the iOS and Android launch.', 'احجز مكانك لإطلاق التطبيق على iOS وأندرويد.')
          : t('One profile for the campaign builder, brand portal and driver app.', 'حساب واحد لتصميم الحملات وبوابة الشركات وتطبيق السائق.')}</p>
        <fieldset class="roles"><legend>${t('I am a', 'أنا')}</legend>
          ${roles.map(([v, label]) => `<label><input type="radio" name="gRole" value="${v}" ${v === role ? 'checked' : ''}/><span>${label}</span></label>`).join('')}
        </fieldset>
        ${CLIENT_ID ? `<div id="gsiButton" class="gsi"></div><p class="or"><span>${t('or', 'أو')}</span></p>` : ''}
        <form id="gForm">
          <div class="field"><label for="gName">${t('Full name', 'الاسم الكامل')}</label><input id="gName" autocomplete="name" required maxlength="80" /></div>
          <div class="field"><label for="gEmail">${t('Google account email', 'بريد حساب Google')}</label><input id="gEmail" type="email" dir="ltr" autocomplete="email" required placeholder="name@gmail.com" /></div>
          <button type="submit" class="btn btn-navy btn-block">${waitlist ? t('Reserve my place', 'احجز مكاني') : t('Continue', 'متابعة')}</button>
        </form>
        <p class="fine">${t('We never ask for your Google password. These details stay in this browser until you send us a request.', 'لن نطلب كلمة مرور Google أبداً. تبقى هذه البيانات في متصفحك إلى أن ترسل لنا طلباً.')}</p>
      </div>`;
    document.body.appendChild(modal);

    function complete(name, email, extra = {}) {
      setUser({ uid: 'local_' + Date.now(), provider: 'local', name, email, initials: initials(name), role: selected, signedInAt: new Date().toISOString(), ...extra });
      if (waitlist) {
        try {
          const list = JSON.parse(localStorage.getItem(WAITLIST_KEY) || '[]');
          list.unshift({ email, name, role: selected, date: new Date().toISOString() });
          localStorage.setItem(WAITLIST_KEY, JSON.stringify(list));
        } catch { /* private mode */ }
      }
      if (selected === 'Driver / Collector') IntishaarStore.updateDriver({ full_name: name });
      IntishaarUI.closeDialog();
      if (waitlist) {
        IntishaarUI.sendInquiry(t('App early access', 'الوصول المبكر للتطبيق'), { type: 'App waitlist', name, email, role: selected },
          [[t('Name', 'الاسم'), name], [t('Email', 'البريد'), email], [t('Role', 'الصفة'), IntishaarI18n.tr(selected)]]);
      } else {
        IntishaarUI.toast(t(`Welcome, ${name}.`, `أهلاً بك، ${name}.`));
      }
    }

    modal.querySelectorAll('[name="gRole"]').forEach((r) => r.addEventListener('change', () => { selected = r.value; }));
    modal.querySelector('#gForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = modal.querySelector('#gName').value.trim();
      if (name) complete(name, modal.querySelector('#gEmail').value.trim());
    });
    if (CLIENT_ID) {
      loadGoogle().then(() => {
        google.accounts.id.initialize({
          client_id: CLIENT_ID,
          callback: ({ credential }) => {
            const p = decodeJwt(credential);
            complete(p.name || p.email, p.email, { uid: 'google_' + p.sub, provider: 'google.com' });
          },
        });
        google.accounts.id.renderButton(modal.querySelector('#gsiButton'), { theme: 'outline', size: 'large', shape: 'pill', width: 320, locale: t('en', 'ar') });
      }).catch(() => { modal.querySelector('#gsiButton').textContent = t('Google sign-in could not load. Use the form below.', 'تعذّر تحميل الدخول عبر Google. استخدم النموذج أدناه.'); });
    }
    IntishaarUI.openDialog(modal, { onClose: () => modal.remove() });
    modal.querySelector('#gName').focus();
  }

  return { G, GOOGLE_G_SVG: G, getUser, signOut, open, openAuthModal: open, esc };
})();
