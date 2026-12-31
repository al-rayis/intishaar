/* ==========================================================================
   INTISHAAR SHARED UI — M3 Top App Bar, Google Sign-In Chip, Footer & i18n
   ========================================================================== */

window.IntishaarUI = (() => {
  const PAGE = document.body.dataset.page || 'home';
  const IS_HERO_GOLD = document.body.dataset.navTheme === 'gold';

  const NAV_ITEMS = [
    { id: 'home', href: 'index.html', en: 'Home', ar: 'الرئيسية' },
    { id: 'services', href: 'services.html', en: 'Vehicle Ads', ar: 'إعلانات المركبات' },
    { id: 'gis', href: 'gis-services.html', en: 'Geomarketing & Data', ar: 'التسويق الجغرافي' },
    { id: 'builder', href: 'campaign-builder.html', en: 'Builder', ar: 'بناء حملة' },
    { id: 'brand-portal', href: 'brand-portal.html', en: 'Portal', ar: 'لوحة الشركات' },
    { id: 'drivers', href: 'drivers.html', en: 'Drivers & App', ar: 'السائقون والتطبيق' },
    { id: 'news', href: 'news.html', en: 'News', ar: 'الأخبار' },
    { id: 'about', href: 'about.html', en: 'About Us', ar: 'من نحن' },
  ];

  const COMMON_I18N = {
    en: {
      cta_join: 'Launch',
      signin_google: 'Sign in with Google',
      footer_desc: 'Intishaar GIS Ltd. — Mapping the Future. Uniting GPS-tracked on-vehicle advertising, smart digital screens, geomarketing spatial intelligence, and crowdsourced field data collection.',
      footer_col_platform: 'Platform & Portals',
      footer_col_solutions: 'Core Services',
      footer_col_company: 'Headquarters & Contact',
      f_wraps: '360° / 270° / 180° Vehicle Wraps',
      f_led: 'Smart Taxi-Top & Airport LEDs',
      f_geo: 'Geomarketing & Site Selection',
      f_data: 'Field Data Collection & POI Mapping',
      f_rights: 'Intishaar GIS Ltd. All rights reserved.',
    },
    ar: {
      cta_join: 'أطلق حملتك',
      signin_google: 'دخول بحساب Google',
      footer_desc: 'إنتشار لتقنيات المعلومات الجغرافية — نرسم المستقبل. نجمع بين إعلانات المركبات المتتبعة بالـ GPS والشاشات الذكية والتسويق الجغرافي وجمع البيانات الميدانية.',
      footer_col_platform: 'المنصة والبوابات',
      footer_col_solutions: 'الخدمات الأساسية',
      footer_col_company: 'المقر والتواصل',
      f_wraps: 'تغليف المركبات 360° / 270° / 180°',
      f_led: 'شاشات التاكسي والمطار الرقمية',
      f_geo: 'التسويق الجغرافي واختيار المواقع',
      f_data: 'جمع البيانات الميدانية ومسح النقاط',
      f_rights: 'إنتشار لتقنيات المعلومات الجغرافية. جميع الحقوق محفوظة.',
    },
  };

  function getLang() {
    return localStorage.getItem('intishaar_lang') || 'en';
  }

  function renderAuthControl() {
    const slot = document.getElementById('navAuthSlot');
    if (!slot || !window.IntishaarAuth) return;
    const user = IntishaarAuth.getUser();
    const lang = getLang();

    if (!user) {
      slot.innerHTML = `
        <button type="button" class="btn-google-nav" id="navGoogleSignIn">
          ${IntishaarAuth.GOOGLE_G_SVG}
          <span>${COMMON_I18N[lang].signin_google}</span>
        </button>
      `;
      slot.querySelector('#navGoogleSignIn').addEventListener('click', () => {
        IntishaarAuth.openAuthModal('Brand / Advertiser', 'signin');
      });
    } else {
      slot.innerHTML = `
        <div class="user-chip-wrap">
          <button type="button" class="user-chip" id="userChipBtn" aria-expanded="false">
            <span class="user-avatar">${user.initials}</span>
            <span>${user.name.split(' ')[0]}</span>
          </button>
          <div class="user-dropdown hidden" id="userDropdown">
            <div class="user-dropdown-head">
              <strong>${user.name}</strong>
              <small>${user.email}</small>
              <span class="user-dropdown-role">${user.role}</span>
            </div>
            <a href="brand-portal.html">Brand Ad Dash Portal</a>
            <a href="drivers.html">Driver &amp; Data Agent App</a>
            <a href="gis-services.html">Geomarketing &amp; GIS Suite</a>
            <button type="button" class="signout-btn" id="signOutBtn">Sign out of Google</button>
          </div>
        </div>
      `;
      const chipBtn = slot.querySelector('#userChipBtn');
      const dropdown = slot.querySelector('#userDropdown');
      chipBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('hidden');
      });
      document.addEventListener('click', () => dropdown.classList.add('hidden'), { once: true });
      slot.querySelector('#signOutBtn').addEventListener('click', () => IntishaarAuth.signOut());
    }
  }

  function renderNavbar() {
    const mount = document.getElementById('siteHeader');
    if (!mount) return;
    const lang = getLang();

    mount.className = `navbar ${IS_HERO_GOLD ? 'nav-gold' : 'nav-solid'}`;
    mount.innerHTML = `
      <div class="container nav-inner">
        <a href="index.html" class="brand-logo" aria-label="Intishaar Home">
          <span class="logo-wordmark">Intishaar</span>
          <img src="assets/intishaar-logo.png" alt="Intishaar Logo" class="logo-img" />
        </a>

        <nav class="nav-links" id="navLinks" aria-label="Primary Navigation">
          ${NAV_ITEMS.map((item) => `
            <a href="${item.href}" class="${PAGE === item.id ? 'active' : ''}" data-nav-id="${item.id}">
              ${lang === 'ar' ? item.ar : item.en}
            </a>
          `).join('')}
        </nav>

        <div class="nav-actions">
          <button class="lang-toggle" id="langToggle" type="button" aria-label="Switch Language">
            ${lang === 'ar' ? 'EN' : 'عربي'}
          </button>
          <div id="navAuthSlot"></div>
          <button class="mobile-menu-btn" id="mobileMenuBtn" type="button" aria-label="Toggle Menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    `;

    const handleScroll = () => {
      if (!IS_HERO_GOLD || window.scrollY > 36) mount.classList.add('scrolled');
      else mount.classList.remove('scrolled');
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
    }

    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => setLang(getLang() === 'en' ? 'ar' : 'en'));
    }

    renderAuthControl();
  }

  function renderFooter() {
    const mount = document.getElementById('siteFooter');
    if (!mount) return;
    const lang = getLang();
    const t = COMMON_I18N[lang];

    mount.className = 'footer';
    mount.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <img src="assets/intishaar-logo.png" alt="Intishaar GIS Ltd." class="footer-logo" />
            <p data-common-i18n="footer_desc">${t.footer_desc}</p>
            <div class="footer-tags">
              <span>#إنتشار_في_كل_مكان</span>
              <span>#مع_إنتشار_إنت_الكسبان</span>
            </div>
          </div>

          <div class="footer-col">
            <h4 data-common-i18n="footer_col_platform">${t.footer_col_platform}</h4>
            <a href="campaign-builder.html">${lang === 'ar' ? 'أداة بناء الحملة' : 'Self-Serve Campaign Builder'}</a>
            <a href="brand-portal.html">${lang === 'ar' ? 'لوحة تحكم الشركات (Ad Dash)' : 'Brand Portal & Live GPS Map'}</a>
            <a href="drivers.html">${lang === 'ar' ? 'بوابة السائقين والتطبيق' : 'Driver Portal & Mobile App'}</a>
            <a href="news.html">${lang === 'ar' ? 'أخبار وفعاليات إنتشار' : 'News, Press & SITEX Archive'}</a>
            <a href="about.html">${lang === 'ar' ? 'من نحن (تأسست 2018)' : 'About Us (Est. 2018)'}</a>
          </div>

          <div class="footer-col">
            <h4 data-common-i18n="footer_col_solutions">${t.footer_col_solutions}</h4>
            <a href="services.html#wraps" data-common-i18n="f_wraps">${t.f_wraps}</a>
            <a href="services.html#digital-top" data-common-i18n="f_led">${t.f_led}</a>
            <a href="gis-services.html#geomarketing" data-common-i18n="f_geo">${t.f_geo}</a>
            <a href="gis-services.html#data-collection" data-common-i18n="f_data">${t.f_data}</a>
          </div>

          <div class="footer-col">
            <h4 data-common-i18n="footer_col_company">${t.footer_col_company}</h4>
            <p>Est. April 1, 2018 &bull; Khartoum North, KAFORI 313/6</p>
            <p>info@intishaar.com &bull; +249 923 033 349</p>
            <a href="https://www.facebook.com/IntishaarTech/" target="_blank" rel="noopener" style="color: var(--gold); font-weight: 700;">Facebook: @IntishaarTech &nearr;</a>
            <a href="case-studies.html">Case Studies &amp; Installers</a>
          </div>
        </div>

        <div class="footer-bottom">
          <span>&copy; ${new Date().getFullYear()} <span data-common-i18n="f_rights">${t.f_rights}</span></span>
          <span>OOH Mobility &bull; Geomarketing GIS &bull; Field Data Intelligence &bull; Google SSO</span>
        </div>
      </div>
    `;
  }

  function applyPageTranslations(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    NAV_ITEMS.forEach((item) => {
      const el = document.querySelector(`[data-nav-id="${item.id}"]`);
      if (el) el.textContent = lang === 'ar' ? item.ar : item.en;
    });
    const langBtn = document.getElementById('langToggle');
    if (langBtn) langBtn.textContent = lang === 'ar' ? 'EN' : 'عربي';

    const common = COMMON_I18N[lang];
    document.querySelectorAll('[data-common-i18n]').forEach((el) => {
      const k = el.getAttribute('data-common-i18n');
      if (common[k]) el.textContent = common[k];
    });

    document.querySelectorAll('[data-en][data-ar]').forEach((el) => {
      const text = lang === 'ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = text;
      else el.textContent = text;
    });

    renderAuthControl();
    window.dispatchEvent(new CustomEvent('intishaar:langchange', { detail: { lang } }));
  }

  function setLang(lang) {
    localStorage.setItem('intishaar_lang', lang);
    renderFooter();
    applyPageTranslations(lang);
  }

  function toast(message, type = 'success') {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const el = document.createElement('div');
    el.className = `toast toast-${type}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => el.classList.add('show'), 20);
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 300);
    }, 3800);
  }

  function init() {
    renderNavbar();
    renderFooter();
    applyPageTranslations(getLang());
    window.addEventListener('intishaar:authchange', renderAuthControl);
  }

  document.addEventListener('DOMContentLoaded', init);

  return { getLang, setLang, toast };
})();
