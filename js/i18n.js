/* ==========================================================================
   INTISHAAR I18N: helpers + dictionary for values that live in the store.
   Page copy: write the English in the HTML and the Arabic in data-ar.
   Attributes: data-ar-placeholder / data-ar-label (aria-label) / data-ar-alt.
   ========================================================================== */
window.IntishaarI18n = (() => {
  const DICT = {
    // Campaign + brand names
    'Sudatel 5G Launch': 'إطلاق سوداتل 5G',
    'Rayis Pay FinTech': 'ريس باي للتقنية المالية',
    'SITEX Tech Expo': 'معرض سيتكس التقني',
    'Greater Khartoum POI Field Census': 'المسح الميداني لنقاط الاهتمام بالخرطوم الكبرى',
    'Khartoum Diamond Airport & City Blitz': 'الحملة الماسية: المطار ووسط الخرطوم',
    'Golden Commuter & University Push': 'الحملة الذهبية: الطرق اليومية والجامعات',
    'SITEX Opening Week Swarm Takeover': 'موكب أسبوع افتتاح سيتكس',
    'NilePay': 'نايل باي',
    // Formats
    '360° Full Wrap': 'تغليف كامل 360°',
    '360° Full Wrap + Digital Top': 'تغليف كامل 360° + شاشة علوية',
    '360° Wrap + Smart LED Top': 'تغليف 360° + شاشة LED علوية',
    '270° Partial Wrap': 'تغليف جزئي 270°',
    '180° Side Panels': 'الأبواب الجانبية 180°',
    '180° Side Panels + Swarm': 'الأبواب الجانبية 180° + موكب',
    '180° Side Panels + Event Swarm': 'الأبواب الجانبية 180° + موكب فعاليات',
    'Field Data Collection Mission (GPS + Photos)': 'مهمة جمع بيانات ميدانية (GPS + صور)',
    // Status + packages
    'Active': 'نشطة',
    'Scheduled Swarm': 'موكب مجدول',
    'Diamond Campaign': 'الحملة الماسية',
    'Golden Campaign': 'الحملة الذهبية',
    'Starter Fleet': 'باقة الانطلاق',
    'Event Swarm': 'موكب فعاليات',
    // Zones
    'Khartoum Airport': 'مطار الخرطوم',
    'Nile St / CBD': 'شارع النيل ووسط المدينة',
    'Kafouri & Bahri': 'كافوري وبحري',
    'Afra / Arkaweet': 'عفراء وأركويت',
    'University District': 'حي الجامعة',
    'Omdurman Commercial': 'أمدرمان التجارية',
    'Exhibition Grounds': 'أرض المعارض ببري',
    'Khartoum Metro': 'الخرطوم الكبرى',
    'Airport Rd': 'شارع المطار',
    'Nile St': 'شارع النيل',
    'Kafouri': 'كافوري',
    'Bahri': 'بحري',
    'Omdurman': 'أمدرمان',
    'Afra': 'عفراء',
    'Afra Mall': 'عفراء مول',
    'Downtown': 'وسط المدينة',
    'University': 'الجامعة',
    // Marketplace terms
    '+$25 / Swarm event': '+25$ لكل موكب',
    '+$18 / Peak zone': '+18$ في مناطق الذروة',
    '+$40 / Expo Weekend': '+40$ في عطلة المعرض',
    '+$15 / 50 verified POIs': '+15$ لكل 50 نقطة موثقة',
    '+$30 / Swarm surge': '+30$ لكل موكب',
    '+$15 / Peak zone': '+15$ في مناطق الذروة',
    '$45 Swarm': '45$ موكب',
    '$30 Airport': '30$ المطار',
    '$25 Peak': '25$ ذروة',
    // People, vehicles, roles
    'Ahmed Mansour': 'أحمد منصور', 'Tariq Osman': 'طارق عثمان', 'Khalid Ibrahim': 'خالد إبراهيم',
    'Omer Hassan': 'عمر حسن', 'Yousif Ali': 'يوسف علي', 'Mazin Farah': 'مازن فرح',
    'Sami Babiker': 'سامي بابكر', 'Nadir Taha': 'نادر طه', 'Mustafa Adam': 'مصطفى آدم',
    'Faisal Nur': 'فيصل نور', 'Hossam Bakri': 'حسام بكري', 'Waleed Sid': 'وليد سيد',
    'Hyundai Accent 2021': 'هيونداي أكسنت 2021',
    'Brand / Advertiser': 'شركة أو معلن',
    'Driver / Collector': 'سائق أو باحث ميداني',
    'GIS Enterprise': 'مؤسسة تطلب خدمات GIS',
  };

  const getLang = () => {
    try { return localStorage.getItem('intishaar_lang') === 'ar' ? 'ar' : 'en'; } catch { return document.documentElement.lang === 'ar' ? 'ar' : 'en'; }
  };
  const isAr = () => getLang() === 'ar';
  /** Pick a string for the current language. */
  const t = (en, ar) => (isAr() ? ar : en);

  /** Translate a stored value (campaign name, zone, format...). Unknown text is returned as typed. */
  function tr(value) {
    if (value == null) return '';
    const s = String(value);
    if (!isAr()) return s;
    if (DICT[s]) return DICT[s];
    if (s.includes(', ')) return s.split(', ').map(tr).join('، ');
    const m = s.match(/^\$(\S+) – \$(\S+) \/ mo$/);
    if (m) return `\u2066$${m[1]} – $${m[2]}\u2069 شهرياً`;
    const z = s.match(/^\$(\d+) \/ zone \(\$(\d+)\+ \/ mo\)$/);
    if (z) return `\u2066$${z[1]}\u2069 للمنطقة (أكثر من \u2066$${z[2]}\u2069 شهرياً)`;
    return s;
  }

  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = (n) => Math.round(n).toLocaleString('en-US');
  /** Isolate left-to-right fragments (codes, plates, money) inside Arabic text. */
  const ltr = (v) => `<bdi dir="ltr">${esc(v)}</bdi>`;
  function date(iso, opts = { year: 'numeric', month: 'short', day: 'numeric' }) {
    const d = new Date(iso);
    return Number.isNaN(+d) ? esc(iso) : d.toLocaleDateString(isAr() ? 'ar-SD-u-nu-latn' : 'en-GB', opts);
  }

  /** Apply the current language to every element that carries Arabic copy. */
  function apply(root = document) {
    const ar = isAr();
    document.documentElement.lang = ar ? 'ar' : 'en';
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
    root.querySelectorAll('[data-ar]').forEach((el) => {
      if (el._en === undefined) el._en = el.innerHTML; // authored page copy only, never user input
      el.innerHTML = ar ? el.dataset.ar : el._en;
    });
    [['placeholder', 'arPlaceholder'], ['aria-label', 'arLabel'], ['alt', 'arAlt']].forEach(([attr, key]) => {
      const sel = '[data-' + key.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()) + ']';
      root.querySelectorAll(sel).forEach((el) => {
        el._attr = el._attr || {};
        if (el._attr[attr] === undefined) el._attr[attr] = el.getAttribute(attr) || '';
        el.setAttribute(attr, ar ? el.dataset[key] : el._attr[attr]);
      });
    });
    const title = document.querySelector('meta[name="title-ar"]');
    if (title) {
      if (!document._enTitle) document._enTitle = document.title;
      document.title = ar ? title.content : document._enTitle;
    }
  }

  return { getLang, isAr, t, tr, esc, num, ltr, date, apply };
})();
