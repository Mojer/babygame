// 花園鬼抓人 promo: drawFrame(t) paints the film at time t (seconds). Manga-panel camera grammar in full colour.
export const W = 1920, H = 1080;
const PAPER = '#fff8e8', INK = '#1d1712', ACC = '#f03c1e';
const ROUND = "'GenSen', sans-serif", BLACK = "'NotoTC', sans-serif", LATIN = "'SFBlack', sans-serif";

export const CH = [
  { id: 'cherry', name: '雙櫻桃', en: 'CHERRY TWINS', line: '兩顆一起衝！', color: '#ff4b5c', bg: '#ffe1dc' },
  { id: 'mushroom', name: '紫蘑菇', en: 'PURPLE SHROOM', line: '個子小，閃最快！', color: '#9d55ff', bg: '#efe2ff' },
  { id: 'nut', name: '堅果', en: 'ROLLING NUT', line: '滾起來誰都擋不住！', color: '#e08b2f', bg: '#ffeccf' },
  { id: 'sunflower', name: '向日葵', en: 'SUNNY FLOWER', line: '笑著逃，最氣人！', color: '#ffbf1a', bg: '#fff3c4' },
  { id: 'pea', name: '豌豆射手', en: 'PEA SPRINTER', line: '眼尖腿又快！', color: '#5fcf2a', bg: '#e7f9d4' },
  { id: 'zombie', name: '小殭屍', en: 'LITTLE ZOMBIE', line: '當鬼？我最愛！', color: '#86b85e', bg: '#e4f0d6' },
];
const IDX = Object.fromEntries(CH.map((c, i) => [c.id, i]));

