/* ==========================================================================
   INTISHAAR WRAP STUDIO: photographic wrap preview
   The car is a neutral studio photo (derived from assets/hero-car.jpg). Colour,
   stripe and lettering are multiplied onto real panel masks, so reflections,
   shut lines and shading stay visible through the vinyl.
   ========================================================================== */
window.WrapStudio = (() => {
  const { t, isAr } = IntishaarI18n;
  const W = 1120, H = 640, TOP = 138; // car image sits TOP px below the canvas edge
  const REGIONS = ['front', 'side', 'rear'];
  const COVER = { 360: [1, 1, 1], 270: [0, 1, 1], 180: [0, 1, 0] };
  const SCREEN = [[45, 14], [256, 47], [255, 132], [45, 115]]; // lit face of studio-led.webp

  const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  let assets;
  const getAssets = () => (assets = assets || Promise.all(
    ['studio-car-base', ...REGIONS.map((r) => `studio-car-${r}`), 'studio-led'].map((n) => load(`assets/${n}.webp`)),
  ).then(([base, front, side, rear, led]) => ({ base, front, side, rear, led })));

  const layer = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const lum = (hex) => {
    const [r, g, b] = [1, 3, 5].map((i) => { const c = parseInt(hex.slice(i, i + 2), 16) / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const inkOn = (hex) => (lum(hex) > 0.36 ? '#0E2244' : '#FFFFFF');
  const isArabic = (s) => /[\u0600-\u06FF]/.test(s);

  function fitText(ctx, text, weight, max, size, min) {
    const fam = isArabic(text) ? "'Cairo','Plus Jakarta Sans',sans-serif" : "'Plus Jakarta Sans',sans-serif";
    do { ctx.font = `${weight} ${size}px ${fam}`; size -= 2; } while (ctx.measureText(text).width > max && size > min);
    ctx.direction = isArabic(text) ? 'rtl' : 'ltr';
  }

  function create(canvas, initial = {}) {
    canvas.width = W;
    canvas.height = H;
    canvas.setAttribute('role', 'img');
    const ctx = canvas.getContext('2d');
    const s = { coverage: '360', led: false, primary: '#1E4B8F', accent: '#FDC632', brand: 'intishaar', tagline: '', ...initial };
    const mix = [...COVER[s.coverage]];
    let ledMix = s.led ? 1 : 0, img = null, raf = 0;

    function paintWrap() {
      const [mask, m] = layer();
      REGIONS.forEach((r, i) => { if (mix[i] > 0.01) { m.globalAlpha = mix[i]; m.drawImage(img[r], 0, TOP); } });
      const [art, a] = layer();
      a.fillStyle = s.primary;
      a.fillRect(0, 0, W, H);
      // Accent sweep: low along the doors, climbing over the rear quarter
      a.fillStyle = s.accent;
      a.beginPath();
      a.moveTo(-20, 405);
      a.bezierCurveTo(330, 520, 700, 505, 880, 432);
      a.bezierCurveTo(985, 388, 1050, 320, 1120, 205);
      a.lineTo(1120, 268);
      a.bezierCurveTo(1050, 372, 1000, 425, 890, 468);
      a.bezierCurveTo(700, 540, 330, 556, -20, 432);
      a.fill();
      a.globalAlpha = 0.5;
      a.lineWidth = 5;
      a.strokeStyle = s.accent;
      a.beginPath();
      a.moveTo(-20, 384);
      a.bezierCurveTo(330, 500, 700, 484, 870, 412);
      a.bezierCurveTo(970, 368, 1040, 296, 1100, 190);
      a.stroke();
      a.globalAlpha = 1;
      // Lettering follows the slope of the doors
      const brand = s.brand || t('Your brand', 'علامتك هنا');
      a.save();
      a.transform(1, -0.105, 0, 1, 768, 352);
      a.fillStyle = inkOn(s.primary);
      a.textAlign = 'center';
      a.textBaseline = 'middle';
      fitText(a, brand, 800, 318, 74, 22);
      a.fillText(brand, 0, s.tagline ? 4 : 14);
      if (s.tagline) {
        fitText(a, s.tagline, 600, 300, 22, 11);
        a.globalAlpha = 0.92;
        a.fillText(s.tagline, 0, 52);
      }
      a.restore();
      a.globalCompositeOperation = 'destination-in';
      a.drawImage(mask, 0, 0);
      return art;
    }

    function paintLed() {
      const w = 420, h = 200;
      const [face, f] = layer(w, h);
      const g = f.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, s.primary); g.addColorStop(1, s.primary);
      f.fillStyle = g; f.fillRect(0, 0, w, h);
      f.fillStyle = s.accent;
      f.beginPath(); f.moveTo(0, 0); f.lineTo(46, 0); f.lineTo(20, h); f.lineTo(0, h); f.fill();
      f.beginPath(); f.moveTo(w, 0); f.lineTo(w - 14, 0); f.lineTo(w - 46, h); f.lineTo(w, h); f.fill();
      f.fillStyle = inkOn(s.primary);
      f.textAlign = 'center'; f.textBaseline = 'middle';
      const brand = s.brand || t('Your brand', 'علامتك هنا');
      fitText(f, brand, 800, 300, 76, 20);
      f.fillText(brand, w / 2, h / 2 + 4);
      const [box, b] = layer(270, 140);
      b.drawImage(img.led, 0, 0);
      for (let x = 0; x < 212; x++) {
        const k = x / 211;
        const top = SCREEN[0][1] + (SCREEN[1][1] - SCREEN[0][1]) * k, bot = SCREEN[3][1] + (SCREEN[2][1] - SCREEN[3][1]) * k;
        b.drawImage(face, k * (w - 2), 0, 2, h, 45 + x, top, 1.4, bot - top);
      }
      const gl = b.createLinearGradient(45, 14, 160, 120);
      gl.addColorStop(0, 'rgba(255,255,255,.22)'); gl.addColorStop(0.5, 'rgba(255,255,255,0)');
      b.globalCompositeOperation = 'source-atop'; b.fillStyle = gl; b.fillRect(45, 0, 212, 140);
      return box;
    }

    function shadow(cx, cy, rx, ry, alpha) {
      ctx.save();
      ctx.translate(cx, cy); ctx.scale(1, ry / rx);
      const g = ctx.createRadialGradient(0, 0, rx * 0.15, 0, 0, rx);
      g.addColorStop(0, `rgba(6,14,30,${alpha})`); g.addColorStop(0.6, `rgba(6,14,30,${alpha * 0.55})`); g.addColorStop(1, 'rgba(6,14,30,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 7); ctx.fill();
      ctx.restore();
    }

    function draw() {
      if (!img) return;
      ctx.clearRect(0, 0, W, H);
      shadow(560, 545, 560, 52, 0.42);
      shadow(300, 560, 300, 32, 0.4);
      shadow(760, 520, 340, 34, 0.45);
      shadow(462, 578, 120, 14, 0.7);
      shadow(1012, 522, 90, 12, 0.7);
      if (ledMix > 0.01) {
        ctx.save();
        ctx.globalAlpha = ledMix;
        const rise = (1 - ledMix) * -14;
        ctx.fillStyle = '#141B28';
        ctx.fillRect(628, 134, 9, 22); ctx.fillRect(800, 140, 9, 22);
        ctx.drawImage(paintLed(), 584, 14 + rise);
        ctx.restore();
      }
      ctx.drawImage(img.base, 0, TOP);
      if (ledMix > 0.01) { // light spilling on the roof
        ctx.save(); ctx.globalAlpha = 0.35 * ledMix; ctx.globalCompositeOperation = 'source-atop';
        ctx.translate(712, 158); ctx.scale(1, 0.12);
        const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 170); g.addColorStop(0, s.accent); g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g; ctx.fillRect(-170, -170, 340, 340); ctx.restore();
      }
      const art = paintWrap();
      ctx.globalCompositeOperation = 'multiply';
      ctx.drawImage(art, 0, 0);
      // Clear-coat highlights on top of the vinyl
      const [gloss, g] = layer();
      const lg = g.createLinearGradient(0, 200, 0, 520);
      lg.addColorStop(0, 'rgba(255,255,255,.34)'); lg.addColorStop(0.32, 'rgba(255,255,255,.07)'); lg.addColorStop(0.55, 'rgba(255,255,255,.12)'); lg.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = lg; g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = 'destination-in'; g.drawImage(art, 0, 0);
      ctx.globalCompositeOperation = 'screen';
      ctx.drawImage(gloss, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
    }

    function label() {
      const cov = { 360: t('full 360° wrap', 'تغليف كامل 360°'), 270: t('270° partial wrap', 'تغليف جزئي 270°'), 180: t('180° door panels', 'الأبواب الجانبية 180°') }[s.coverage];
      canvas.setAttribute('aria-label', t(`Car preview for ${s.brand || 'your brand'}: ${cov}${s.led ? ' with a digital roof screen' : ''}`, `معاينة سيارة ${s.brand || 'علامتك'}: ${cov}${s.led ? ' مع شاشة علوية رقمية' : ''}`));
    }

    function tick() {
      raf = 0;
      let moving = false;
      const step = (v, to) => { const d = to - v; if (Math.abs(d) < 0.02) return to; moving = true; return v + d * 0.24; };
      COVER[s.coverage].forEach((to, i) => { mix[i] = step(mix[i], to); });
      ledMix = step(ledMix, s.led ? 1 : 0);
      draw();
      if (moving) raf = requestAnimationFrame(tick);
    }
    function set(patch) {
      Object.assign(s, patch);
      s.coverage = String(s.coverage);
      if (IntishaarUI.REDUCED) { COVER[s.coverage].forEach((v, i) => { mix[i] = v; }); ledMix = s.led ? 1 : 0; }
      label();
      if (img && !raf) raf = requestAnimationFrame(tick);
    }

    getAssets().then((a) => { img = a; draw(); canvas.classList.add('ready'); });
    document.fonts?.ready.then(() => Promise.all(["800 40px 'Plus Jakarta Sans'", "800 40px 'Cairo'"].map((f) => document.fonts.load(f, isAr() ? 'إنتشار' : 'Intishaar')))).then(draw);
    window.addEventListener('intishaar:langchange', () => { label(); draw(); });
    label();
    return { set, state: s };
  }

  return { create };
})();
