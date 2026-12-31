/* ==========================================================================
   INTISHAAR SHARED UI: icons, header, footer, dialogs, toasts, scroll reveals
   Load order: i18n.js, store.js, auth.js, shared.js, then page scripts.
   ========================================================================== */
window.IntishaarUI = (() => {
  const { t, tr, esc, getLang, isAr, apply } = IntishaarI18n;
  const PAGE = document.body.dataset.page || 'home';
  const GOLD_NAV = document.body.dataset.navTheme === 'gold';
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Icon sprite (24px grid, 1.75 stroke) ---------- */
  const ICONS = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    external: '<path d="M8 16 17 7M9 7h8v8"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    minus: '<path d="M6 12h12"/>',
    cross: '<path d="m6 6 12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    pin: '<path d="M12 21s-7-6-7-11.5a7 7 0 0 1 14 0C19 15 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    car: '<path d="M4 16v-3l2-5.2A2 2 0 0 1 7.9 6.500h8.2A2 2 0 0 1 18 7.800L20 13v3"/><path d="M3 13h18v4H3zM6 17v2M18 17v2"/><path d="M6.500 15h1.500M16 15h1.500"/>',
    screen: '<rect x="3" y="5" width="18" height="11" rx="2"/><path d="M8 20h8M12 16v4"/>',
    route: '<circle cx="6" cy="18" r="2.500"/><circle cx="18" cy="6" r="2.500"/><path d="M8.500 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.500"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5zM3 12.500l9 5 9-5M3 17l9 5 9-5" />',
    bluetooth: '<path d="m7 7 10 10-5 5V2l5 5L7 17"/>',
    phone: '<rect x="6" y="2.500" width="12" height="19" rx="2.500"/><path d="M11 18.500h2"/>',
    store: '<path d="M4 10v10h16V10M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM10 20v-5h4v5"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>',
    survey: '<path d="M7 4h10v17H7zM10 9h4M10 13h4M10 17h2"/>',
    map: '<path d="m3 6 6-2.500 6 2.500 6-2.500V18l-6 2.500L9 18l-6 2.500zM9 3.500V18M15 6v14.500"/>',
    flow: '<path d="M3 7h11l4 5-4 5H3l4-5z"/>',
    calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
    play: '<path d="M8 5.500v13l10-6.500z"/>',
    pause: '<path d="M9 6v12M15 6v12"/>',
    stop: '<rect x="7" y="7" width="10" height="10" rx="1.500"/>',
    swarm: '<circle cx="12" cy="12" r="2.500"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M5.600 18.400l2.200-2.200M16.200 7.800l2.200-2.200"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500a7.500 7.500 0 0 1 15 0"/>',
    chart: '<path d="M4 20h16M7 16v-4M12 16V7M17 16v-7"/>',
    signout: '<path d="M14 4h5v16h-5M4 12h11M11 8l4 4-4 4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M5.600 18.400 7 17M17 7l1.400-1.400"/>',
    clock: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>',
    plane: '<path d="M10.500 13.500 3 11l1.500-1.500 7 .5L16 5.500c1-1 2.800-1.600 3.500-1s0 2.500-1 3.500L14 12.500l.5 7L13 21l-2.500-7.500zM10.500 13.500 7 17"/>',
    wrench: '<path d="M14.500 6.500a4 4 0 0 0-5 5L4 17l3 3 5.500-5.500a4 4 0 0 0 5-5L15 12l-3-3z"/>',
    money: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.500"/><path d="M6.500 9.500v5M17.500 9.500v5"/>',
  };
  const APPLE = '<path fill="currentColor" stroke="none" d="M18.710 19.500c-.83 1.240-1.710 2.450-3.050 2.470-1.340.03-1.770-.79-3.290-.79-1.530 0-2 .77-3.270.82-1.310.05-2.300-1.320-3.140-2.530C4.250 17 2.940 12.450 4.700 9.390c.87-1.520 2.430-2.480 4.120-2.510 1.280-.02 2.500.87 3.290.87.78 0 2.260-1.070 3.810-.91.65.03 2.470.26 3.640 1.980-.09.06-2.170 1.280-2.150 3.810.03 3.020 2.650 4.030 2.680 4.040-.03.07-.42 1.440-1.380 2.830M15.970 6.330c.64-.78 1.080-1.860.96-2.940-.93.04-2.060.62-2.720 1.400-.58.68-1.100 1.790-.96 2.840 1.040.08 2.090-.52 2.720-1.300z"/>';
  const PLAY = '<g stroke="none"><path fill="#34A853" d="M4 21.600 13.200 12.400l3 3L5.400 21.700c-.5.3-1 .2-1.400-.1z"/><path fill="#4285F4" d="M4 2.400c-.3.300-.5.700-.5 1.200v16.800c0 .5.200.9.500 1.200L13.400 12z"/><path fill="#EA4335" d="M5.400 2.300 16.200 8.600l-3 3L4 2.400c.4-.3.900-.4 1.400-.1z"/><path fill="#FBBC05" d="m16.200 8.600 3.900 2.200c1 .6 1 1.800 0 2.400l-3.900 2.200L12.900 12z"/></g>';

  function injectSprite() {
    const s = document.createElement('div');
    s.hidden = true;
    s.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg">${Object.entries(ICONS).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.750" stroke-linecap="round" stroke-linejoin="round">${v}</symbol>`).join('')}<symbol id="i-apple" viewBox="0 0 24 24">${APPLE}</symbol><symbol id="i-gplay" viewBox="0 0 24 24">${PLAY}</symbol>${IntishaarAuth.G.replace('<svg class="i"', '<symbol id="i-google"').replace('</svg>', '</symbol>')}</svg>`;
    document.body.prepend(s);
  }
  const icon = (name, cls = '') => `<svg class="i ${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

  /* ---------- Navigation ---------- */
  const NAV = [
    ['home', 'index.html', 'Home', 'الرئيسية'],
    ['services', 'services.html', 'Vehicle ads', 'إعلانات المركبات'],
    ['gis', 'gis-services.html', 'Geomarketing', 'التسويق الجغرافي'],
    ['builder', 'campaign-builder.html', 'Campaign builder', 'تصميم الحملة'],
    ['brand-portal', 'brand-portal.html', 'Brand portal', 'بوابة الشركات'],
    ['drivers', 'drivers.html', 'Drivers', 'السائقون'],
    ['cases', 'case-studies.html', 'Case studies', 'دراسات الحالة'],
    ['news', 'news.html', 'News', 'الأخبار'],
    ['about', 'about.html', 'About', 'من نحن'],
  ];

  function renderHeader() {
    const mount = document.getElementById('siteHeader');
    if (!mount) return;
    mount.className = `nav ${GOLD_NAV ? 'nav-gold' : ''}`;
    mount.innerHTML = `
      <a class="skip" href="#main">${t('Skip to content', 'تخطَّ إلى المحتوى')}</a>
      <div class="wrap nav-in">
        <a href="index.html" class="nav-logo" aria-label="${t('Intishaar home', 'إنتشار، الصفحة الرئيسية')}"><img src="assets/intishaar-logo.png" alt="" width="944" height="416" /></a>
        <nav class="nav-links" id="navLinks" aria-label="${t('Main', 'القائمة الرئيسية')}">
          ${NAV.map(([id, href, en, ar]) => `<a href="${href}" ${PAGE === id ? 'aria-current="page"' : ''}>${t(en, ar)}</a>`).join('')}
        </nav>
        <div class="nav-act">
          <button type="button" class="lang" id="langToggle" lang="${isAr() ? 'en' : 'ar'}" aria-label="${isAr() ? 'Switch to English' : 'التبديل إلى العربية'}">${isAr() ? 'EN' : 'عربي'}</button>
          <div id="navAuthSlot"></div>
          <button type="button" class="nav-burger" id="menuBtn" aria-expanded="false" aria-controls="navLinks" aria-label="${t('Menu', 'القائمة')}">${icon('menu')}</button>
        </div>
      </div>`;
    const links = mount.querySelector('#navLinks');
    const btn = mount.querySelector('#menuBtn');
    const toggle = (open) => {
      links.classList.toggle('open', open);
      mount.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.innerHTML = icon(open ? 'cross' : 'menu');
    };
    // Safari does not focus a tapped button, and Escape needs the focus in here
    btn.addEventListener('click', () => { toggle(!links.classList.contains('open')); btn.focus(); });
    mount.onkeydown = (e) => { if (e.key === 'Escape' && links.classList.contains('open')) { toggle(false); btn.focus(); } };
    mount.querySelector('#langToggle').addEventListener('click', () => {
      setLang(isAr() ? 'en' : 'ar');
      document.getElementById('langToggle').focus();
    });
    renderAuth();
    onScroll();
  }

  function onScroll() {
    document.getElementById('siteHeader')?.classList.toggle('scrolled', scrollY > 16);
  }

  function renderAuth() {
    const slot = document.getElementById('navAuthSlot');
    if (!slot || !window.IntishaarAuth) return;
    const user = IntishaarAuth.getUser();
    if (!user) {
      slot.innerHTML = `<button type="button" class="gbtn gbtn-nav" id="navSignIn">${IntishaarAuth.G}<span>${t('Sign in', 'دخول')}</span></button>`;
      slot.firstElementChild.setAttribute('aria-label', t('Sign in with Google', 'الدخول بحساب Google'));
      slot.firstElementChild.addEventListener('click', () => IntishaarAuth.open());
      return;
    }
    slot.innerHTML = `
      <div class="user">
        <button type="button" class="user-chip" aria-expanded="false" aria-label="${t('Account', 'الحساب')}: ${esc(user.name)}"><span class="avatar">${esc(user.initials)}</span><span class="user-first">${esc(user.name.split(' ')[0])}</span></button>
        <div class="user-menu" hidden>
          <div class="user-head"><strong>${esc(user.name)}</strong><bdi dir="ltr">${esc(user.email)}</bdi><span>${esc(tr(user.role))}</span></div>
          <a href="brand-portal.html">${icon('chart')}${t('Brand portal', 'بوابة الشركات')}</a>
          <a href="drivers.html#driver-portal">${icon('car')}${t('Driver app', 'تطبيق السائق')}</a>
          <a href="gis-services.html">${icon('layers')}${t('Geomarketing', 'التسويق الجغرافي')}</a>
          <button type="button" class="signout">${icon('signout')}${t('Sign out', 'تسجيل الخروج')}</button>
        </div>
      </div>`;
    const chip = slot.querySelector('.user-chip');
    const menu = slot.querySelector('.user-menu');
    const show = (on) => { menu.hidden = !on; chip.setAttribute('aria-expanded', String(on)); };
    chip.addEventListener('click', () => show(menu.hidden));
    slot.onkeydown = (e) => { if (e.key === 'Escape' && !menu.hidden) { e.stopPropagation(); show(false); chip.focus(); } };
    slot.querySelector('.signout').addEventListener('click', () => IntishaarAuth.signOut());
  }

  /* ---------- Footer ---------- */
  function renderFooter() {
    const mount = document.getElementById('siteFooter');
    if (!mount) return;
    mount.className = 'foot';
    const link = (href, en, ar) => `<li><a href="${href}">${t(en, ar)}</a></li>`;
    mount.innerHTML = `
      <div class="wrap">
        <div class="foot-top">
          <div class="foot-brand">
            <p class="foot-line" lang="ar" dir="rtl">إنتشار في كل مكان</p>
            <p>${t('Vehicle advertising, geomarketing and field data from Khartoum, since April 1, 2018.', 'إعلانات المركبات والتسويق الجغرافي وجمع البيانات الميدانية من الخرطوم، منذ 1 أبريل 2018.')}</p>
            <span class="foot-logo"><img src="assets/intishaar-logo.png" alt="Intishaar GIS Ltd." width="944" height="416" loading="lazy" /></span>
          </div>
          <nav aria-label="${t('Platform', 'المنصة')}"><h2>${t('Platform', 'المنصة')}</h2><ul>
            ${link('campaign-builder.html', 'Campaign builder', 'تصميم الحملة')}
            ${link('brand-portal.html', 'Brand portal', 'بوابة الشركات')}
            ${link('drivers.html', 'Driver portal and app', 'بوابة السائقين والتطبيق')}
          </ul></nav>
          <nav aria-label="${t('Services', 'الخدمات')}"><h2>${t('Services', 'الخدمات')}</h2><ul>
            ${link('services.html#wraps', 'Vehicle wraps', 'تغليف المركبات')}
            ${link('services.html#digital-top', 'Taxi-top and airport screens', 'شاشات التاكسي والمطار')}
            ${link('gis-services.html#geomarketing', 'Geomarketing and site selection', 'التسويق الجغرافي واختيار المواقع')}
            ${link('gis-services.html#data-collection', 'Field data collection', 'جمع البيانات الميدانية')}
          </ul></nav>
          <nav aria-label="${t('Company', 'الشركة')}"><h2>${t('Company', 'الشركة')}</h2><ul>
            ${link('about.html', 'About Intishaar', 'عن إنتشار')}
            ${link('case-studies.html', 'Case studies and installers', 'دراسات الحالة ومراكز التركيب')}
            ${link('news.html', 'News and SITEX archive', 'الأخبار وأرشيف سيتكس')}
            ${link('about.html#contact', 'Contact', 'تواصل معنا')}
          </ul></nav>
        </div>
        <div class="foot-contact">
          <span>${icon('pin')}${t('KAFORI 313/6, Khartoum North, Sudan', 'كافوري 313/6، الخرطوم بحري، السودان')}</span>
          <a href="mailto:info@intishaar.com">${icon('mail')}<bdi dir="ltr">info@intishaar.com</bdi></a>
          <a href="tel:+249923033349">${icon('phone')}<bdi dir="ltr">+249 923 033 349</bdi></a>
          <a href="https://www.facebook.com/IntishaarTech/" target="_blank" rel="noopener">${icon('external')}<bdi dir="ltr">@IntishaarTech</bdi> ${t('on Facebook', 'على فيسبوك')}</a>
        </div>
        <div class="foot-end">
          <span>© ${new Date().getFullYear()} ${t('Intishaar GIS Ltd. All rights reserved.', 'إنتشار لتقنيات المعلومات الجغرافية. جميع الحقوق محفوظة.')}</span>
          <span lang="ar" dir="rtl">#إنتشار_في_كل_مكان &nbsp; #مع_إنتشار_إنت_الكسبان</span>
        </div>
      </div>`;
  }

  /* ---------- Dialogs: Escape, focus trap, focus return, scroll lock ---------- */
  const stack = [];
  const focusable = (el) => [...el.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex="0"]')].filter((n) => n.offsetParent !== null);
  function openDialog(backdrop, { onClose } = {}) {
    const entry = { backdrop, onClose, back: document.activeElement };
    stack.push(entry);
    backdrop.hidden = false;
    document.documentElement.classList.add('locked');
    requestAnimationFrame(() => backdrop.classList.add('in'));
    (backdrop.querySelector('[data-autofocus]') || focusable(backdrop)[0])?.focus();
    backdrop.onclick = (e) => { if (e.target === backdrop || e.target.closest('[data-close]')) closeDialog(); };
  }
  function closeDialog() {
    const entry = stack.pop();
    if (!entry) return;
    entry.backdrop.classList.remove('in');
    entry.backdrop.hidden = true;
    if (!stack.length) document.documentElement.classList.remove('locked');
    entry.onClose?.();
    if (entry.back?.isConnected) entry.back.focus();
  }
  document.addEventListener('keydown', (e) => {
    const top = stack[stack.length - 1];
    if (!top) return;
    if (e.key === 'Escape') { e.preventDefault(); closeDialog(); return; }
    if (e.key !== 'Tab') return;
    const f = focusable(top.backdrop);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- Toast ---------- */
  let toasts;
  function toast(message) {
    if (!toasts) {
      toasts = document.createElement('div');
      toasts.className = 'toasts';
      toasts.setAttribute('role', 'status');
      toasts.setAttribute('aria-live', 'polite');
      document.body.appendChild(toasts);
    }
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    toasts.appendChild(el);
    requestAnimationFrame(() => el.classList.add('in'));
    setTimeout(() => { el.classList.remove('in'); setTimeout(() => el.remove(), 300); }, 5200);
  }

  /* ---------- Enquiries: keep a local copy and hand over to the visitor's email app ---------- */
  function sendInquiry(subject, record, lines) {
    IntishaarStore.addInquiry({ subject, ...record });
    const body = lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
    location.href = `mailto:info@intishaar.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast(t('Your email app is opening with this message. Press send there to reach us.', 'سيفتح تطبيق البريد وفيه رسالتك جاهزة. اضغط إرسال هناك لتصلنا.'));
  }

  /* ---------- Radio-style button groups with arrow keys ---------- */
  function radioGroup(root, selector, onPick) {
    const items = [...root.querySelectorAll(selector)];
    const pick = (el, focus) => {
      items.forEach((x) => { const on = x === el; x.setAttribute('aria-checked', String(on)); x.tabIndex = on ? 0 : -1; });
      if (focus) el.focus();
      onPick(el);
    };
    items.forEach((el, i) => {
      el.setAttribute('role', 'radio');
      el.tabIndex = el.getAttribute('aria-checked') === 'true' ? 0 : -1;
      el.addEventListener('click', () => pick(el));
      el.addEventListener('keydown', (e) => {
        const fwd = e.key === 'ArrowDown' || e.key === (isAr() ? 'ArrowLeft' : 'ArrowRight');
        const back = e.key === 'ArrowUp' || e.key === (isAr() ? 'ArrowRight' : 'ArrowLeft');
        if (!fwd && !back) return;
        e.preventDefault();
        pick(items[(i + (fwd ? 1 : -1) + items.length) % items.length], true);
      });
    });
    root.setAttribute('role', 'radiogroup');
    return { pick: (test) => { const el = items.find(test); if (el) pick(el); } };
  }

  /* ---------- FAQ ---------- */
  function initFaq() {
    document.querySelectorAll('.faq-q').forEach((b, i) => {
      const a = b.nextElementSibling;
      a.id = a.id || `faq-a-${i}`;
      b.setAttribute('aria-controls', a.id);
      a.hidden = b.getAttribute('aria-expanded') !== 'true';
      b.addEventListener('click', () => {
        const open = b.getAttribute('aria-expanded') !== 'true';
        b.setAttribute('aria-expanded', String(open));
        a.hidden = !open;
      });
    });
  }

  /* ---------- Scroll reveals ---------- */
  function initReveals() {
    const els = document.querySelectorAll('.rv');
    if (REDUCED || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.remove('rv-wait'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add('rv-wait');
      io.observe(el);
    });
  }

  function setLang(lang) {
    try { localStorage.setItem('intishaar_lang', lang); } catch { /* private mode */ }
    apply();
    renderHeader();
    renderFooter();
    window.dispatchEvent(new CustomEvent('intishaar:langchange', { detail: { lang } }));
  }

  function download(name, text, type) {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = Object.assign(document.createElement('a'), { href: url, download: name });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast(t(`Downloaded ${name}`, `تم تنزيل ${name}`));
  }

  injectSprite();
  apply();
  renderHeader();
  renderFooter();
  initFaq();
  initReveals();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('intishaar:authchange', renderAuth);
  document.addEventListener('click', (e) => {
    const m = document.querySelector('.user-menu:not([hidden])');
    if (m && !e.target.closest('.user')) { m.hidden = true; m.previousElementSibling.setAttribute('aria-expanded', 'false'); }
    const g = e.target.closest('[data-auth]');
    if (g) IntishaarAuth.open(g.dataset.auth, g.dataset.purpose);
  });

  return { getLang, setLang, toast, icon, openDialog, closeDialog, sendInquiry, radioGroup, download, REDUCED };
})();