// ---------- math ----------
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, p) => a + (b - a) * p;
const outBack = (p, s = 2.2) => 1 + (s + 1) * (p - 1) ** 3 + s * (p - 1) ** 2;
const outExpo = p => p >= 1 ? 1 : 1 - 2 ** (-10 * p);
const outCubic = p => 1 - (1 - p) ** 3;
const inOut = p => p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
function rng(seed) {
  let a = (seed * 2654435761) >>> 0 || 1;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const hash = (...n) => rng(n.reduce((h, v) => (h * 31 + Math.round(v * 1000)) | 0, 7))();

// ---------- assets ----------
export async function loadAssets() {
  const img = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error(src)); i.src = src; });
  const A = { sprite: {}, pose: {} };
  await Promise.all(CH.flatMap(c => ['', '-side', '-back'].map(async v => { A.sprite[c.id + v] = await img(`../assets/${c.id}${v}.png`); })));
  await Promise.all([...CH.map(c => c.id), 'zombie_reach', 'sunflower_shock'].map(async n => { A.pose[n] = halo(await img(`cut/${n}.png`)); }));
  for (const c of CH) A.sprite[c.id + '-halo'] = halo(A.sprite[c.id], 9, 3);
  A.garden = await img('../assets/garden.jpg');
  A.gardenX = await img('../assets/garden-extended.jpg');
  A.cover = await img('../assets/cover.jpg');
  A.grain = grain();
  return A;
}
function halo(im, ring = 16, rim = 5) {
  const p = ring + rim + 4, c = document.createElement('canvas');
  c.width = im.width + 2 * p; c.height = im.height + 2 * p;
  const g = c.getContext('2d');
  const sil = col => { const s = document.createElement('canvas'); s.width = im.width; s.height = im.height; const x = s.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, s.width, s.height); return s; };
  const ink = sil(INK), paper = sil('#fff');
  for (const r of [ring + rim, ring + rim - 2]) for (let a = 0; a < 36; a++) g.drawImage(ink, p + Math.cos(a / 36 * 6.283) * r, p + Math.sin(a / 36 * 6.283) * r);
  for (const r of [ring, ring * .66, ring * .33]) for (let a = 0; a < 36; a++) g.drawImage(paper, p + Math.cos(a / 36 * 6.283) * r, p + Math.sin(a / 36 * 6.283) * r);
  g.drawImage(im, p, p);
  c.pad = p; c.iw = im.width; c.ih = im.height;
  return c;
}
function grain() {
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d'), d = g.createImageData(512, 512), r = rng(3);
  for (let i = 0; i < d.data.length; i += 4) { const v = 200 + r() * 55; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
  g.putImageData(d, 0, 0); return c;
}

// ---------- drawing kit ----------
function path(g, pts) { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); }
function bbox(pts) { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) }; }
// Panel: ink-in wipe (0.1 s) in `dir`, content slams from `slam` px, 7 px ink border.
function panel(g, pts, lt, draw, o = {}) {
  if (lt < 0) return;
  const bb = bbox(pts), wipe = clamp(lt / (o.wipe ?? .1)), dir = o.dir ?? 'rl';
  g.save();
  path(g, pts); g.clip();
  g.beginPath();
  if (dir === 'rl') g.rect(bb.x + bb.w * (1 - wipe) - 4, bb.y - 4, bb.w * wipe + 8, bb.h + 8);
  else if (dir === 'lr') g.rect(bb.x - 4, bb.y - 4, bb.w * wipe + 8, bb.h + 8);
  else if (dir === 'tb') g.rect(bb.x - 4, bb.y - 4, bb.w + 8, bb.h * wipe + 8);
  else g.rect(bb.x - 4, bb.y + bb.h * (1 - wipe) - 4, bb.w + 8, bb.h * wipe + 8);
  g.clip();
  const s = clamp(lt / .22), off = (o.slam ?? 80) * (1 - outBack(s, 1.6));
  const v = { rl: [-1, 0], lr: [1, 0], tb: [0, 1], bt: [0, -1] }[dir];
  g.translate(-v[0] * off, -v[1] * off);
  draw(bb);
  g.restore();
  if (wipe > 0 && o.border !== false) {
    g.save(); path(g, pts); g.lineJoin = 'miter'; g.lineWidth = o.lw ?? 7; g.strokeStyle = INK;
    if (o.dashed) g.setLineDash([26, 18]);
    if (wipe < 1) { g.beginPath(); g.rect(dir === 'rl' ? bb.x + bb.w * (1 - wipe) - 10 : bb.x - 10, bb.y - 10, dir === 'rl' || dir === 'lr' ? bb.w * wipe + 20 : bb.w + 20, dir === 'tb' || dir === 'bt' ? bb.h * wipe + 20 : bb.h + 20); g.clip(); path(g, pts); }
    g.stroke(); g.restore();
  }
}
function cover(g, im, bb, zoom = 1, fx = .5, fy = .5) {
  const s = Math.max(bb.w / im.width, bb.h / im.height) * zoom, w = im.width * s, h = im.height * s;
  g.drawImage(im, bb.x + (bb.w - w) * fx, bb.y + (bb.h - h) * fy, w, h);
}
// figure with halo; (x,y) = bottom centre, h = drawn image height
function fig(g, c, x, y, h, rot = 0, flip = false, alpha = 1) {
  const s = h / c.ih;
  g.save(); g.globalAlpha *= alpha; g.translate(x, y); g.rotate(rot); if (flip) g.scale(-1, 1);
  g.drawImage(c, -c.width * s / 2, -(c.ih + c.pad) * s, c.width * s, c.height * s);
  g.restore();
}
function focus(g, cx, cy, rIn, seed, o = {}) {
  const r = rng(seed), n = o.n ?? 110, len = 2600;
  g.save(); g.fillStyle = o.color ?? INK; g.globalAlpha *= o.alpha ?? 1;
  for (let i = 0; i < n; i++) {
    const a = (i + r() * .7) / n * Math.PI * 2, w = (.003 + r() * .011) * (o.w ?? 1), ri = rIn * (.75 + r() * .6);
    g.beginPath(); g.moveTo(cx + Math.cos(a - w) * len, cy + Math.sin(a - w) * len);
    g.lineTo(cx + Math.cos(a) * ri, cy + Math.sin(a) * ri); g.lineTo(cx + Math.cos(a + w) * len, cy + Math.sin(a + w) * len); g.fill();
  }
  g.restore();
}
function speed(g, bb, ang, seed, o = {}) {
  const r = rng(seed), n = o.n ?? 46, ca = Math.cos(ang), sa = Math.sin(ang);
  g.save(); g.fillStyle = o.color ?? INK; g.globalAlpha *= o.alpha ?? 1;
  const cx = bb.x + bb.w / 2, cy = bb.y + bb.h / 2, R = Math.hypot(bb.w, bb.h) / 2;
  for (let i = 0; i < n; i++) {
    const off = (r() * 2 - 1) * R, along = (r() * 2 - 1) * R * .7, L = 200 + r() * 700, th = 2 + r() * 7;
    const px = cx - sa * off + ca * along, py = cy + ca * off + sa * along;
    g.beginPath(); g.moveTo(px, py); g.lineTo(px - ca * L - sa * th, py - sa * L + ca * th); g.lineTo(px - ca * L + sa * th, py - sa * L - ca * th); g.fill();
  }
  g.restore();
}
function rays(g, cx, cy, n, rot, col, alpha = 1) {
  g.save(); g.fillStyle = col; g.globalAlpha *= alpha;
  for (let i = 0; i < n; i++) { const a = rot + i / n * Math.PI * 2; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, 2600, a, a + Math.PI / n); g.fill(); }
  g.restore();
}
// halftone dots, radius from coverage fn(u,v) 0..1 over bbox
function tone(g, bb, col, cell, fn, alpha = 1) {
  g.save(); g.fillStyle = col; g.globalAlpha *= alpha; g.beginPath();
  for (let y = bb.y, row = 0; y < bb.y + bb.h + cell; y += cell * .866, row++) for (let x = bb.x + (row % 2) * cell / 2; x < bb.x + bb.w + cell; x += cell) {
    const c = clamp(fn((x - bb.x) / bb.w, (y - bb.y) / bb.h)); if (c < .03) continue;
    const r = Math.sqrt(c * .62) * cell * .56; g.moveTo(x + r, y); g.arc(x, y, r, 0, 6.283);
  }
  g.fill(); g.restore();
}
function star(g, x, y, r, a = 1) {
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.beginPath();
  for (let i = 0; i < 8; i++) { const rr = i % 2 ? r * .18 : r; const an = i / 8 * Math.PI * 2; g.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); }
  g.closePath(); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.restore();
}
// slam lettering: each glyph lands from 1.75x with overshoot, three layers, boils ±1.5 px at 12 fps
function slam(g, t, str, x, y, o) {
  const size = o.size, chars = [...str], st = o.stagger ?? .05, seed = o.seed ?? 1;
  g.save(); g.font = `${o.weight ?? 900} ${size}px ${o.font ?? ROUND}`; g.textBaseline = 'middle'; g.textAlign = 'center'; g.lineJoin = 'round';
  const ws = chars.map(ch => g.measureText(ch).width * (o.track ?? 1));
  const vert = o.vertical, total = vert ? chars.length * size * 1.02 : ws.reduce((a, b) => a + b, 0);
  let pos = (o.align === 'left' ? 0 : o.align === 'right' ? -total : -total / 2);
  const boil = Math.floor(t * 12);
  chars.forEach((ch, i) => {
    const adv = vert ? size * 1.02 : ws[i], lt = t - o.t0 - i * st;
    const cx = vert ? x : x + pos + adv / 2, cy = vert ? y + pos + adv / 2 : y;
    pos += adv;
    if (lt < 0 || ch === ' ') return;
    const ex = o.t1 != null ? clamp((t - o.t1 - i * .015) / .12) : 0; if (ex >= 1) return;
    const p = clamp(lt / .2), s = lerp(o.from ?? 1.75, 1, outBack(p, 2.4)) * (o.scale ?? 1) * (1 + ex * .6);
    const rot = ((hash(seed, i) * 2 - 1) * (o.rot ?? 8)) * Math.PI / 180;
    const bx = (hash(seed, i, boil) - .5) * 3, by = (hash(seed, i, boil, 2) - .5) * 3;
    g.save(); g.globalAlpha *= clamp(lt / .04) * (1 - ex); g.translate(cx + bx, cy + by); g.rotate(rot); g.scale(s, s);
    if (o.shadow !== false) { g.lineWidth = size * .34; g.strokeStyle = /^#(fff|ffe|ffef)/i.test(o.fill ?? '') ? (o.rim ?? ACC) : (o.ink ?? INK); g.strokeText(ch, 0, 0); }
    const light = /^#(fff|ffe|ffef)/i.test(o.fill ?? '');
    g.lineWidth = size * (o.paperW ?? (light ? .13 : .2)); g.strokeStyle = o.paper ?? (light ? INK : '#fff'); g.strokeText(ch, 0, 0);
    g.fillStyle = o.fill ?? INK; g.fillText(ch, 0, 0);
    g.restore();
  });
  g.restore();
}
// paper narration/caption box with offset ink shadow
function box(g, t, t0, str, x, y, o = {}) {
  const lt = t - t0; if (lt < 0) return;
  const size = o.size ?? 60, pad = size * .45;
  g.save(); g.font = `900 ${size}px ${o.font ?? BLACK}`;
  const vert = o.vertical, tw = vert ? size : g.measureText(str).width, th = vert ? [...str].length * size * 1.08 : size;
  const w = tw + pad * 2, h = th + pad * 1.6, p = clamp(lt / .18), s = lerp(.6, 1, outBack(p, 2.6));
  g.translate(x, y); g.rotate((o.rot ?? -2) * Math.PI / 180); g.scale(s, s); g.globalAlpha *= clamp(lt / .05);
  const bx = o.align === 'left' ? 0 : -w / 2, by = -h / 2;
  g.fillStyle = INK; g.fillRect(bx + 12, by + 12, w, h);
  g.fillStyle = o.bg ?? '#fff'; g.fillRect(bx, by, w, h); g.lineWidth = 5; g.strokeStyle = INK; g.strokeRect(bx, by, w, h);
  g.fillStyle = o.fill ?? INK; g.textBaseline = 'middle';
  const reveal = Math.floor(clamp((lt - .05) / (o.type ?? .25)) * [...str].length + .999);
  if (vert) { g.textAlign = 'center'; [...str].slice(0, reveal).forEach((ch, i) => g.fillText(ch, bx + w / 2, by + pad * .8 + size * 1.08 * (i + .5))); }
  else { g.textAlign = 'left'; g.fillText([...str].slice(0, reveal).join(''), bx + pad, 0 + size * .04); }
  g.restore();
}
function kicker(g, t, t0, str, x, y, size, col = INK, txt = '#fff') {
  const lt = t - t0; if (lt < 0) return;
  g.save(); g.font = `italic 900 ${size}px ${LATIN}`; const w = g.measureText(str).width + size * 1.1, p = outExpo(clamp(lt / .25));
  g.translate(x, y); g.transform(1, 0, -.25, 1, 0, 0);
  g.beginPath(); g.rect(0, -size * .7, w * p, size * 1.4); g.clip();
  g.fillStyle = col; g.fillRect(0, -size * .7, w, size * 1.4);
  g.fillStyle = txt; g.textBaseline = 'middle'; g.fillText(str, size * .55, size * .05);
  g.restore();
}
function stamp(g, t, t0, x, y, r) {
  const lt = t - t0; if (lt < 0) return;
  const p = clamp(lt / .2), s = lerp(2.4, 1, outBack(p, 1.8));
  g.save(); g.translate(x, y); g.rotate(-.18 + (1 - p) * .5); g.scale(s, s); g.globalAlpha *= clamp(lt / .05);
  g.beginPath(); g.arc(0, 0, r + 14, 0, 6.283); g.fillStyle = INK; g.fill();
  g.beginPath(); g.arc(0, 0, r + 6, 0, 6.283); g.fillStyle = '#fff'; g.fill();
  g.beginPath(); g.arc(0, 0, r - 4, 0, 6.283); g.fillStyle = ACC; g.fill();
  g.font = `900 ${r * 1.25}px ${BLACK}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('鬼', 0, r * .06);
  g.restore();
}
function paperBg(g, col = PAPER) { g.fillStyle = col; g.fillRect(-60, -60, W + 120, H + 120); }

// ---------- chase simulation (deterministic, world 960x600 like engine.js) ----------
const BOUNDS = { l: 82, r: 878, t: 106, b: 505 };
const BEDS = [[284, 263, 83, 64], [658, 240, 83, 61], [489, 411, 83, 61]];
const SIM_DT = 1 / 60, SPD = 1.55;
function buildSim(spb) {
  const tagT = 12 * spb, endT = 28 * spb + 2;
  const start = { cherry: [180, 200], mushroom: [470, 150], nut: [790, 170], zombie: [800, 430], sunflower: [650, 470], pea: [190, 400] };
  const A = CH.map(c => ({ id: c.id, x: start[c.id][0], y: start[c.id][1], vx: 0, vy: 0, wx: 0, wy: 0 }));
  const R = rng(11), frames = [];
  let ghost = IDX.zombie;
  for (let f = 0, t = 0; t <= endT; f++, t = f * SIM_DT) {
    if (t >= tagT && ghost === IDX.zombie) ghost = IDX.sunflower;
    const G = A[ghost];
    const target = ghost === IDX.zombie ? A[IDX.sunflower] : A[IDX.pea];
    const catchT = ghost === IDX.zombie ? tagT : endT - 2 + .15;
    for (const p of A) {
      let dx, dy, sp;
      if (p === G) {
        dx = target.x - p.x; dy = target.y - p.y; const d = Math.hypot(dx, dy) || 1;
        const tsp = Math.hypot(target.vx, target.vy);
        sp = clamp(tsp + (d - 18) / Math.max(.25, catchT - t), 60, 260);
        if (t > catchT) sp = 40;
      } else {
        const gx = p.x - G.x, gy = p.y - G.y, gd = Math.hypot(gx, gy) || 1;
        if (f % 20 === 0) { p.wx = R() * 2 - 1; p.wy = R() * 2 - 1; }
        dx = p.wx * .6; dy = p.wy * .6;
        if (gd < 260) { dx += gx / gd * 2.2; dy += gy / gd * 2.2; }
        const m = 70;
        dx += clamp((BOUNDS.l + m - p.x) / m, 0, 2) * 2.6 - clamp((p.x - BOUNDS.r + m) / m, 0, 2) * 2.6;
        dy += clamp((BOUNDS.t + m - p.y) / m, 0, 2) * 2.6 - clamp((p.y - BOUNDS.b + m) / m, 0, 2) * 2.6;
        for (const [cx, cy, rx, ry] of BEDS) { const ux = (p.x - cx) / rx, uy = (p.y - cy) / ry, ud = Math.hypot(ux, uy); if (ud < 1.6) { dx += ux / ud * (1.6 - ud) * 3; dy += uy / ud * (1.6 - ud) * 3; } }
        sp = 84 * SPD * (gd < 260 || p === target ? 1 : .55);
      }
      const L = Math.hypot(dx, dy) || 1;
      const nvx = dx / L * sp, nvy = dy / L * sp;
      p.vx = lerp(p.vx, nvx, .18); p.vy = lerp(p.vy, nvy, .18);
      let nx = clamp(p.x + p.vx * SIM_DT, BOUNDS.l, BOUNDS.r), ny = clamp(p.y + p.vy * SIM_DT, BOUNDS.t, BOUNDS.b);
      for (const [cx, cy, rx, ry] of BEDS) { const ux = (nx - cx) / rx, uy = (ny - cy) / ry, ud = Math.hypot(ux, uy); if (ud < 1.05) { nx = cx + ux / ud * 1.05 * rx; ny = cy + uy / ud * 1.05 * ry; } }
      p.vx = (nx - p.x) / SIM_DT; p.vy = (ny - p.y) / SIM_DT; p.x = nx; p.y = ny;
    }
    frames.push({ ghost, a: A.map(p => ({ x: p.x, y: p.y, vx: p.vx, vy: p.vy })) });
  }
  // facing: derived with hysteresis like game.js
  const face = CH.map(() => ({ pose: 'front', left: false }));
  for (const fr of frames) fr.a.forEach((p, i) => {
    const sp = Math.hypot(p.vx, p.vy); p.moving = sp > 8;
    if (p.moving) { if (Math.abs(p.vx) > 4) face[i].left = p.vx < 0; face[i].pose = Math.abs(p.vx) > Math.abs(p.vy) * 1.05 ? 'side' : p.vy < 0 ? 'back' : 'front'; }
    p.pose = face[i].pose; p.left = face[i].left;
  });
  // camera: smoothed focus between ghost and its prey
  let cx = 0, cy = 0;
  frames.forEach((fr, f) => {
    const G = fr.a[fr.ghost], T = fr.a[fr.ghost === IDX.zombie ? IDX.sunflower : IDX.pea];
    const tx = (G.x * .6 + T.x * .4), ty = (G.y * .6 + T.y * .4);
    if (!f) { cx = tx; cy = ty; } else { cx = lerp(cx, tx, .06); cy = lerp(cy, ty, .06); }
    fr.cam = [cx, cy];
  });
  return { frames, tagT, endT };
}
const toImg = (x, y) => [x / 960 * 1536, 250 + y / 600 * 1024];

// ---------- film ----------
export function createFilm(canvas, beats, A) {
  const g = canvas.getContext('2d');
  const spb = 60 / beats.bpm, off = beats.offset ?? 0;
  const sim = buildSim(spb);
  const hits = beats.hits.map(([b, amp]) => [b * spb + off, amp]);
  const B = t => (t - off) / spb;          // beat clock
  const T = b => b * spb + off;            // beat -> seconds

  function shake(t) {
    let x = 0, y = 0;
    for (const [th, amp] of hits) { const d = t - th; if (d < 0 || d > .5 || !amp) continue; const k = amp * Math.exp(-d / .07); x += (hash(th, Math.floor(t * 60)) - .5) * 2 * k; y += (hash(th, Math.floor(t * 60), 1) - .5) * 2 * k; }
    return [x, y];
  }
  // impact frame: inverted focus lines for 2 frames at section cuts
  function impact(t, b0) { const d = t - T(b0); if (d < 0 || d >= 2 / 60) return false; g.fillStyle = INK; g.fillRect(0, 0, W, H); focus(g, W / 2, H / 2, 240, b0 * 7, { color: '#fff', n: 140, w: 1.4 }); return true; }

  // ===== game view =====
  function gameView(bb, simT, o = {}) {
    const fi = clamp(Math.round(simT / SIM_DT), 0, sim.frames.length - 1), fr = sim.frames[fi];
    const k = o.zoom ?? 1.9;
    let [cx, cy] = toImg(...(o.cam ?? fr.cam));
    const vw = bb.w / k, vh = bb.h / k;
    cx = clamp(cx, vw / 2, 1536 - vw / 2); cy = clamp(cy, vh / 2, 1274 - vh / 2);
    g.save(); g.beginPath(); g.rect(bb.x, bb.y, bb.w, bb.h); g.clip();
    g.translate(bb.x + bb.w / 2, bb.y + bb.h / 2); g.scale(k, k); g.translate(-cx, -cy);
    g.drawImage(A.gardenX, 0, 0);
    const order = fr.a.map((p, i) => [p.y, i]).sort((a, b) => a[0] - b[0]);
    for (const [, i] of order) {
      const p = fr.a[i], [x, y] = toImg(p.x, p.y), c = CH[i], it = i === fr.ghost;
      const im = A.sprite[c.id + (p.pose === 'front' ? '' : '-' + p.pose)];
      const h = 133, w = 117, s = Math.min(w / im.width, h / im.height);
      const stride = it ? .31 : .41, ph = (simT / stride + i * .37) % 1;
      const bob = p.moving && !o.frozen ? Math.abs(Math.sin(ph * Math.PI)) : 0, tilt = p.moving && !o.frozen ? Math.sin(ph * Math.PI * 2) * .07 : 0;
      g.save(); g.translate(x, y);
      g.beginPath(); g.ellipse(0, 2, w * .34, 11, 0, 0, 6.283);
      g.fillStyle = it ? 'rgba(255,170,60,.6)' : 'rgba(40,60,30,.28)'; g.fill();
      if (it) { g.lineWidth = 4; g.strokeStyle = ACC; g.stroke(); }
      g.translate(0, -bob * 10); g.rotate(tilt);
      if (p.pose === 'side' && p.left) g.scale(-1, 1);
      g.drawImage(im, -im.width * s / 2, -im.height * s, im.width * s, im.height * s);
      g.restore();
      if (it && !o.noTag) {
        const ty = y - 152 - bob * 10 + Math.sin(simT * 9) * 3;
        g.save(); g.translate(x, ty); g.beginPath(); g.arc(0, 0, 22, 0, 6.283); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, 18, 0, 6.283); g.fillStyle = ACC; g.fill();
        g.font = `900 25px ${BLACK}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('鬼', 0, 1);
        g.beginPath(); g.moveTo(-8, 20); g.lineTo(8, 20); g.lineTo(0, 32); g.fillStyle = INK; g.fill(); g.restore();
      }
    }
    g.restore();
    return fr;
  }
  function hud(fr, bb, simT, b) {
    const secs = b >= 62 ? 0 : Math.max(0, Math.ceil(sim.endT - 2 - simT + .001));
    const urgent = secs <= 3;
    g.save();
    const px = bb.x + bb.w - 60, py = bb.y + 64;
    g.font = `italic 900 56px ${LATIN}`; g.textAlign = 'right'; g.textBaseline = 'middle';
    const txt = '00:' + String(secs).padStart(2, '0'), tw = g.measureText(txt).width;
    const pulse = urgent ? 1 + .12 * Math.max(0, 1 - ((b % 2) / .5)) : 1;
    g.translate(px - tw / 2, py); g.scale(pulse, pulse); g.translate(-(px - tw / 2), -py);
    g.fillStyle = INK; g.beginPath(); g.roundRect(px - tw - 40 + 8, py - 42 + 8, tw + 72, 84, 42); g.fill();
    g.fillStyle = urgent ? ACC : '#fff'; g.beginPath(); g.roundRect(px - tw - 40, py - 42, tw + 72, 84, 42); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
    g.fillStyle = urgent ? '#fff' : INK; g.fillText(txt, px + 10, py + 3);
    g.restore();
    // ghost badge
    const c = CH[fr.ghost], im = A.sprite[c.id];
    g.save(); g.translate(bb.x + 60, bb.y + 34);
    g.fillStyle = INK; g.beginPath(); g.roundRect(8, 8, 330, 84, 42); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.roundRect(0, 0, 330, 84, 42); g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
    g.beginPath(); g.arc(42, 42, 30, 0, 6.283); g.fillStyle = ACC; g.fill();
    g.font = `900 36px ${BLACK}`; g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('鬼', 42, 44);
    const s = 64 / im.height; g.drawImage(im, 92, 10, im.width * s, im.height * s);
    g.fillStyle = INK; g.textAlign = 'left'; g.font = `900 36px ${ROUND}`; g.fillText(c.name, 92 + im.width * s + 10, 44);
    g.restore();
  }

  // ===== shots =====
  function sOpen(t) {           // b0–8
    const b = B(t);
    paperBg(g);
    tone(g, { x: 0, y: 0, w: W, h: H }, '#e9dcc0', 16, (u, v) => .25 + .5 * Math.hypot(u - .5, v - .5));
    const main = [[300, 120], [1600, 100], [1620, 980], [280, 1000]];
    if (b < 2) {
      panel(g, main, t, () => { g.fillStyle = PAPER; g.fillRect(0, 0, W, H); }, { dashed: true, wipe: .01 });
      box(g, t, T(.25), '這座花園裡', 1500, 450, { vertical: true, size: 64, rot: 0 });
      box(g, t, T(1), '藏著一個「鬼」…', 1370, 560, { vertical: true, size: 64, rot: 0, type: .3 });
      const blink = Math.floor(b * 2) % 2 ? .0 : .9;
      star(g, 760, 520, 18, blink * clamp(b - .5));
      return;
    }
    if (b < 4) {
      const lt = t - T(2), push = 1 + .55 * inOut(clamp((b - 2.6) / 1.4));
      panel(g, main, lt, bb => {
        g.fillStyle = '#1a2b18'; g.fillRect(bb.x, bb.y, bb.w, bb.h);
        rays(g, 1060, 420, 18, b * .05, '#2e4a28');
        focus(g, 1060, 420, 330, Math.floor(t * 10), { color: '#fff', alpha: .7 });
        const c = A.pose.zombie_reach;
        g.save(); g.translate(1060, 470); g.scale(push, push); g.translate(-1060, -470);
        fig(g, c, 960, 1100, 1060); g.restore();
      }, { slam: 110 });
      slam(g, t, '咚！', 520, 300, { t0: T(2), size: 190, fill: ACC, seed: 3, rot: 12 });
      box(g, t, T(3), '他正在找下一個…', 600, 850, { size: 56 });
      return;
    }
    // b4–8 panel burst 1→2→4→8
    const n = b < 5 ? 1 : b < 6 ? 2 : b < 7 ? 4 : 8;
    const cols = n === 1 ? 1 : n === 2 ? 2 : n === 4 ? 2 : 4, rows = n <= 2 ? 1 : 2;
    const gx = 70, gy = 70, gw = W - 140, gh = H - 140, gut = 22;
    const cw = (gw - gut * (cols - 1)) / cols, chh = (gh - gut * (rows - 1)) / rows;
    const step = Math.floor(b) - 4, cellStart = T(4 + step);
    const order = [3, 0, 1, 2, 4, 5, -1, -2];
    for (let i = 0; i < n; i++) {
      const col = cols - 1 - (i % cols), row = Math.floor(i / cols);     // right→left reading
      const x = gx + col * (cw + gut), y = gy + row * (chh + gut), sk = 14;
      const pts = [[x + sk, y], [x + cw, y], [x + cw - sk, y + chh], [x, y + chh]];
      const id = order[i];
      panel(g, pts, t - cellStart + .2 * (i < n / 2 ? 1 : 0) - 0, bb => {
        if (id >= 0) {
          const c = CH[id];
          g.fillStyle = c.color; g.fillRect(bb.x, bb.y, bb.w, bb.h);
          rays(g, bb.x + bb.w / 2, bb.y + bb.h * .55, 14, t * .4 + i, 'rgba(255,255,255,.22)');
          focus(g, bb.x + bb.w / 2, bb.y + bb.h * .55, Math.min(bb.w, bb.h) * .45, Math.floor(t * 10) + i, { color: '#fff', alpha: .5, n: 60 });
          const im = A.sprite[c.id + '-halo'], h = Math.min(bb.h * .82, 560);
          fig(g, im, bb.x + bb.w / 2, bb.y + bb.h * .95, h, Math.sin(t * 9 + i) * .05);
        } else {
          cover(g, A.garden, bb, 1.4, id === -1 ? .2 : .8, .55);
          tone(g, bb, INK, 10, (u, v) => .3 * v, .5);
        }
      }, { dir: i % 2 ? 'lr' : 'rl', slam: 60 });
    }
    const fl = t - cellStart; if (fl >= 0 && fl < .06) { g.fillStyle = `rgba(255,255,255,${1 - fl / .06})`; g.fillRect(0, 0, W, H); }
    if (b >= 7) slam(g, t, '誰會是鬼？！', W / 2, H / 2, { t0: T(7), size: 200, fill: '#fff', rim: ACC, seed: 9, stagger: .045 });
  }

  function sCard(t, i) {        // 4 beats each from b8
    const c = CH[i], b0 = 8 + i * 4, lb = B(t) - b0, lt = t - T(b0), right = i % 2 === 0, last = i === 5;
    const wipeP = outExpo(clamp(lt / .14));
    g.save();
    // slanted gutter wipe over previous card
    if (wipeP < 1) { const xw = W + 300 - wipeP * (W + 600); g.beginPath(); g.moveTo(xw, -50); g.lineTo(W + 50, -50); g.lineTo(W + 50, H + 50); g.lineTo(xw - 260, H + 50); g.closePath(); g.clip(); }
    paperBg(g, c.bg);
    tone(g, { x: 0, y: 0, w: W, h: H }, c.color, 18, (u, v) => right ? .55 - u * .6 + v * .2 : u * .6 - .05 + v * .2, .55);
    const P = right ? [[700, 50], [1870, 30], [1890, 1030], [640, 1050]] : [[50, 30], [1220, 50], [1280, 1050], [30, 1030]];
    const fx = right ? 1300 : 640;
    const ghostMode = last && lb >= 2;
    panel(g, P, lt, bb => {
      g.fillStyle = ghostMode ? ACC : c.color; g.fillRect(bb.x - 100, bb.y - 100, bb.w + 200, bb.h + 200);
      rays(g, fx, 520, 16, lb * .12, 'rgba(255,255,255,.2)');
      focus(g, fx, 520, 360, Math.floor(t * 12) + i * 50, { color: ghostMode ? INK : '#fff', alpha: ghostMode ? .55 : .45 });
      if (right) speed(g, bb, Math.PI, Math.floor(t * 12) + 5, { color: '#fff', alpha: .35, n: 26 });
    }, { slam: 0, dir: right ? 'rl' : 'lr', wipe: .08 });
    // in-game inset
    const ix = right ? 720 : 870, iy = 70, iw = 330, ih = 250;
    const IP = [[ix + 10, iy], [ix + iw, iy + 6], [ix + iw - 8, iy + ih], [ix, iy + ih - 4]];
    panel(g, IP, t - T(b0 + 1.75), bb => {
      cover(g, A.garden, bb, 2.2, .45, .6);
      const im = A.sprite[c.id + '-side'], s = 190 / im.height, ph = (t / .41) % 1;
      g.save(); g.translate(bb.x + bb.w / 2, bb.y + bb.h - 20 - Math.abs(Math.sin(ph * Math.PI)) * 12); g.rotate(Math.sin(ph * 6.283) * .07); if (!right) g.scale(-1, 1);
      g.drawImage(im, -im.width * s / 2, -im.height * s, im.width * s, im.height * s); g.restore();
    }, { dir: 'tb', slam: 40 });
    kicker(g, t, T(b0 + 1.9), 'IN GAME', ix + 6, iy + ih + 6, 22, INK, '#fff');
    // hero figure breaks the frame
    const fp = clamp(lt / .22), fxo = (right ? 1 : -1) * 130 * (1 - outBack(fp, 1.4)) - (right ? 1 : -1) * 40 * lb / 4;
    const pose = A.pose[c.id], fh = c.id === 'cherry' || c.id === 'nut' || c.id === 'pea' ? 760 : 960;
    const bob = Math.sin(t * 10) * 8;
    if (lt >= 0) fig(g, pose, fx + fxo, (fh > 800 ? 1075 : 930) + bob, fh * (1 + .03 * lb / 4), Math.sin(t * 5) * .02, !right && ['cherry', 'pea'].includes(c.id) ? false : false);
    // lettering on the open side
    const tx = right ? 340 : 1580;
    const nsize = Math.min(190, 560 / [...c.name].length);
    slam(g, t, c.name, tx, 380, { t0: T(b0 + .25), size: nsize, fill: c.color, seed: i * 13 + 1, stagger: .06 });
    kicker(g, t, T(b0 + .9), `No.0${i + 1}  ${c.en}`, tx - 270, 530, 40);
    box(g, t, T(b0 + 1.4), c.line, tx, 700, { size: 58, rot: right ? -3 : 3 });
    if (last) {
      stamp(g, t, T(b0 + 2), right ? 1600 : 330, 230, 120);
      slam(g, t, '今天的鬼就是他！', tx, 880, { t0: T(b0 + 2.5), size: 76, fill: ACC, seed: 77, stagger: .03, rot: 5 });
    }
    g.restore();
  }

  function sFreeze(t) {        // b32–33: push into the ghost, tone wipe, music keeps going
    const lb = B(t) - 32, push = 1 + .35 * outCubic(clamp(lb / .9));
    g.save(); g.translate(560, 560); g.scale(push, push); g.rotate(-.04 * outCubic(clamp(lb))); g.translate(-560, -560);
    sCard(T(31.95) + lb * spb * .25, 5);
    g.restore();
    const r = outCubic(clamp(lb / .6)) * 2400;
    g.save(); g.beginPath(); g.arc(560, 560, r, 0, 6.283); g.clip();
    g.fillStyle = 'rgba(30,20,15,.45)'; g.fillRect(0, 0, W, H);
    tone(g, { x: 0, y: 0, w: W, h: H }, '#000', 14, (u, v) => .45 + .25 * Math.sin(u * 3 + v * 2 + lb * 4), .45);
    focus(g, 560, 560, 420, Math.floor(t * 12) + 3, { color: '#fff', alpha: .5, n: 90 });
    g.restore();
    slam(g, t, '預備──', W / 2 + 200, H / 2, { t0: T(32.1), size: 170, fill: '#fff', rim: ACC, seed: 31, stagger: .06, rot: 3 });
  }

  function sCount(t) {         // b33–36: 3, 2, 1
    const b = B(t), k = Math.floor(b) - 33, c1 = CH[[0, 2, 4][k]], c2 = CH[[1, 3, 5][k]];
    const lt = t - T(33 + k);
    paperBg(g, INK);
    const P = k % 2 ? [[40, 60], [1880, 30], [1860, 1040], [60, 1010]] : [[60, 30], [1860, 60], [1880, 1010], [40, 1040]];
    panel(g, P, lt, bb => {
      g.fillStyle = [c1.color, c1.color, ACC][k]; g.fillRect(bb.x - 100, bb.y - 100, bb.w + 200, bb.h + 200);
      rays(g, W / 2, H / 2, 20, b * .2 * (k % 2 ? -1 : 1), 'rgba(255,255,255,.18)');
      focus(g, W / 2, H / 2, 300, Math.floor(t * 12) + k * 9, { color: INK, alpha: .5 });
      const h = 330;
      for (const [cc, x, fl] of [[c1, 380, false], [c2, 1540, true]]) {
        const im = A.sprite[cc.id + '-halo'], ph = (t / .25) % 1;
        fig(g, im, x, 1010 - Math.abs(Math.sin(ph * Math.PI)) * 18, h, Math.sin(ph * 6.283) * .06, fl);
      }
    }, { dir: k % 2 ? 'lr' : 'rl', slam: 110 });
    slam(g, t, String(3 - k), W / 2, 500, { t0: T(33 + k), size: 640, fill: '#fff', rim: INK, seed: 40 + k, rot: 6, from: 1.9 });
  }

  function chaseFrame(bb, simT, b, o = {}) {
    const fr = gameView(bb, simT, o);
    if (!o.noHud) hud(fr, bb, simT, b);
    return fr;
  }

  function sChase1(t) {        // b36–44
    const b = B(t), simT = t - T(36);
    paperBg(g);
    const P = [[24, 24], [W - 24, 18], [W - 18, H - 24], [18, H - 18]];
    panel(g, P, t - T(36), bb => {
      chaseFrame(bb, simT, b, { zoom: lerp(2.7, 2.25, outCubic(clamp(simT / 3))) });
      speed(g, bb, Math.atan2(-1, -1.8), Math.floor(t * 12), { color: '#fff', alpha: .25, n: 30 });
    }, { slam: 0 });
    slam(g, t, '開抓！', W / 2, H / 2, { t0: T(36), t1: T(37.6), size: 300, fill: ACC, seed: 61 });
    if (b >= 37.2) g.globalAlpha = 1;
    box(g, t, T(38.5), '拖曳搖桿，追人或逃跑！', 640, 960, { size: 56 });
    box(g, t, T(41), '被鬼抓到，就換你當鬼！', 1320, 960, { size: 56, rot: 2 });
    // fade out the opening shout
    if (b > 36 && b < 38) { /* shout persists for 2 beats */ }
  }
  function sTriptych(t) {      // b44–48 anticipation: ready / action / close-up
    const b = B(t);
    paperBg(g);
    tone(g, { x: 0, y: 0, w: W, h: H }, '#e6d6b8', 14, (u, v) => .4 * v + .1);
    const cols = [[1290, 1890], [660, 1270], [30, 640]];
    const sk = 40;
    const merge = clamp((b - 47) / .35);
    cols.forEach(([x0, x1], i) => {
      const P = [[x0 + sk, 30], [x1 + sk, 30], [x1 - sk, 1050], [x0 - sk, 1050]];
      if (i === 2 && merge > 0) { const e = outExpo(merge); P.forEach((p, j) => { const tgt = [[-20, -20], [W + 20, -20], [W + 20, H + 20], [-20, H + 20]][j]; p[0] = lerp(p[0], tgt[0], e); p[1] = lerp(p[1], tgt[1], e); }); }
      panel(g, P, t - T(44 + i), bb => {
        if (i === 0) {
          g.fillStyle = '#8fd16a'; g.fillRect(bb.x, bb.y, bb.w, bb.h);
          focus(g, bb.x + bb.w / 2, 520, 220, Math.floor(t * 12) + 1, { color: '#fff', alpha: .5 });
          fig(g, A.pose.zombie, bb.x + bb.w / 2 + 20, 1040, 820 + (b - 44) * 30);
        } else if (i === 1) {
          g.fillStyle = '#ffd23a'; g.fillRect(bb.x, bb.y, bb.w, bb.h);
          speed(g, bb, 0, Math.floor(t * 12) + 2, { color: '#fff', alpha: .7, n: 40 });
          fig(g, A.pose.sunflower, bb.x + bb.w / 2 + Math.sin(t * 20) * 6, 1000, 700, -.06);
        } else {
          g.fillStyle = '#20301c'; g.fillRect(bb.x - 2000, bb.y - 2000, 6000, 6000);
          const cx = bb.x + bb.w / 2, push = 1 + .25 * clamp(b - 46) + .5 * outExpo(merge);
          focus(g, cx, 470, 260 * push, Math.floor(t * 12) + 3, { color: '#fff', alpha: .75, n: 130 });
          g.save(); g.translate(cx, 500); g.scale(push, push); g.translate(-cx, -500);
          fig(g, A.pose.zombie_reach, cx - 30, 1120, 1050); g.restore();
        }
      }, { dir: 'rl', slam: 110 });
    });
    if (b < 47) {
      slam(g, t, '追！', 1590, 170, { t0: T(44), size: 160, fill: '#fff', seed: 71 });
      slam(g, t, '逃！', 965, 170, { t0: T(45), size: 160, fill: '#ffef7a', seed: 72 });
    }
    if (b >= 47) slam(g, t, '噗通…', 1500, 860, { t0: T(47.1), size: 90, fill: '#fff', seed: 74, stagger: .1, from: 1.3 });
  }
  function sTag(t) {           // b48–50 the tag
    const b = B(t), lt = t - T(48);
    paperBg(g, '#ff7a1a');
    rays(g, 1340, H * .55, 22, b * .15, '#ffb21f');
    focus(g, 1340, H * .55, 330, Math.floor(t * 12), { color: INK, alpha: .6, n: 150, w: 1.2 });
    const sp = clamp(lt / .2);
    fig(g, A.pose.sunflower_shock, 1340, 1110 - 60 * (1 - outBack(sp, 3)), 980 * lerp(.6, 1, outBack(sp, 2.5)), Math.sin(t * 30) * .03 * (1 - clamp(lt)));
    slam(g, t, '抓到了！', 560, 400, { t0: T(48.05), size: 210, fill: '#fff', rim: ACC, seed: 81, stagger: .04, rot: 10 });
    // +1 pop
    if (lt > .25) { const p = clamp((lt - .25) / .3); g.save(); g.globalAlpha = clamp(1.6 - p * 1.2); slam(g, t, '+1', 1780, 620 - 120 * outCubic(p), { t0: T(48) + .25, size: 170, fill: ACC, seed: 83, font: LATIN }); g.restore(); }
    stamp(g, t, T(49), 1760, 300, 105);
    slam(g, t, '換你當鬼！', 560, 720, { t0: T(49.2), size: 140, fill: ACC, seed: 85, stagger: .05 });
  }
  function sChase2(t) {        // b50–52 gameplay, new ghost
    const b = B(t), simT = t - T(36);
    paperBg(g);
    const P = [[24, 30], [W - 30, 18], [W - 18, H - 30], [30, H - 18]];
    panel(g, P, t - T(50), bb => { chaseFrame(bb, simT, b, { zoom: 2.4 }); speed(g, bb, Math.PI * .9, Math.floor(t * 12), { color: '#fff', alpha: .22, n: 26 }); }, { slam: 90 });
    box(g, t, T(50.4), '新的鬼出動！', 420, 960, { size: 60, bg: ACC, fill: '#fff' });
  }
  function sBurst(t) {         // b52–56 fleeing montage 2 → 4 cells
    const b = B(t);
    paperBg(g, INK);
    const four = b >= 54;
    const cells = four
      ? [[[980, 24], [1896, 24], [1880, 530], [960, 530]], [[24, 24], [940, 24], [920, 530], [24, 530]], [[960, 556], [1896, 556], [1896, 1056], [940, 1056]], [[24, 556], [920, 556], [900, 1056], [24, 1056]]]
      : [[[990, 24], [1896, 24], [1896, 1056], [940, 1056]], [[24, 24], [950, 24], [900, 1056], [24, 1056]]];
    const ids = ['cherry', 'mushroom', 'nut', 'pea'], angs = [Math.PI, 0, Math.PI, 0];
    cells.forEach((P, i) => {
      const c = CH[IDX[ids[i]]], st = four && i >= 2 ? T(54 + (i - 2) * .5) : T(52 + i * .5);
      panel(g, P, t - st, bb => {
        g.fillStyle = c.color; g.fillRect(bb.x, bb.y, bb.w, bb.h);
        speed(g, bb, angs[i], Math.floor(t * 12) + i * 3, { color: '#fff', alpha: .6, n: 34 });
        const h = Math.min(bb.h * .85, 640), drift = ((t - st) * 60) * (angs[i] ? -1 : 1);
        fig(g, A.pose[c.id], bb.x + bb.w / 2 + drift, bb.y + bb.h * .97, h, Math.sin(t * 16 + i) * .03);
      }, { dir: i % 2 ? 'lr' : 'rl', slam: 80 });
      const fl = t - st; if (fl >= 0 && fl < .07) { g.save(); path(g, P); g.fillStyle = `rgba(255,255,255,${1 - fl / .07})`; g.fill(); g.restore(); }
    });
    if (b >= 55) slam(g, t, '快逃！！', W / 2, H / 2, { t0: T(55), size: 220, fill: '#fff', rim: INK, seed: 91, stagger: .05 });
  }
  function sFinal(t) {         // b56–62 last seconds: gameplay + big timer digits
    const b = B(t), simT = t - T(36), k = Math.min(2, Math.floor((b - 56) / 2));
    paperBg(g, INK);
    const zoom = lerp(2.0, 2.9, inOut(clamp((b - 56) / 6)));
    const GP = [[24, 24], [1340, 24], [1240, 1056], [24, 1056]], DP = [[1366, 24], [1896, 24], [1896, 1056], [1266, 1056]];
    panel(g, GP, t - T(56), bb => {
      chaseFrame(bb, simT, b, { zoom, noHud: true });
      const pulse = Math.max(0, 1 - ((b - 56) % 2) / .6);
      const grd = g.createRadialGradient(bb.x + bb.w / 2, bb.y + bb.h / 2, bb.h * .3, bb.x + bb.w / 2, bb.y + bb.h / 2, bb.w * .75);
      grd.addColorStop(0, 'rgba(240,60,30,0)'); grd.addColorStop(1, `rgba(240,60,30,${.35 + .3 * pulse})`);
      g.fillStyle = grd; g.fillRect(bb.x, bb.y, bb.w, bb.h);
    }, { slam: 0 });
    panel(g, DP, t - T(56.1), bb => {
      g.fillStyle = ACC; g.fillRect(bb.x - 100, bb.y, bb.w + 200, bb.h);
      focus(g, bb.x + bb.w / 2 + 40, 470, 170, Math.floor(t * 12), { color: INK, alpha: .45, n: 90 });
      slam(g, t, String(3 - k), bb.x + bb.w / 2 + 40, 470, { t0: T(56 + k * 2), size: 520, fill: '#fff', rim: INK, seed: 100 + k, from: 1.9, font: LATIN });
      slam(g, t, '秒', bb.x + bb.w / 2 + 40, 860, { t0: T(56 + k * 2) + .1, size: 120, fill: INK, paper: '#fff', seed: 110 + k });
    }, { dir: 'tb', slam: 60 });
    box(g, t, T(57), '鬼就在身後！', 520, 960, { size: 60 });
  }
  function sQuiet(t) {         // b62–64 time's up: live chase pulls back wide
    const b = B(t), simT = t - T(36), lb = b - 62;
    paperBg(g);
    const P = [[24, 24], [W - 24, 24], [W - 24, H - 24], [24, H - 24]];
    panel(g, P, t - T(62), bb => {
      const zoom = lerp(2.9, 1.35, outExpo(clamp(lb / 1.4)));
      const fr = chaseFrame(bb, simT, b, { zoom });
      speed(g, bb, Math.PI * .5, Math.floor(t * 12), { color: '#fff', alpha: .2 * (1 - clamp(lb)), n: 24 });
      return fr;
    }, { slam: 0 });
    slam(g, t, '時間到！', W / 2, 430, { t0: T(62), size: 240, fill: '#fff', rim: ACC, seed: 131, stagger: .05 });
    box(g, t, T(62.9), '差一點就抓到了！', W / 2, 700, { size: 64, rot: -3 });
  }
  function sEnd(t) {           // b64–75 cover pull-back + tagline + call to action
    const b = B(t), lt = t - T(64);
    paperBg(g);
    const pull = outExpo(clamp(lt / 1.4));
    const z = lerp(2.3, 1.0, pull), fy = lerp(.02, 0, pull);
    const P = [[28, 28], [W - 28, 28], [W - 28, H - 28], [28, H - 28]];
    const PAGE = (globalThis.TAG_STYLE || 'band') === 'page';
    const sh = PAGE ? outExpo(clamp((t - T(66.6)) / .35)) : 0;
    const P2 = sh ? [[28, 28], [W - 28, 28], [W - 28, lerp(H - 28, 660, sh)], [28, lerp(H - 28, 700, sh)]] : P;
    panel(g, P2, lt, bb => {
      cover(g, A.cover, { x: 28, y: 28, w: W - 56, h: H - 56 }, z * (1 + .03 * clamp((b - 66) / 9)), .5, fy);
    }, { slam: 0, wipe: .06 });
    if (PAGE && b >= 67) {
      const rules = [
        { t0: 67, col: '#ffd23a', big: '10:00', sm: '十分鐘', id: 'sunflower' },
        { t0: 68, col: '#ff6b5c', big: '+1', sm: '被抓最少次', id: 'cherry' },
        { t0: 69, col: '#7ed957', big: '贏！', sm: '就是冠軍', id: 'pea' },
      ];
      const xs = [[28, 640], [662, 1258], [1280, 1892]];
      rules.forEach((r, i) => {
        const [x0, x1] = xs[2 - i], yt = 682 - (x0 / W) * 40, sk = 22;
        const Pp = [[x0 + sk, yt + 22 - ((x0) / W) * 0], [x1 + sk, 682 - (x1 / W) * 40 + 22], [x1 - sk, 1052], [x0 - sk, 1052]];
        panel(g, Pp, t - T(r.t0), bb => {
          g.fillStyle = r.col; g.fillRect(bb.x - 40, bb.y - 40, bb.w + 80, bb.h + 80);
          rays(g, bb.x + bb.w * .3, bb.y + bb.h * .6, 14, b * .2 + i, 'rgba(255,255,255,.25)');
          const im = A.sprite[r.id + '-halo'];
          fig(g, im, bb.x + bb.w * .22, bb.y + bb.h + 8, bb.h * .95, Math.sin(t * 8 + i) * .05);
          slam(g, t, r.big, bb.x + bb.w * .66, bb.y + bb.h * .4, { t0: T(r.t0) + .05, size: i === 2 ? 130 : 120, fill: i === 2 ? ACC : '#fff', rim: INK, seed: 170 + i, font: i === 2 ? ROUND : LATIN, rot: 6 });
          slam(g, t, r.sm, bb.x + bb.w * .66, bb.y + bb.h * .8, { t0: T(r.t0) + .15, size: 50, fill: INK, seed: 180 + i, stagger: .03, rot: 3 });
        }, { dir: 'rl', slam: 90 });
      });
    }
    // petals
    const r = rng(5);
    for (let i = 0; i < 40; i++) {
      const sx = r() * W, sp = 80 + r() * 140, ph = r() * 10, y = ((lt * sp + r() * H * 1.4) % (H * 1.4)) - H * .2;
      const x = sx + Math.sin(lt * 2 + ph) * 60; if (lt <= 0) break;
      g.save(); g.translate(x, y); g.rotate(lt * 3 + ph); g.fillStyle = ['#ff9ec4', '#fff3a0', '#ffffff', '#c7f59a'][i % 4]; g.globalAlpha = .9;
      g.beginPath(); g.ellipse(0, 0, 12, 7, 0, 0, 6.283); g.fill(); g.restore();
    }
    const TAG = globalThis.TAG_STYLE || 'run';
    const TITLE = ['#ff5ca8', '#ffb400', '#a052ff', '#62c22a', '#ff7a1a'];
    if (TAG === 'band' && b >= 67) {
      const p = outExpo(clamp((t - T(67)) / .3));
      g.save(); g.translate(0, 790); g.transform(1, -.03, 0, 1, 0, 0);
      g.fillStyle = INK; g.fillRect(W * (1 - p), 0, W, 130); g.fillStyle = '#fff'; g.fillRect(W * (1 - p), 10, W, 110);
      g.restore();
      slam(g, t, '十分鐘內，被抓最少次就贏！', W / 2, 858, { t0: T(67.15), size: 78, fill: ACC, seed: 121, stagger: .025, rot: 4, shadow: false, paperW: .12 });
    }
    if (TAG === 'shout' && b >= 67) {          // A: caption box + title-coloured shout
      box(g, t, T(67), '十分鐘內──', 430, 735, { size: 54, rot: -4 });
      const s1 = '被抓最少次';
      [...s1].forEach((ch, i) => slam(g, t, ch, 610 + i * 128, 862, { t0: T(67.3) + i * .05, size: 124, fill: TITLE[i % 5], seed: 140 + i, rot: 9 }));
      slam(g, t, '就贏！', 1455, 850, { t0: T(68), size: 168, fill: ACC, seed: 151, stagger: .07, rot: 7 });
      if (b >= 68.3) { const k = clamp((t - T(68.3)) / .25); star(g, 1690, 735, 46 * Math.sin(k * Math.PI * .5 + .6), 1); star(g, 1250, 760, 26 * k, 1); }
    }
    if (TAG === 'run' && b >= 67) {             // slogan: 快跑！鬼來了！
      [...'快跑！'].forEach((ch, i) => slam(g, t, ch, 610 + i * 122, 868, { t0: T(67) + i * .07, size: 124, fill: TITLE[[0, 2, 4][i]], seed: 190 + i, rot: 10 }));
      slam(g, t, '鬼', 1010, 858, { t0: T(68), size: 162, fill: ACC, seed: 194, rot: 8, from: 1.9 });
      [...'來了！'].forEach((ch, i) => slam(g, t, ch, 1158 + i * 122, 870, { t0: T(68.25) + i * .07, size: 124, fill: TITLE[[1, 3, 4][i]], seed: 196 + i, rot: 10 }));
      if (b >= 68.6) { const k = clamp((t - T(68.6)) / .25); star(g, 530, 790, 30 * k, 1); star(g, 1080, 760, 34 * k, 1); }
    }
    if (TAG === 'balloon' && b >= 67) {         // C: the ghost says the rule
      const p = clamp((t - T(67)) / .2), s = lerp(.4, 1, outBack(p, 2.2));
      g.save(); g.translate(1580, 250); g.scale(s, s); g.globalAlpha = clamp(p * 4);
      g.beginPath(); g.ellipse(0, 0, 300, 170, -.05, 0, 6.283);
      g.moveTo(-120, 130); g.lineTo(-250, 300); g.lineTo(-40, 160);
      g.fillStyle = '#fff'; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
      g.beginPath(); g.ellipse(0, 0, 296, 166, -.05, 0, 6.283); g.fill();
      g.restore();
      if (p >= 1) {
        slam(g, t, '十分鐘內，', 1580, 175, { t0: T(67.25), size: 64, fill: INK, seed: 161, stagger: .03, rot: 3, shadow: false, from: 1.3 });
        slam(g, t, '被抓最少次', 1580, 265, { t0: T(67.5), size: 78, fill: INK, seed: 162, stagger: .03, rot: 4, shadow: false, from: 1.3 });
        slam(g, t, '就贏喔！', 1590, 360, { t0: T(67.85), size: 92, fill: ACC, seed: 163, stagger: .05, rot: 6 });
      }
    }
    if (b >= 70) {
      const p = clamp((t - T(70)) / .22), s = lerp(1.8, 1, outBack(p, 2.4)) * (1 + .04 * Math.sin((b - 70) * Math.PI * 2) * (b > 71 && b < 80 ? 1 : 0));
      const PAGE2 = (globalThis.TAG_STYLE || 'band') === 'page'; g.save(); g.translate(W / 2, PAGE2 ? 640 : 1004); g.scale(s, s); g.globalAlpha = clamp(p * 4);
      g.font = `900 52px ${ROUND}`; const w = g.measureText('Baby Games　現在就玩 ▶').width + 110, h = 96;
      g.fillStyle = INK; g.beginPath(); g.roundRect(-w / 2 + 10, -h / 2 + 10, w, h, 46); g.fill();
      g.fillStyle = '#ffd23a'; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 46); g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
      g.font = `900 52px ${ROUND}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText('Baby Games　現在就玩 ▶', 0, 3);
      g.restore();
    }
    const fl = t - T(80); if (fl >= 0 && fl < .12) { g.fillStyle = `rgba(255,255,255,${.8 * (1 - fl / .12)})`; g.fillRect(0, 0, W, H); }
    const out = t - T(74.2); if (out > 0) { g.fillStyle = `rgba(255,248,232,${clamp(out / .6) * 0})`; g.fillRect(0, 0, W, H); }
  }

  function drawFrame(t) {
    const b = B(t);
    g.save();
    const [sx, sy] = shake(t);
    g.translate(sx, sy);
    for (const cut of [8, 36, 48, 64]) if (impact(t, cut)) { g.restore(); return; }
    if (b < 8) sOpen(t);
    else if (b < 32) {
      const i = Math.floor((b - 8) / 4);
      if (i > 0 && b - (8 + i * 4) < .4) sCard(t, i - 1);   // previous card under the wipe
      sCard(t, i);
    }
    else if (b < 33) sFreeze(t);
    else if (b < 36) sCount(t);
    else if (b < 44) sChase1(t);
    else if (b < 48) sTriptych(t);
    else if (b < 50) sTag(t);
    else if (b < 52) sChase2(t);
    else if (b < 56) sBurst(t);
    else if (b < 62) sFinal(t);
    else if (b < 64) sQuiet(t);
    else sEnd(t);
    g.restore();
    g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = .1; g.fillStyle = g.createPattern(A.grain, 'repeat'); g.fillRect(0, 0, W, H); g.restore();
  }
  return { drawFrame, duration: T(beats.beats), spb };
}
