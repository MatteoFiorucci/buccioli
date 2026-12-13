/* ==========================================================================
   BUCCIOLI — Tavole d'atelier
   Generatore SVG delle tavole illustrate per ogni modello e variante colore.
   Le tavole sono usate quando non è ancora disponibile la fotografia reale
   (vedi `foto` in main.js). Formato 4:5, 600 × 750.
   ========================================================================== */

const Plates = (() => {
  const W = 600, H = 750;

  const COLORS = {
    bianco:  { name: 'Bianco',         base: '#F2EEE6', shade: '#D3CABB', light: '#FFFFFF', hair: '#FFFFFF', bg: ['#E9E3D8', '#DCD3C4'] },
    panna:   { name: 'Panna',          base: '#EDE1C7', shade: '#CDBB98', light: '#FAF3E3', hair: '#FFF8EA', bg: ['#E6DFD3', '#D8CEBE'] },
    beige:   { name: 'Beige',          base: '#D6C3A3', shade: '#AE9879', light: '#E8DAC2', hair: '#F2E8D6', bg: ['#EEE9E0', '#E0D8CB'] },
    marrone: { name: 'Marrone chiaro', base: '#A6846A', shade: '#775B46', light: '#C3A48A', hair: '#DCC4AE', bg: ['#EFEAE2', '#E1D9CC'] },
    nero:    { name: 'Nero',           base: '#2A2826', shade: '#121110', light: '#45413D', hair: '#77706A', bg: ['#EEE9E1', '#DED6C9'] },
  };

  /* Geometrie dei capi (metà destra, specchiata) */
  const SHAPES = {
    girocollo: { neck: 'crew', nh: 46, nd: 24, ny: 150, sx: 118, sy: 172, co: 236, ci: 190, cy: 548, ax: 116, ay: 300, hx: 116, hy: 648, rib: 34, cuff: 34, gauge: 7 },
    vfine:     { neck: 'v',    nh: 44, nd: 118, ny: 150, sx: 114, sy: 170, co: 230, ci: 188, cy: 546, ax: 110, ay: 298, hx: 110, hy: 640, rib: 26, cuff: 26, gauge: 5.5 },
    vprofondo: { neck: 'v',    nh: 56, nd: 196, ny: 148, sx: 104, sy: 168, co: 220, ci: 182, cy: 540, ax: 98,  ay: 288, hx: 148, hy: 656, rib: 22, cuff: 30, gauge: 7 },
    over:      { neck: 'crew', nh: 52, nd: 20, ny: 158, sx: 168, sy: 206, co: 268, ci: 218, cy: 584, ax: 172, ay: 348, hx: 172, hy: 642, rib: 46, cuff: 56, gauge: 11 },
  };

  const cache = new Map();
  let uid = 0;

  /* Generatore pseudo-casuale deterministico: le tavole restano identiche */
  function rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s + 0x6D2B79F5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const hash = (str) => [...str].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261);
  const R = (x) => 300 + x, L = (x) => 300 - x;
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ---------- Elementi comuni ---------- */

  function defsCommon(id, c, s) {
    const g = s.gauge;
    return `
      <linearGradient id="${id}bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${c.bg[0]}"/><stop offset="1" stop-color="${c.bg[1]}"/>
      </linearGradient>
      <filter id="${id}grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" result="n"/>
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 0.09 0"/>
      </filter>
      <filter id="${id}fuzz" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="t"/>
        <feDisplacementMap in="SourceGraphic" in2="t" scale="3.2" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <filter id="${id}halo" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="2" result="t"/>
        <feDisplacementMap in="SourceGraphic" in2="t" scale="9" xChannelSelector="R" yChannelSelector="G" result="d"/>
        <feGaussianBlur in="d" stdDeviation="2.2"/>
      </filter>
      <filter id="${id}soft"><feGaussianBlur stdDeviation="14"/></filter>
      <filter id="${id}crease"><feGaussianBlur stdDeviation="5"/></filter>
      <pattern id="${id}knit" width="${g}" height="${g * 0.86}" patternUnits="userSpaceOnUse">
        <path d="M${g * 0.12},${g * 0.08} L${g * 0.5},${g * 0.78} L${g * 0.88},${g * 0.08}" fill="none" stroke="${c.shade}" stroke-width="${Math.max(0.5, g * 0.09)}" stroke-opacity="0.55" stroke-linecap="round"/>
      </pattern>
      <pattern id="${id}rib" width="${Math.max(4, g * 0.8)}" height="10" patternUnits="userSpaceOnUse">
        <rect width="${Math.max(4, g * 0.8)}" height="10" fill="${c.base}"/>
        <rect x="${Math.max(4, g * 0.8) * 0.62}" width="${Math.max(4, g * 0.8) * 0.38}" height="10" fill="${c.shade}" fill-opacity="0.55"/>
      </pattern>
      <linearGradient id="${id}volume" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="${c.shade}" stop-opacity="0.75"/>
        <stop offset="0.22" stop-color="${c.shade}" stop-opacity="0"/>
        <stop offset="0.48" stop-color="${c.light}" stop-opacity="0.45"/>
        <stop offset="0.75" stop-color="${c.shade}" stop-opacity="0"/>
        <stop offset="1" stop-color="${c.shade}" stop-opacity="0.8"/>
      </linearGradient>
      <linearGradient id="${id}top" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${c.light}" stop-opacity="0.35"/>
        <stop offset="0.45" stop-color="${c.light}" stop-opacity="0"/>
        <stop offset="1" stop-color="${c.shade}" stop-opacity="0.35"/>
      </linearGradient>`;
  }

  function outline(s) {
    const neck = s.neck === 'crew'
      ? `Q300,${s.ny + s.nd * 2} ${R(s.nh)},${s.ny}`
      : `L300,${s.ny + s.nd} L${R(s.nh)},${s.ny}`;
    return `M${L(s.nh)},${s.ny} ${neck}
      Q${R(s.nh + (s.sx - s.nh) * 0.55)},${s.ny + 6} ${R(s.sx)},${s.sy}
      Q${R(s.sx + (s.co - s.sx) * 0.5 + 8)},${lerp(s.sy, s.cy, 0.5)} ${R(s.co)},${s.cy}
      L${R(s.ci)},${s.cy + 9}
      Q${R(s.ci + (s.ax - s.ci) * 0.5 - 4)},${lerp(s.cy, s.ay, 0.5)} ${R(s.ax)},${s.ay}
      L${R(s.hx)},${s.hy} L${L(s.hx)},${s.hy} L${L(s.ax)},${s.ay}
      Q${L(s.ci + (s.ax - s.ci) * 0.5 - 4)},${lerp(s.cy, s.ay, 0.5)} ${L(s.ci)},${s.cy + 9}
      L${L(s.co)},${s.cy}
      Q${L(s.sx + (s.co - s.sx) * 0.5 + 8)},${lerp(s.sy, s.cy, 0.5)} ${L(s.sx)},${s.sy}
      Q${L(s.nh + (s.sx - s.nh) * 0.55)},${s.ny + 6} ${L(s.nh)},${s.ny} Z`;
  }

  function sideX(s, y) {
    const t = (y - s.ay) / (s.hy - s.ay);
    return lerp(s.ax, s.hx, t);
  }

  function garment(id, c, s) {
    const path = outline(s);
    const ribTop = s.hy - s.rib;
    const hemTopX = sideX(s, ribTop);
    // polsini: punti lungo le cuciture della manica
    const cuffPts = (side) => {
      const f = side === 'R' ? R : L;
      const lenO = Math.hypot(s.co - s.sx, s.cy - s.sy);
      const t = 1 - s.cuff / lenO;
      const oX = lerp(s.sx, s.co, t), oY = lerp(s.sy, s.cy, t);
      const iX = lerp(s.ax, s.ci, t), iY = lerp(s.ay, s.cy + 9, t);
      return `${f(oX)},${oY} ${f(s.co)},${s.cy} ${f(s.ci)},${s.cy + 9} ${f(iX)},${iY}`;
    };
    const neckBand = s.neck === 'crew'
      ? `M${L(s.nh)},${s.ny} Q300,${s.ny + s.nd * 2} ${R(s.nh)},${s.ny}`
      : `M${L(s.nh)},${s.ny} L300,${s.ny + s.nd} L${R(s.nh)},${s.ny}`;
    const bandW = s.neck === 'crew' ? 15 : 11;
    const backNeck = `M${L(s.nh - 4)},${s.ny + 2} Q300,${s.ny + 14} ${R(s.nh - 4)},${s.ny + 2}`;

    // cuciture del giromanica
    const seam = (f) => `M${f(s.sx)},${s.sy} Q${f(s.sx - 10)},${lerp(s.sy, s.ay, 0.55)} ${f(s.ax)},${s.ay}`;

    return `
      <g>
        <ellipse cx="300" cy="${s.hy + 18}" rx="${s.hx + 70}" ry="22" fill="#000" fill-opacity="0.16" filter="url(#${id}soft)"/>
        <path d="${path}" fill="${c.hair}" fill-opacity="0.75" stroke="${c.hair}" stroke-width="7" stroke-opacity="0.6" filter="url(#${id}halo)"/>
        <g filter="url(#${id}fuzz)">
          <path d="${backNeck}" fill="none" stroke="${c.shade}" stroke-width="9" stroke-linecap="round"/>
          ${s.neck === 'v' ? `<path d="M${L(s.nh)},${s.ny} Q300,${s.ny + 16} ${R(s.nh)},${s.ny} L300,${s.ny + s.nd} Z" fill="${c.shade}"/><path d="M${L(s.nh)},${s.ny} Q300,${s.ny + 16} ${R(s.nh)},${s.ny} L300,${s.ny + s.nd} Z" fill="#000" fill-opacity="0.12"/>` : ''}
          <path d="${path}" fill="${c.base}"/>
          <path d="${path}" fill="url(#${id}knit)"/>
          <polygon points="${L(hemTopX)},${ribTop} ${R(hemTopX)},${ribTop} ${R(s.hx)},${s.hy} ${L(s.hx)},${s.hy}" fill="url(#${id}rib)"/>
          <polygon points="${cuffPts('R')}" fill="url(#${id}rib)"/>
          <polygon points="${cuffPts('L')}" fill="url(#${id}rib)"/>
          <path d="${neckBand}" fill="none" stroke="${c.base}" stroke-width="${bandW}" stroke-linejoin="miter"/>
          <path d="${neckBand}" fill="none" stroke="${c.shade}" stroke-width="${bandW}" stroke-dasharray="1.4 2.6" stroke-opacity="0.6"/>
          <path d="${path}" fill="url(#${id}volume)"/>
          <path d="${path}" fill="url(#${id}top)"/>
          <line x1="${L(hemTopX)}" y1="${ribTop}" x2="${R(hemTopX)}" y2="${ribTop}" stroke="${c.shade}" stroke-width="1.2" stroke-opacity="0.7"/>
          <path d="${seam(R)}" fill="none" stroke="${c.shade}" stroke-width="1.3" stroke-opacity="0.7"/>
          <path d="${seam(L)}" fill="none" stroke="${c.shade}" stroke-width="1.3" stroke-opacity="0.7"/>
          ${s.neck === 'v' ? `<line x1="300" y1="${s.ny + s.nd - 10}" x2="300" y2="${s.ny + s.nd + 6}" stroke="${c.shade}" stroke-width="1.4" stroke-opacity="0.8"/>` : ''}
        </g>
        <g filter="url(#${id}crease)" stroke="${c.shade}" fill="none" stroke-opacity="0.45" stroke-width="6">
          <path d="M${L(s.ax * 0.55)},${s.ay + 40} Q${L(s.ax * 0.25)},${lerp(s.ay, s.hy, 0.55)} ${L(s.ax * 0.42)},${s.hy - s.rib - 20}"/>
          <path d="M${R(s.ax * 0.5)},${s.ay + 70} Q${R(s.ax * 0.7)},${lerp(s.ay, s.hy, 0.6)} ${R(s.ax * 0.48)},${s.hy - s.rib - 30}"/>
        </g>
        <path d="${path}" fill="none" stroke="${c.shade}" stroke-width="1.2" stroke-opacity="0.55" filter="url(#${id}fuzz)"/>
        <path d="${path}" fill="none" stroke="${c.light}" stroke-width="1" stroke-opacity="0.35"/>
      </g>`;
  }

  function wrap(viewBox, defs, body, id) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice">
      <defs>${defs}</defs>${body}
      <rect x="-200" y="-200" width="1000" height="1200" filter="url(#${id}grain)" opacity="0.9"/>
    </svg>`;
  }

  /* ---------- Le cinque viste ---------- */

  function front(model, color) {
    const id = `p${uid++}`, c = COLORS[color], s = SHAPES[model];
    const body = `<rect x="-200" y="-200" width="1000" height="1200" fill="url(#${id}bg)"/>
      <rect x="0" y="${H - 70}" width="${W}" height="70" fill="#000" fill-opacity="0.025"/>
      ${garment(id, c, s)}`;
    return wrap(`0 0 ${W} ${H}`, defsCommon(id, c, s), body, id);
  }

  function detail(model, color) {
    const id = `p${uid++}`, c = COLORS[color], s = SHAPES[model];
    const cy = s.neck === 'v' ? s.ny + Math.min(s.nd, 140) * 0.55 : s.ny + 60;
    const w = 250, h = 312.5;
    const x = R(s.sx * 0.35) - w / 2 + 20, y = cy - h * 0.38;
    const body = `<rect x="-200" y="-200" width="1000" height="1200" fill="url(#${id}bg)"/>${garment(id, c, s)}`;
    return wrap(`${x} ${y} ${w} ${h}`, defsCommon(id, c, { ...s, gauge: s.gauge }), body, id);
  }

  function threeQuarter(model, color) {
    const id = `p${uid++}`, c = COLORS[color], s = SHAPES[model];
    const body = `<rect x="-200" y="-200" width="1000" height="1200" fill="url(#${id}bg)"/>
      <rect x="-200" y="610" width="1000" height="600" fill="#000" fill-opacity="0.045"/>
      <line x1="-200" y1="610" x2="800" y2="610" stroke="#000" stroke-opacity="0.06"/>
      <g transform="translate(300 30) rotate(-3) scale(0.82 0.96) skewY(4) translate(-300 0)">
        ${garment(id, c, s)}
      </g>
`;
    return wrap(`0 0 ${W} ${H}`, defsCommon(id, c, s), body, id);
  }

  function macro(model, color) {
    const id = `p${uid++}`, c = COLORS[color], s = SHAPES[model];
    const rand = rng(hash(model + color + 'macro'));
    const cw = 22 + s.gauge * 1.6, ch = cw * 0.82;
    let hairs = '', sharp = '';
    for (let i = 0; i < 230; i++) {
      const x = rand() * W, y = rand() * H, len = 30 + rand() * 90, a = rand() * Math.PI * 2;
      const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
      const mx = (x + x2) / 2 + (rand() - 0.5) * 40, my = (y + y2) / 2 + (rand() - 0.5) * 40;
      const h = `<path d="M${x.toFixed(1)},${y.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}" stroke-width="${(0.35 + rand() * 0.7).toFixed(2)}" stroke-opacity="${(0.25 + rand() * 0.5).toFixed(2)}"/>`;
      if (i % 3 === 0) sharp += h; else hairs += h;
    }
    const defs = `
      <radialGradient id="${id}loop" cx="0.5" cy="0.35" r="0.7">
        <stop offset="0" stop-color="${c.light}"/><stop offset="0.6" stop-color="${c.base}"/><stop offset="1" stop-color="${c.shade}"/>
      </radialGradient>
      <pattern id="${id}st" width="${cw}" height="${ch}" patternUnits="userSpaceOnUse">
        <rect width="${cw}" height="${ch}" fill="${c.shade}"/>
        <ellipse cx="${cw * 0.3}" cy="${ch * 0.5}" rx="${cw * 0.2}" ry="${ch * 0.62}" transform="rotate(-24 ${cw * 0.3} ${ch * 0.5})" fill="url(#${id}loop)"/>
        <ellipse cx="${cw * 0.7}" cy="${ch * 0.5}" rx="${cw * 0.2}" ry="${ch * 0.62}" transform="rotate(24 ${cw * 0.7} ${ch * 0.5})" fill="url(#${id}loop)"/>
      </pattern>
      <filter id="${id}org" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="11" result="t"/>
        <feDisplacementMap in="SourceGraphic" in2="t" scale="16" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <filter id="${id}blur"><feGaussianBlur stdDeviation="1.1"/></filter>
      <filter id="${id}haze"><feGaussianBlur stdDeviation="6"/></filter>
      <filter id="${id}grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" result="n"/>
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.3  0 0 0 0 0.25  0 0 0 0.09 0"/>
      </filter>
      <radialGradient id="${id}vig" cx="0.5" cy="0.45" r="0.75">
        <stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.32"/>
      </radialGradient>`;
    const body = `
      <g transform="rotate(-8 300 375)">
        <rect x="-150" y="-150" width="900" height="1050" fill="url(#${id}st)" filter="url(#${id}org)"/>
      </g>
      <rect width="${W}" height="${H}" fill="${c.hair}" fill-opacity="0.12" filter="url(#${id}haze)"/>
      <g fill="none" stroke="${c.hair}" filter="url(#${id}blur)">${hairs}</g>
      <g fill="none" stroke="${c.hair}">${sharp}</g>
      <rect width="${W}" height="${H}" fill="url(#${id}vig)"/>`;
    return wrap(`0 0 ${W} ${H}`, defs, body, id);
  }

  function ribEdge(model, color) {
    const id = `p${uid++}`, c = COLORS[color], s = SHAPES[model];
    const g = 20 + s.gauge * 1.4;          // dimensione maglia ravvicinata
    const ribW = g * 1.3;
    const seamY = 395;
    let links = '';
    for (let x = -10; x < W + 20; x += g * 0.5) {
      links += `<path d="M${x},${seamY - 5} q${g * 0.125},10 ${g * 0.25},0 t${g * 0.25},0" />`;
    }
    const defs = defsCommon(id, c, s) + `
      <radialGradient id="${id}loop" cx="0.5" cy="0.35" r="0.7">
        <stop offset="0" stop-color="${c.light}"/><stop offset="0.65" stop-color="${c.base}"/><stop offset="1" stop-color="${c.shade}"/>
      </radialGradient>
      <pattern id="${id}stk" width="${g}" height="${g * 0.82}" patternUnits="userSpaceOnUse">
        <rect width="${g}" height="${g * 0.82}" fill="${c.shade}"/>
        <ellipse cx="${g * 0.3}" cy="${g * 0.41}" rx="${g * 0.19}" ry="${g * 0.5}" transform="rotate(-22 ${g * 0.3} ${g * 0.41})" fill="url(#${id}loop)"/>
        <ellipse cx="${g * 0.7}" cy="${g * 0.41}" rx="${g * 0.19}" ry="${g * 0.5}" transform="rotate(22 ${g * 0.7} ${g * 0.41})" fill="url(#${id}loop)"/>
      </pattern>
      <linearGradient id="${id}ribshade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#000" stop-opacity="0.45"/><stop offset="0.3" stop-color="#000" stop-opacity="0.05"/>
        <stop offset="0.7" stop-color="#000" stop-opacity="0.05"/><stop offset="1" stop-color="#000" stop-opacity="0.45"/>
      </linearGradient>
      <pattern id="${id}ribp" width="${ribW}" height="${g * 0.82}" patternUnits="userSpaceOnUse">
        <rect width="${ribW}" height="${g * 0.82}" fill="${c.shade}"/>
        <rect x="${ribW * 0.62}" width="${ribW * 0.38}" height="${g * 0.82}" fill="#000" fill-opacity="0.22"/>
        <ellipse cx="${g * 0.3}" cy="${g * 0.41}" rx="${g * 0.19}" ry="${g * 0.5}" transform="rotate(-22 ${g * 0.3} ${g * 0.41})" fill="url(#${id}loop)"/>
        <ellipse cx="${g * 0.7}" cy="${g * 0.41}" rx="${g * 0.19}" ry="${g * 0.5}" transform="rotate(22 ${g * 0.7} ${g * 0.41})" fill="url(#${id}loop)"/>
      </pattern>
      <filter id="${id}org" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="5" result="t"/>
        <feDisplacementMap in="SourceGraphic" in2="t" scale="10" xChannelSelector="R" yChannelSelector="G"/>
      </filter>
      <filter id="${id}hz"><feGaussianBlur stdDeviation="3"/></filter>`;
    const body = `
      <g filter="url(#${id}org)">
        <rect x="-40" y="-40" width="${W + 80}" height="${seamY + 40}" fill="url(#${id}stk)"/>
        <rect x="-40" y="${seamY}" width="${W + 80}" height="${H - seamY + 40}" fill="url(#${id}ribp)"/>
      </g>
      <rect x="0" y="${seamY - 2}" width="${W}" height="12" fill="#000" fill-opacity="0.12" filter="url(#${id}hz)"/>
      <g fill="none" stroke="${c.light}" stroke-width="1.6" stroke-opacity="0.85">${links}</g>
      <rect width="${W}" height="${H}" fill="${c.hair}" fill-opacity="0.1" filter="url(#${id}hz)"/>`;
    return wrap(`0 0 ${W} ${H}`, defs, body, id);
  }

  const VIEWS = {
    front:  { fn: front,        label: 'Vista frontale' },
    detail: { fn: detail,       label: 'Scollo e spalla' },
    macro:  { fn: macro,        label: 'La fibra, in macro' },
    three:  { fn: threeQuarter, label: 'Tre quarti, in movimento' },
    rib:    { fn: ribEdge,      label: 'Bordo in costina e rimaglio' },
  };

  function url(model, color, view) {
    const key = `${model}|${color}|${view}`;
    if (!cache.has(key)) {
      const svg = VIEWS[view].fn(model, color).replace(/\s{2,}/g, ' ');
      cache.set(key, 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));
    }
    return cache.get(key);
  }

  return { url, COLORS, VIEWS };
})();
