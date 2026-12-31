/* ==========================================================================
   INTISHAAR MAP: dependency-free vector map of Greater Khartoum (canvas, HiDPI)
   Geometry is a hand-drawn schematic in real lon/lat: the Blue Nile, White Nile
   and main Nile, Tuti Island, the airport, main roads and bridges. Local streets
   are generated. Fleet, POI and score data are simulated for the demo.
   ========================================================================== */
window.IntishaarMap = (() => {
  const { t, tr, esc, isAr, num } = IntishaarI18n;
  const LON0 = 32.535, LAT0 = 15.6;
  const P = ([lon, lat]) => ({ x: (lon - LON0) * 107200, y: -(lat - LAT0) * 110650 });
  const toLonLat = (p) => [+(LON0 + p.x / 107200).toFixed(5), +(LAT0 - p.y / 110650).toFixed(5)];
  const line = (...pts) => pts.map(P);

  const RIVERS = [
    { w: 520, pts: line([32.68, 15.5], [32.652, 15.53], [32.632, 15.552], [32.615, 15.575], [32.6, 15.592], [32.584, 15.606], [32.565, 15.6148], [32.548, 15.6162], [32.532, 15.6142], [32.515, 15.612], [32.498, 15.6135]) },
    { w: 300, pts: line([32.535, 15.6155], [32.5285, 15.6225], [32.5235, 15.632], [32.517, 15.6405], [32.509, 15.646]) },
    { w: 880, pts: line([32.462, 15.44], [32.4665, 15.48], [32.466, 15.52], [32.472, 15.552], [32.481, 15.58], [32.49, 15.6], [32.4965, 15.616], [32.4985, 15.632], [32.506, 15.648]) },
    { w: 700, pts: line([32.506, 15.648], [32.515, 15.664], [32.5235, 15.685], [32.528, 15.71], [32.532, 15.75]) },
  ];
  const DISTRICTS = [
    { a: 27, gap: 250, poly: line([32.36, 15.78], [32.535, 15.78], [32.528, 15.71], [32.51, 15.65], [32.4965, 15.616], [32.481, 15.58], [32.466, 15.52], [32.462, 15.42], [32.36, 15.42]) },
    { a: -5, gap: 210, poly: line([32.497, 15.614], [32.515, 15.612], [32.548, 15.616], [32.553, 15.6], [32.548, 15.594], [32.488, 15.594]) },
    { a: 4, gap: 260, poly: line([32.488, 15.594], [32.548, 15.594], [32.549, 15.572], [32.549, 15.42], [32.462, 15.42], [32.466, 15.52]) },
    { a: -9, gap: 250, poly: line([32.558, 15.615], [32.584, 15.606], [32.615, 15.575], [32.68, 15.5], [32.68, 15.42], [32.549, 15.42], [32.549, 15.572], [32.558, 15.575]) },
    { a: 7, gap: 240, poly: line([32.509, 15.646], [32.535, 15.616], [32.555, 15.616], [32.556, 15.78], [32.535, 15.78], [32.528, 15.71]) },
    { a: -21, gap: 270, poly: line([32.555, 15.616], [32.584, 15.606], [32.615, 15.575], [32.68, 15.5], [32.75, 15.5], [32.75, 15.78], [32.556, 15.78]) },
  ];
  const TUTI = line([32.504, 15.6185], [32.515, 15.6165], [32.526, 15.6185], [32.5235, 15.6265], [32.517, 15.635], [32.508, 15.6405], [32.5025, 15.63]);
  const PARKS = [line([32.489, 15.593], [32.4955, 15.605], [32.5, 15.603], [32.498, 15.594]), line([32.565, 15.6105], [32.576, 15.607], [32.574, 15.6035], [32.565, 15.6055]), line([32.585, 15.63], [32.597, 15.634], [32.6, 15.626], [32.588, 15.622])];
  const AIRPORT = line([32.5492, 15.6012], [32.5585, 15.6022], [32.5592, 15.5762], [32.5488, 15.5735]);
  const RUNWAY = line([32.5532, 15.5995], [32.5534, 15.5762]);

  const ROADS = {
    nile: line([32.501, 15.6065], [32.512, 15.6072], [32.53, 15.6096], [32.546, 15.6112], [32.562, 15.6098], [32.575, 15.6035], [32.588, 15.592], [32.601, 15.576]),
    africa: line([32.546, 15.6112], [32.5462, 15.6035], [32.5465, 15.59], [32.5465, 15.5735], [32.545, 15.56], [32.541, 15.54], [32.537, 15.515], [32.533, 15.47]),
    obaid: line([32.562, 15.6098], [32.5615, 15.595], [32.5617, 15.58], [32.563, 15.5615], [32.5665, 15.548], [32.572, 15.528], [32.58, 15.49]),
    sixty: line([32.575, 15.6035], [32.576, 15.5855], [32.577, 15.5625], [32.582, 15.5435], [32.59, 15.52], [32.6, 15.49]),
    gamhuria: line([32.4995, 15.6005], [32.512, 15.6015], [32.5275, 15.603], [32.5462, 15.6035]),
    qasr: line([32.53, 15.6096], [32.5275, 15.603], [32.526, 15.59], [32.525, 15.577], [32.524, 15.557], [32.522, 15.52]),
    makNimir: line([32.5345, 15.6101], [32.5352, 15.622], [32.538, 15.6365], [32.541, 15.651], [32.543, 15.675], [32.546, 15.72]),
    omdBridge: line([32.4995, 15.6005], [32.4905, 15.6085], [32.4825, 15.6165], [32.481, 15.63], [32.483, 15.643], [32.482, 15.668], [32.488, 15.7]),
    kober: line([32.562, 15.6098], [32.561, 15.62], [32.5595, 15.635], [32.565, 15.6505], [32.574, 15.675], [32.583, 15.71]),
    shambat: line([32.44, 15.636], [32.462, 15.64], [32.483, 15.643], [32.5, 15.6525], [32.518, 15.653], [32.541, 15.651], [32.565, 15.6505], [32.592, 15.646], [32.63, 15.642]),
    manshiya: line([32.576, 15.5855], [32.592, 15.5875], [32.608, 15.594], [32.628, 15.604], [32.66, 15.616]),
    mashtal: line([32.487, 15.5545], [32.504, 15.556], [32.524, 15.557], [32.545, 15.56], [32.563, 15.5615], [32.577, 15.5625], [32.598, 15.561]),
    southRing: line([32.485, 15.528], [32.51, 15.529], [32.5385, 15.531], [32.5712, 15.531], [32.5863, 15.531], [32.63, 15.534]),
    west: line([32.4825, 15.6165], [32.462, 15.605], [32.443, 15.588], [32.42, 15.57]),
    westNorth: line([32.462, 15.64], [32.455, 15.665], [32.45, 15.7]),
  };
  const TRAFFIC = { nile: 0.92, africa: 0.98, obaid: 0.74, sixty: 0.58, gamhuria: 0.88, qasr: 0.7, makNimir: 0.8, omdBridge: 0.95, kober: 0.66, shambat: 0.6, manshiya: 0.42, mashtal: 0.52, southRing: 0.34, west: 0.4, westNorth: 0.24 };

  const ZONES = [
    { id: 'Khartoum Airport', at: P([32.5492, 15.5885]), r: 900, dx: 0, dy: 1 },
    { id: 'Nile St / CBD', at: P([32.523, 15.604]), r: 1050, dx: 0, dy: -1 },
    { id: 'Kafouri & Bahri', at: P([32.552, 15.6405]), r: 1200, dx: 0, dy: -1 },
    { id: 'Afra / Arkaweet', at: P([32.5674, 15.5542]), r: 1000, dx: 0, dy: 1 },
    { id: 'University District', at: P([32.5435, 15.6085]), r: 620, dx: 1, dy: -1 },
    { id: 'Omdurman Commercial', at: P([32.4815, 15.641]), r: 1050, dx: 0, dy: -1 },
    { id: 'Exhibition Grounds', at: P([32.5805, 15.5985]), r: 760, dx: 1, dy: 0 },
  ];
  const EXPO = ZONES[6].at;

  /* ---------- Route geometry ---------- */
  function measure(pts) {
    // Round corners a little, then store cumulative distance
    const out = [pts[0]];
    for (let i = 1; i < pts.length - 1; i++) {
      const [a, b, c] = [pts[i - 1], pts[i], pts[i + 1]];
      const la = Math.hypot(a.x - b.x, a.y - b.y), lc = Math.hypot(c.x - b.x, c.y - b.y), r = Math.min(140, la / 2, lc / 2);
      const p1 = { x: b.x + ((a.x - b.x) / la) * r, y: b.y + ((a.y - b.y) / la) * r }, p2 = { x: b.x + ((c.x - b.x) / lc) * r, y: b.y + ((c.y - b.y) / lc) * r };
      for (let k = 0; k <= 5; k++) { const u = k / 5; out.push({ x: (1 - u) ** 2 * p1.x + 2 * u * (1 - u) * b.x + u * u * p2.x, y: (1 - u) ** 2 * p1.y + 2 * u * (1 - u) * b.y + u * u * p2.y }); }
    }
    out.push(pts[pts.length - 1]);
    const d = [0];
    for (let i = 1; i < out.length; i++) d.push(d[i - 1] + Math.hypot(out[i].x - out[i - 1].x, out[i].y - out[i - 1].y));
    return { pts: out, d, len: d[d.length - 1] };
  }
  function at(route, s) {
    s = Math.max(0, Math.min(route.len - 0.01, s));
    let i = 1;
    while (route.d[i] < s) i++;
    const u = (s - route.d[i - 1]) / (route.d[i] - route.d[i - 1] || 1), a = route.pts[i - 1], b = route.pts[i];
    return { x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, h: Math.atan2(b.y - a.y, b.x - a.x) };
  }
  const R = ROADS;
  const ROUTES = [
    [...R.obaid.slice(0, 5).reverse(), ...R.nile.slice(0, 4).reverse()],
    [...R.africa.slice(1, 6).reverse(), ...R.gamhuria.slice(0, 3).reverse(), ...R.omdBridge.slice(1, 6)],
    [...R.gamhuria.slice(0, 3), R.nile[2], ...R.makNimir.slice(0, 4), R.shambat[6], ...R.kober.slice(0, 3).reverse()],
    [...R.sixty.slice(0, 4).reverse(), ...R.nile.slice(2, 5).reverse()],
    [...R.mashtal.slice(1, 6), ...R.sixty.slice(0, 2).reverse(), ...R.nile.slice(6, 8)],
  ].map(measure);

  /* ---------- Geometry helpers ---------- */
  const segDist = (p, a, b) => {
    const dx = b.x - a.x, dy = b.y - a.y, u = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(p.x - a.x - u * dx, p.y - a.y - u * dy);
  };
  const inRiver = (p, pad = 0) => RIVERS.some((r) => r.pts.some((a, i) => i && segDist(p, r.pts[i - 1], a) < r.w / 2 + pad));
  const inPoly = (p, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a.y > p.y) !== (b.y > p.y) && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) c = !c; } return c; };
  const rand = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  /* ---------- Simulated layers ---------- */
  const POI_KINDS = [
    { id: 'retail', en: 'Shop', ar: 'متجر', c: '#FDC632' },
    { id: 'pharmacy', en: 'Pharmacy', ar: 'صيدلية', c: '#5EE0A8' },
    { id: 'bank', en: 'Bank or ATM', ar: 'بنك أو صراف', c: '#7CC8FF' },
    { id: 'food', en: 'Restaurant', ar: 'مطعم', c: '#FF9BC2' },
  ];
  const POIS = (() => {
    const r = rand(41), out = [];
    ZONES.forEach((z, zi) => {
      for (let n = 0; n < 24; n++) {
        const a = r() * 6.283, d = Math.sqrt(-2 * Math.log(r() + 0.001)) * z.r * 0.62;
        const p = { x: z.at.x + Math.cos(a) * d, y: z.at.y + Math.sin(a) * d };
        if (inRiver(p, 90) || inPoly(p, AIRPORT) || inPoly(p, TUTI)) continue;
        out.push({ ...p, kind: POI_KINDS[Math.floor(r() * 4)], zone: z.id, n: 100 * (zi + 1) + n });
      }
    });
    return out;
  })();
  const SITES = [
    { id: 'airport', at: P([32.5465, 15.5815]), en: 'Airport corridor', ar: 'محور المطار', score: 94, pois: 1284, foot: 68400, rivals: 6, en2: 'Heavy commuter dwell on Africa Street and few direct competitors within ten minutes.', ar2: 'حركة يومية كثيفة على شارع أفريقيا وعدد قليل من المنافسين في نطاق عشر دقائق.' },
    { id: 'nile', at: P([32.5275, 15.603]), en: 'Nile Street and downtown', ar: 'شارع النيل ووسط المدينة', score: 91, pois: 1096, foot: 54200, rivals: 14, en2: 'The densest office and government footfall, with more established competitors.', ar2: 'أعلى كثافة للمكاتب والجهات الحكومية، مع منافسين أكثر رسوخاً.' },
    { id: 'afra', at: P([32.5674, 15.5562]), en: 'Afra and Arkaweet', ar: 'عفراء وأركويت', score: 88, pois: 742, foot: 41900, rivals: 9, en2: 'A family retail cluster with strong evening and weekend traffic.', ar2: 'تجمع تجاري عائلي بحركة قوية مساءً وفي عطلة نهاية الأسبوع.' },
  ];
  const spend = (p) => ZONES.reduce((s, z, i) => s + [0.5, 0.62, 0.95, 0.85, 0.5, 0.45, 0.6][i] * Math.exp(-((Math.hypot(p.x - z.at.x, p.y - z.at.y) / 1900) ** 2)), 0);
  const HEX = (() => {
    const s = 430, out = [];
    for (let row = -16; row <= 16; row++) for (let q = -18; q <= 18; q++) {
      const p = { x: s * Math.sqrt(3) * (q + (row & 1) / 2), y: s * 1.5 * row };
      const v = Math.min(1, spend(p) * (0.86 + 0.28 * Math.abs(Math.sin(q * 12.9 + row * 78.2))));
      if (v > 0.12 && !inRiver(p, -60) && !inPoly(p, AIRPORT)) out.push({ ...p, v, s });
    }
    return out;
  })();
  /** Drive-time shape: reaches further along roads, stops at the river unless a bridge is close. */
  function isochrone(c, minutes) {
    const pts = [];
    for (let k = 0; k < 72; k++) {
      const a = (k / 72) * Math.PI * 2, along = Math.max(Math.abs(Math.cos(a - 1.57)) ** 6, Math.abs(Math.cos(a - 0.05)) ** 8);
      const max = minutes * 215 * (0.74 + 0.42 * along + 0.07 * Math.sin(a * 5 + c.x));
      let d = 0;
      while (d < max) { d += 60; if (inRiver({ x: c.x + Math.cos(a) * d, y: c.y + Math.sin(a) * d }, 40)) break; }
      pts.push({ x: c.x + Math.cos(a) * d, y: c.y + Math.sin(a) * d });
    }
    return pts;
  }
  SITES.forEach((s) => { s.iso = [15, 10, 5].map((m) => ({ m, pts: isochrone(s.at, m) })); });

  const mixHex = (stops, v) => {
    const n = stops.length - 1, i = Math.min(n - 1, Math.floor(v * n)), u = v * n - i;
    const c = (h, o) => parseInt(h.slice(o, o + 2), 16);
    return `rgb(${[1, 3, 5].map((o) => Math.round(c(stops[i], o) + (c(stops[i + 1], o) - c(stops[i], o)) * u)).join(',')})`;
  };
  const TRAFFIC_RAMP = ['#4B78B8', '#FDC632', '#FF5A7A'];
  const SPEND_RAMP = ['#2B2A6B', '#7A5BE8', '#F3A6E0'];

  /* ---------- Map instance ---------- */
  function create(host, opts = {}) {
    host.classList.add('map');
    const canvas = document.createElement('canvas');
    canvas.tabIndex = opts.still ? -1 : 0;
    const tip = Object.assign(document.createElement('div'), { className: 'map-tip', hidden: true });
    const ctl = Object.assign(document.createElement('div'), { className: 'map-ctl' });
    host.append(canvas, tip, ctl);
    if (opts.still) { ctl.hidden = true; canvas.style.pointerEvents = 'none'; host.setAttribute('aria-hidden', 'true'); }
    const ctx = canvas.getContext('2d');
    const base = document.createElement('canvas'), heat = document.createElement('canvas');
    const st = { mode: 'routes', swarm: false, paused: IntishaarUI.REDUCED, layers: {}, site: SITES[0], selected: null, zones: null, ...opts.state };
    const view = { cx: opts.center?.x ?? 0, cy: opts.center?.y ?? 200, zoom: 1 };
    let w = 0, h = 0, dpr = 1, k = 0.05, dirty = true, visible = true, last = 0, hover = null, raf = 0;

    const vehicles = opts.vehicles || [];
    vehicles.forEach((v, i) => {
      v.route = ROUTES[i % ROUTES.length];
      v.s = v.route.len * ((i * 0.377) % 1);
      v.dir = i % 2 ? -1 : 1;
      v.v = 60 + (i % 5) * 9; // map metres per second, sped up for the demo
      v.a = (i / vehicles.length) * 6.283;
      Object.assign(v, at(v.route, v.s));
      if (v.dir < 0) v.h += Math.PI;
    });

    const sx = (p) => (p.x - view.cx) * k + w / 2, sy = (p) => (p.y - view.cy) * k + h / 2;
    const toMap = (x, y) => ({ x: (x - w / 2) / k + view.cx, y: (y - h / 2) / k + view.cy });
    const path = (c, pts, close) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(sx(p), sy(p)) : c.moveTo(sx(p), sy(p)))); if (close) c.closePath(); };
    const smooth = (c, pts) => { c.beginPath(); c.moveTo(sx(pts[0]), sy(pts[0])); for (let i = 1; i < pts.length - 1; i++) c.quadraticCurveTo(sx(pts[i]), sy(pts[i]), (sx(pts[i]) + sx(pts[i + 1])) / 2, (sy(pts[i]) + sy(pts[i + 1])) / 2); const e = pts[pts.length - 1]; c.lineTo(sx(e), sy(e)); };
    const font = (c, weight, size) => { c.font = `${weight} ${size}px ${isAr() ? "'IBM Plex Sans Arabic'," : ''}'Plus Jakarta Sans',sans-serif`; c.direction = isAr() ? 'rtl' : 'ltr'; };

    function resize() {
      const r = host.getBoundingClientRect();
      if (!r.width) return;
      w = r.width; h = r.height; dpr = Math.min(2, devicePixelRatio || 1);
      [canvas, base].forEach((c) => { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); });
      dirty = true; draw();
    }
    function rescale() { k = (opts.still ? Math.max(w / 9500, 0.04) : Math.max(Math.min(w / 11800, h / 12400), 0.03)) * view.zoom; }

    function drawBase() {
      const c = base.getContext('2d');
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.fillStyle = '#0A1730'; c.fillRect(0, 0, w, h);
      c.lineCap = 'round'; c.lineJoin = 'round';
      // Local streets, clipped to each district
      const diag = Math.hypot(w, h) / k / 2 + 400;
      DISTRICTS.forEach((d) => {
        c.save(); path(c, d.poly, true); c.clip();
        c.fillStyle = '#0D1C39'; c.fill();
        const a = (d.a * Math.PI) / 180;
        [[a, 1], [a + Math.PI / 2, 1.45]].forEach(([ang, f]) => {
          const ux = Math.cos(ang), uy = Math.sin(ang), gap = d.gap * f, off = view.cx * -uy + view.cy * ux;
          const n0 = Math.floor((off - diag) / gap), n1 = Math.ceil((off + diag) / gap);
          for (let n = n0; n <= n1; n++) {
            const major = n % 4 === 0;
            const o = n * gap, along = view.cx * ux + view.cy * uy;
            const p = { x: -uy * o + ux * (along - diag), y: ux * o + uy * (along - diag) }, q = { x: -uy * o + ux * (along + diag), y: ux * o + uy * (along + diag) };
            c.strokeStyle = major ? '#20375F' : '#172A4C'; c.lineWidth = major ? Math.max(1.2, 26 * k) : Math.max(0.6, 11 * k);
            c.beginPath(); c.moveTo(sx(p), sy(p)); c.lineTo(sx(q), sy(q)); c.stroke();
          }
        });
        c.restore();
      });
      PARKS.forEach((p) => { path(c, p, true); c.fillStyle = '#10342F'; c.fill(); });
      // Water
      [[90, '#15406B'], [0, '#0C2C50']].forEach(([pad, col]) => RIVERS.forEach((r) => { smooth(c, r.pts); c.strokeStyle = col; c.lineWidth = (r.w + pad) * k; c.stroke(); }));
      path(c, TUTI, true); c.fillStyle = '#12302F'; c.fill(); c.strokeStyle = '#1C4A48'; c.lineWidth = 1; c.stroke();
      // Airport
      path(c, AIRPORT, true); c.fillStyle = '#13244A'; c.fill(); c.strokeStyle = '#2A4577'; c.lineWidth = 1; c.stroke();
      path(c, RUNWAY); c.strokeStyle = '#3A5488'; c.lineWidth = Math.max(4, 110 * k); c.lineCap = 'butt'; c.stroke();
      c.setLineDash([5, 5]); c.strokeStyle = '#A9BCE0'; c.lineWidth = 1; c.stroke(); c.setLineDash([]); c.lineCap = 'round';
      // Main roads
      const roads = Object.entries(ROADS);
      roads.forEach(([, p]) => { path(c, p); c.strokeStyle = '#071226'; c.lineWidth = Math.max(4.5, 95 * k); c.stroke(); });
      roads.forEach(([, p]) => { path(c, p); c.strokeStyle = '#3D5A8E'; c.lineWidth = Math.max(2.4, 58 * k); c.stroke(); });

      if (st.layers.spending) HEX.forEach((x) => {
        c.beginPath();
        for (let i = 0; i < 6; i++) { const a = (i * 60 - 30) * Math.PI / 180, p = { x: x.x + Math.cos(a) * x.s * 0.94, y: x.y + Math.sin(a) * x.s * 0.94 }; i ? c.lineTo(sx(p), sy(p)) : c.moveTo(sx(p), sy(p)); }
        c.closePath(); c.globalAlpha = 0.28 + x.v * 0.45; c.fillStyle = mixHex(SPEND_RAMP, x.v); c.fill(); c.globalAlpha = 1;
      });
      if (st.layers.traffic) roads.forEach(([id, p]) => { path(c, p); c.strokeStyle = mixHex(TRAFFIC_RAMP, TRAFFIC[id]); c.lineWidth = Math.max(2.5, (28 + 70 * TRAFFIC[id]) * k); c.stroke(); });
      if (st.layers.catchment) SITES.forEach((s) => {
        const on = s === st.site;
        s.iso.forEach(({ m, pts }) => {
          if (!on && m !== 10) return;
          path(c, pts, true); c.fillStyle = on ? 'rgba(124,200,255,.13)' : 'rgba(124,200,255,.05)'; c.fill();
          c.strokeStyle = on ? `rgba(150,212,255,${m === 5 ? 0.95 : m === 10 ? 0.75 : 0.45})` : 'rgba(150,212,255,.35)'; c.lineWidth = on && m === 5 ? 2 : 1.25; c.setLineDash(m === 15 ? [4, 5] : []); c.stroke(); c.setLineDash([]);
        });
      });
      if (st.mode === 'heatmap') drawHeat(c);

      // Water and place names
      c.textAlign = 'center'; c.textBaseline = 'middle';
      font(c, 600, 11.5); c.fillStyle = '#7FB0DC';
      [[[32.6, 15.5905], 'Blue Nile', 'النيل الأزرق', 0.72], [[32.4692, 15.543], 'White Nile', 'النيل الأبيض', -1.27], [[32.5195, 15.674], 'Nile', 'النيل', -1.1]].forEach(([ll, en, ar, rot]) => { const p = P(ll); c.save(); c.translate(sx(p), sy(p)); c.rotate(rot); c.fillText(t(en, ar), 0, 0); c.restore(); });
      font(c, 600, 11); c.fillStyle = '#7E93BC';
      [[[32.514, 15.6275], 'Tuti', 'توتي'], [[32.447, 15.655], 'Omdurman', 'أمدرمان'], [[32.6, 15.665], 'East Nile', 'شرق النيل'], [[32.507, 15.567], 'Khartoum', 'الخرطوم']].forEach(([ll, en, ar]) => { const p = P(ll); c.fillText(t(en, ar), sx(p), sy(p)); });
    }

    function drawHeat(c) {
      const q = 5, hw = Math.ceil(w / q), hh = Math.ceil(h / q);
      heat.width = hw; heat.height = hh;
      const g = heat.getContext('2d', { willReadFrequently: true });
      g.globalCompositeOperation = 'lighter';
      const blob = (p, r, a) => { const x = sx(p) / q, y = sy(p) / q, rr = (r * k) / q; const gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, `rgba(0,0,0,${a})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); };
      ROUTES.forEach((r) => { for (let s = 0; s < r.len; s += 180) { const p = at(r, s); const near = ZONES.reduce((m, z) => Math.max(m, Math.exp(-((Math.hypot(p.x - z.at.x, p.y - z.at.y) / 1100) ** 2))), 0); blob(p, 520, 0.05 + near * 0.13); } });
      const im = g.getImageData(0, 0, hw, hh), d = im.data;
      const ramp = [[46, 60, 160], [142, 60, 200], [230, 50, 120], [255, 140, 70], [255, 226, 130]];
      for (let i = 0; i < d.length; i += 4) {
        const v = Math.min(1, d[i + 3] / 235); if (v < 0.02) continue;
        const f = v * 4, n = Math.min(3, Math.floor(f)), u = f - n;
        for (let j = 0; j < 3; j++) d[i + j] = ramp[n][j] + (ramp[n + 1][j] - ramp[n][j]) * u;
        d[i + 3] = Math.min(215, 40 + v * 230) * Math.min(1, v / 0.12);
      }
      g.putImageData(im, 0, 0);
      c.imageSmoothingQuality = 'high'; c.drawImage(heat, 0, 0, w, h);
    }

    function tag(text, x, y, col = '#EAF1FF', bg = 'rgba(7,17,36,.82)') {
      font(ctx, 600, 11.5); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const tw = ctx.measureText(text).width + 16;
      x = Math.max(tw / 2 + 6, Math.min(w - tw / 2 - 6, x)); y = Math.max(16, Math.min(h - 16, y));
      ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(x - tw / 2, y - 11, tw, 22, 6); ctx.fill();
      ctx.fillStyle = col; ctx.fillText(text, x, y + 0.5);
    }

    function carIcon(v, sel, hov) {
      const x = sx(v), y = sy(v), z = Math.min(1.5, Math.max(0.85, k / 0.05));
      ctx.save(); ctx.translate(x, y);
      if (sel || hov) { ctx.beginPath(); ctx.arc(0, 0, 17 * z, 0, 7); ctx.fillStyle = sel ? 'rgba(255,90,150,.22)' : 'rgba(253,198,50,.2)'; ctx.fill(); ctx.strokeStyle = sel ? '#FF7DAE' : '#FDC632'; ctx.lineWidth = 1.5; ctx.stroke(); }
      ctx.rotate(v.h); ctx.scale(z, z);
      ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 5;
      ctx.fillStyle = sel ? '#FF5A96' : '#FDC632'; ctx.beginPath(); ctx.roundRect(-9, -4.6, 18, 9.2, [3, 4.4, 4.4, 3]); ctx.fill();
      ctx.shadowBlur = 0; ctx.fillStyle = '#0E2244';
      ctx.beginPath(); ctx.moveTo(1.6, -3.4); ctx.quadraticCurveTo(5.4, 0, 1.6, 3.4); ctx.lineTo(-0.4, 2.7); ctx.lineTo(-0.4, -2.7); ctx.fill();
      ctx.beginPath(); ctx.roundRect(-6.6, -3, 2, 6, 0.8); ctx.fill();
      ctx.restore();
    }

    function step(dt) {
      vehicles.forEach((v) => {
        if (st.swarm) {
          v.a += dt * (0.34 - (v.a0 = v.a0 || 0)); // slow loop around the venue
          const ring = 560 + (vehicles.indexOf(v) % 3) * 230;
          const goal = { x: EXPO.x + Math.cos(v.a) * ring * 1.15, y: EXPO.y + Math.sin(v.a) * ring };
          const dx = goal.x - v.x, dy = goal.y - v.y, f = 1 - Math.exp(-dt * 1.5);
          v.x += dx * f; v.y += dy * f;
          const target = Math.hypot(dx, dy) > 260 ? Math.atan2(dy, dx) : v.a + Math.PI / 2;
          v.h += Math.atan2(Math.sin(target - v.h), Math.cos(target - v.h)) * f * 2.2;
          v.away = true;
        } else {
          v.s += v.v * v.dir * dt;
          if (v.s > v.route.len) { v.s = v.route.len; v.dir = -1; } else if (v.s < 0) { v.s = 0; v.dir = 1; }
          const p = at(v.route, v.s), hd = p.h + (v.dir < 0 ? Math.PI : 0), f = v.away ? 1 - Math.exp(-dt * 1.6) : 1;
          v.x += (p.x - v.x) * f; v.y += (p.y - v.y) * f;
          v.h += Math.atan2(Math.sin(hd - v.h), Math.cos(hd - v.h)) * Math.min(1, dt * 7);
          if (v.away && Math.hypot(p.x - v.x, p.y - v.y) < 30) v.away = false;
        }
      });
    }

    function draw(now = 0) {
      if (!w) return;
      if (dirty) { rescale(); drawBase(); dirty = false; }
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(base, 0, 0); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const pulse = st.paused ? 0.5 : (now / 2600) % 1;

      if (vehicles.length) {
        ZONES.forEach((z) => {
          if (st.zones && !st.zones.includes(z.id)) return;
          const x = sx(z.at), y = sy(z.at), r = z.r * k;
          if (st.mode === 'ble') {
            [pulse, (pulse + 0.5) % 1].forEach((u) => { ctx.beginPath(); ctx.arc(x, y, r * (0.25 + u * 0.9), 0, 7); ctx.strokeStyle = `rgba(94,224,168,${0.7 * (1 - u)})`; ctx.lineWidth = 2; ctx.stroke(); });
            ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = 'rgba(94,224,168,.12)'; ctx.fill();
            ctx.beginPath(); ctx.arc(x, y, 4.5, 0, 7); ctx.fillStyle = '#5EE0A8'; ctx.fill();
          } else if (st.mode === 'routes') {
            ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = 'rgba(124,200,255,.10)'; ctx.fill(); ctx.strokeStyle = 'rgba(124,200,255,.7)'; ctx.lineWidth = 1.25; ctx.setLineDash([5, 4]); ctx.stroke(); ctx.setLineDash([]);
          }
        });
        if (st.mode === 'routes' && !st.swarm) ROUTES.forEach((r) => { path(ctx, r.pts); ctx.strokeStyle = 'rgba(253,198,50,.34)'; ctx.lineWidth = 2; ctx.stroke(); });
        const v = st.selected;
        if (v && !st.swarm && !v.away) {
          const pts = []; for (let q = 0; q <= 14; q++) pts.push(at(v.route, v.s - v.dir * q * 110));
          for (let q = 1; q < pts.length; q++) { path(ctx, [pts[q - 1], pts[q]]); ctx.strokeStyle = `rgba(255,90,150,${0.9 * (1 - q / 15)})`; ctx.lineWidth = 4; ctx.stroke(); }
        }
        if (st.swarm) {
          const x = sx(EXPO), y = sy(EXPO), r = 1150 * k;
          ctx.beginPath(); ctx.arc(x, y, r * (1 + 0.12 * pulse), 0, 7); ctx.strokeStyle = `rgba(253,198,50,${1 - pulse * 0.7})`; ctx.lineWidth = 2.5; ctx.stroke();
          ctx.fillStyle = 'rgba(253,198,50,.10)'; ctx.fill();
        }
        vehicles.forEach((q) => q !== st.selected && carIcon(q, false, hover === q));
        if (st.selected) carIcon(st.selected, true, false);
        ZONES.forEach((z) => { if ((!st.zones || st.zones.includes(z.id)) && !(st.swarm && z.at === EXPO)) { const r = z.r * k + 14; if (w > 520 || ['Khartoum Airport', 'Kafouri & Bahri', 'Omdurman Commercial', 'Afra / Arkaweet'].includes(z.id)) tag(tr(z.id), sx(z.at) + z.dx * (r + 30), sy(z.at) + z.dy * r); } });
        if (st.swarm) tag(t('Event swarm: Exhibition Grounds', 'موكب فعاليات: أرض المعارض'), sx(EXPO), sy(EXPO) - 1150 * k - 22, '#0E2244', '#FDC632');
      }

      if (st.layers.pois) POIS.forEach((p) => { ctx.beginPath(); ctx.arc(sx(p), sy(p), hover === p ? 6.5 : 4, 0, 7); ctx.fillStyle = p.kind.c; ctx.fill(); ctx.strokeStyle = '#0A1730'; ctx.lineWidth = 1.5; ctx.stroke(); });
      if (opts.sites) SITES.forEach((s) => {
        const on = s === st.site, x = sx(s.at), y = sy(s.at), r = on ? 15 : 11;
        ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-r * 1.3, -r * 1.1, -r, -r * 2.5, 0, -r * 2.5); ctx.bezierCurveTo(r, -r * 2.5, r * 1.3, -r * 1.1, 0, 0);
        ctx.fillStyle = on ? '#FDC632' : '#EAF1FF'; ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 8; ctx.fill(); ctx.shadowBlur = 0;
        ctx.fillStyle = '#0E2244'; font(ctx, 800, on ? 13 : 10); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s.score, 0, -r * 1.5); ctx.restore();
        tag(t(s.en, s.ar), x, y + 18);
      });
    }

    function loop(now) {
      raf = 0;
      if (!visible || document.hidden) return;
      if (now - last > 30) {
        const dt = Math.min(0.1, (now - last) / 1000); last = now;
        if (!st.paused) step(dt);
        draw(now);
        if (hover && vehicles.includes(hover)) placeTip(sx(hover), sy(hover));
      }
      if (!st.paused && vehicles.length) raf = requestAnimationFrame(loop);
    }
    const wake = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop); };
    const refresh = (full) => { if (full) dirty = true; if (st.paused || !vehicles.length) draw(performance.now()); else wake(); };

    /* ---- Pointer: hover, pick, pan ---- */
    function hit(x, y) {
      let best = null, bd = 18;
      const test = (o, px, py) => { const d = Math.hypot(px - x, py - y); if (d < bd) { bd = d; best = o; } };
      vehicles.forEach((v) => test(v, sx(v), sy(v)));
      if (opts.sites) SITES.forEach((s) => test(s, sx(s.at), sy(s.at) - 22));
      if (!best && st.layers.pois) { bd = 9; POIS.forEach((p) => test(p, sx(p), sy(p))); }
      return best;
    }
    function placeTip(x, y) {
      const tw = tip.offsetWidth, th = tip.offsetHeight;
      tip.style.transform = `translate(${Math.max(8, Math.min(w - tw - 8, x - tw / 2))}px,${y - th - 20 < 6 ? y + 22 : y - th - 20}px)`;
    }
    function showTip(o, x, y) {
      hover = o; tip.hidden = !o; canvas.style.cursor = o && !o.kind ? 'pointer' : 'grab';
      if (o) {
        tip.innerHTML = o.kind ? `<strong>${esc(t(o.kind.en, o.kind.ar))}</strong><span>${esc(tr(o.zone))}</span>`
          : o.score ? `<strong>${esc(t(o.en, o.ar))}</strong><span>${t('Site score', 'تقييم الموقع')} ${o.score}</span>`
            : `<strong>${esc(tr(o.driver))}</strong><span><bdi dir="ltr">${esc(o.plate)}</bdi> · ${num(o.imp)} ${t('views today', 'مشاهدة اليوم')}</span>`;
        placeTip(x, y);
      }
      refresh();
    }
    let drag = null;
    const pos = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    canvas.addEventListener('pointerdown', (e) => { const [x, y] = pos(e); drag = { x, y, cx: view.cx, cy: view.cy, moved: false }; if (e.pointerType === 'mouse') canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', (e) => {
      const [x, y] = pos(e);
      if (drag) {
        if (!drag.moved && Math.hypot(x - drag.x, y - drag.y) > 5) { drag.moved = true; showTip(null); canvas.style.cursor = 'grabbing'; }
        if (drag.moved) { view.cx = drag.cx - (x - drag.x) / k; view.cy = drag.cy - (y - drag.y) / k; clampView(); refresh(true); }
        return;
      }
      const o = hit(x, y);
      if (o !== hover) showTip(o, o ? (o.at ? sx(o.at) : sx(o)) : 0, o ? (o.at ? sy(o.at) - 26 : sy(o)) : 0);
    });
    const end = (e) => {
      if (drag && !drag.moved && e.type === 'pointerup') { const o = hit(...pos(e)); if (o && !o.kind) select(o, true); if (e.pointerType !== 'mouse') showTip(o, ...(o ? (o.at ? [sx(o.at), sy(o.at) - 26] : [sx(o), sy(o)]) : [0, 0])); }
      drag = null; canvas.style.cursor = 'grab';
    };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    canvas.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && hover) showTip(null); });
    canvas.addEventListener('keydown', (e) => {
      const m = 900 / view.zoom, mv = { ArrowLeft: [-m, 0], ArrowRight: [m, 0], ArrowUp: [0, -m], ArrowDown: [0, m] }[e.key];
      if (mv) { e.preventDefault(); view.cx += mv[0]; view.cy += mv[1]; clampView(); refresh(true); }
      if (e.key === '+' || e.key === '=') zoom(1.35);
      if (e.key === '-') zoom(1 / 1.35);
    });
    function clampView() { view.cx = Math.max(-7500, Math.min(7500, view.cx)); view.cy = Math.max(-7500, Math.min(7500, view.cy)); }
    function zoom(f) { view.zoom = Math.max(0.85, Math.min(5, view.zoom * f)); showTip(null); refresh(true); }

    function select(o, fromMap) {
      if (o.score) st.site = o; else st.selected = o;
      refresh(!!o.score);
      opts.onSelect?.(o, fromMap);
    }
    function localise() {
      canvas.setAttribute('aria-label', opts.sites
        ? t('Map of Khartoum with candidate sites. Arrow keys pan, plus and minus zoom.', 'خريطة الخرطوم مع المواقع المرشحة. الأسهم للتحريك، وعلامتا الزائد والناقص للتكبير والتصغير.')
        : t('Map of Khartoum with the demo fleet. Arrow keys pan, plus and minus zoom.', 'خريطة الخرطوم مع الأسطول التجريبي. الأسهم للتحريك، وعلامتا الزائد والناقص للتكبير والتصغير.'));
      canvas.setAttribute('role', 'application');
      ctl.innerHTML = `<button type="button" data-z="1.35" aria-label="${t('Zoom in', 'تكبير')}">${IntishaarUI.icon('plus')}</button><button type="button" data-z="0.74" aria-label="${t('Zoom out', 'تصغير')}">${IntishaarUI.icon('minus')}</button>`;
      refresh(true);
    }
    ctl.addEventListener('click', (e) => { const b = e.target.closest('[data-z]'); if (b) zoom(+b.dataset.z); });
    window.addEventListener('intishaar:langchange', localise);
    document.addEventListener('visibilitychange', wake);
    new ResizeObserver(resize).observe(host);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); }).observe(host);
    if (vehicles.length && !st.selected) st.selected = vehicles[0];
    document.fonts?.ready.then(() => refresh(true));
    localise();

    return {
      state: st,
      set(patch) { Object.assign(st, patch); refresh(true); },
      select,
      nearestZone: (v) => ZONES.reduce((a, z) => (Math.hypot(v.x - z.at.x, v.y - z.at.y) < Math.hypot(v.x - a.at.x, v.y - a.at.y) ? z : a)).id,
    };
  }

  return { create, SITES, POIS, POI_KINDS, toLonLat, TRAFFIC_RAMP, SPEND_RAMP };
})();
