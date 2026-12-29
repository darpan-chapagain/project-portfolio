// Chapter 2, Proshore: draw lines, answer the phone, get around the storm, pull the sun up.
import { W, H, G, bigText, type Pal } from '../game/art';
import * as S from '../game/scenery';
import { range, dawnSky, terrace, himalaya, ocean, usa } from '../game/shots';
import * as A from '../game/art';
import { pen, ctx, pal, me, meTika, ppl, icons, back, backUp, planeImg, t, calm, keys, say, hint, tag, outfit, label, moveLabel, big, burst, stroke, pulse, straight, dist, wake, release, rattle, night, paper, ruled, stars, act, inside, levelUp, ui, type P, type Scene } from './core';
void [A, W, H, G, bigText, S, range, terrace, himalaya, ocean, usa];

// ------------------------------------------------------------ 1. two feature requests
function features(done: () => void): Scene {
  const app = { x: 160, y: 40 }, etsy = { x: 64, y: 32 }, ebay = { x: 256, y: 46 };
  const lines: P[][] = [];
  let cur: P[] | null = null, step = 0, end = 0, cheer = 0;
  label('Your app', app.x, app.y + 21); label('Etsy', etsy.x, etsy.y + 20); label('eBay', ebay.x, ebay.y + 20);
  tag('App rating 4.5');
  say('Seller, Australia', 'Can the app sync my stock to Etsy too?');
  const goal = () => (step === 0 ? etsy : ebay);
  const ship = (pts: P[]) => {
    lines.push(pts); burst(goal().x, goal().y, pal.yellow, 22); cheer = 0.7;
    step++;
    if (step === 1) { tag('App rating 4.7'); say('Seller, Europe', 'Love it. Can it pull in eBay orders too?'); hint('Now drag from your app to eBay.'); wake(true); }
    else { tag('App rating 4.8'); say('Team', 'Shipped.'); hint(''); end = 1.8; }
  };
  const card = (p: P, on: boolean, icon: string) => {
    pen.panel(p.x - 15, p.y - 15, 31, 31, on ? pal.yellow : pal.fill, pal.line);
    big(icons[icon], p.x - 10, p.y - 10, 2);
  };
  return {
    where: { 'Seller, Australia': [36, 119], 'Seller, Europe': [286, 119], Team: [130, 119] },
    hint: 'Press your app and drag to Etsy.',
    draw(dt) {
      const me = outfit('support');
      cheer = Math.max(0, cheer - dt);
      pen.c(pal.bg).rect(0, 0, W, H);
      pen.c(pal.faint); for (let y = 12; y < H; y += 12) pen.h(0, W, y);
      pen.c(pal.line).h(0, W, 158);
      if (step < 2 && !cur) { pen.c(pal.mid); const g = straight(app, goal()); g.forEach((q, i) => { if ((i + Math.floor(t * 6)) % 4 < 2) pen.rect(q.x, q.y, 2, 2); }); }
      lines.forEach((l) => { stroke(l, pal.line); pulse(l, (t * 0.7) % 1, pal.red); });
      if (cur) stroke(cur, pal.blue);
      card(app, true, 'code'); card(etsy, step > 0, 'board'); card(ebay, step > 1, 'phones');
      const hop = cheer > 0 ? Math.abs(Math.sin(t * 14)) * 8 : 0;
      big(ppl.seller.r.idle, 22, 158 - 36 - hop, 2);
      big(ppl.seller2.l.idle, 274, 158 - 36 - hop, 2);
      big(ppl.dev.r.idle, 118, 158 - 36 - hop, 2);
      big(me.r.idle, 146, 158 - me.h * 2 - hop, 2);
      if (end > 0 && (end -= dt) <= 0) done();
    },
    down(p) { if (step < 2 && (dist(p, app) < 28 || dist(p, goal()) < 28)) cur = [p]; },
    move(p) {
      if (!cur) return;
      cur.push(p);
      const to = dist(cur[0], app) < 28 ? goal() : app;
      if (dist(p, to) < 17) { const pts = cur; cur = null; ship(pts); }
    },
    up() { if (cur) { cur = null; hint('Almost. Keep holding until you get there.'); } },
    guide: () => (step < 2 ? straight(app, goal()) : null),
    key(k) { if (step < 2 && (k === ' ' || k === 'Enter')) ship(straight(app, goal())); },
  };
}

// ------------------------------------------------------------ 2. film scene: the night it broke
function nightRoom(done: () => void): Scene {
  const msgs = [['Seller, US', "Orders aren't syncing!"], ['Seller, Europe', 'Is the app down?'], ['Seller, Asia', 'My listings vanished!']];
  let n = 0, buzz = 1, end = 0;
  say('', 'Then one night, the phone starts.');
  const tap = () => {
    if (n < 3) {
      say(msgs[n][0], msgs[n][1]); n++; rattle(0.3); buzz = n < 3 ? 1 : 0;
      if (n === 3) { end = 4.2; hint(''); } else hint('It buzzes again. Tap it.');
    }
  };
  return {
    where: { 'Seller, US': [243, 114], 'Seller, Europe': [243, 114], 'Seller, Asia': [243, 114], You: [122, 76] },
    hint: 'Tap the phone.',
    draw(dt) {
      const me = outfit('pyjamas');
      pen.c(pal.bg).rect(0, 0, W, H);
      // the window: mountains and a moon over Kathmandu
      ctx.save(); ctx.beginPath(); ctx.rect(24, 16, 116, 72); ctx.clip();
      ctx.translate(0, -26); range(pen, pal, 108, 44, 3.1, 0, { snow: true, line: pal.mid, rock: pal.faint, fill: pal.bg });
      ctx.restore();
      pen.c(pal.line).box(23, 15, 118, 74); pen.box(22, 14, 120, 76); pen.v(82, 15, 88); pen.h(16, 148, 91); pen.h(16, 148, 92);
      // the wall map
      pen.panel(196, 18, 96, 54, pal.fill, pal.line);
      land(200, 22, 88, 46, 3);
      // night
      ctx.globalAlpha = 0.72; pen.c(pal.dark ? '#000' : '#1c1915').rect(0, 0, W, H); ctx.globalAlpha = 1;
      for (let i = 0; i < 26; i++) { const x = 28 + S.hash(i * 3.1) * 108, y = 19 + S.hash(i * 7.7) * 26; if (S.hash(i + Math.floor(t * 2)) > 0.15) pen.c('#fbf8f0').px(x, y); }
      pen.c('#fbf8f0').disc(118, 32, 6);
      // seller lights on the wall map go red as the messages land
      [[218, 42], [244, 38], [268, 46]].forEach(([x, y], i) => { const bad = i < n; if (!bad || Math.floor(t * 6) % 2) pen.c(bad ? pal.red : pal.yellow).rect(x - 1, y - 1, 4, 4); });
      // laptop light on you and the desk
      const glow = n >= 3 ? pal.red : pal.yellow;
      for (let r = 5; r > 0; r--) { ctx.globalAlpha = 0.07; pen.c(glow).disc(150, 118, r * 15); }
      ctx.globalAlpha = 1;
      const lean = end > 0 && end < 2.2 ? 4 : 0;
      big(me.r.idle, 98 + lean, 146 - me.h * 3, 3);
      pen.c(pal.dark ? '#2b2721' : '#3a342a').rect(0, 134, W, 46);
      pen.c('#efe4c6').h(0, W, 134); pen.h(0, W, 135);
      pen.panel(146, 104, 50, 31, '#1c1915', '#efe4c6'); pen.c(glow).rect(149, 107, 44, 25);
      pen.c('#1c1915'); for (let i = 0; i < 4; i++) pen.h(153, 153 + 14 + S.hash(i + Math.floor(t * 3)) * 20, 112 + i * 5);
      pen.panel(140, 135, 62, 4, '#b9b3a7', '#1c1915');
      // the phone
      const j = buzz && !calm ? Math.round(Math.sin(t * 60) * (Math.sin(t * 5) > 0 ? 1.5 : 0)) : 0;
      pen.panel(232 + j, 120, 22, 36, '#fbf8f0', '#1c1915'); pen.c(buzz ? pal.yellow : pal.red).rect(235 + j, 125, 16, 25);
      pen.c('#1c1915').rect(241 + j, 130, 4, 9); pen.rect(241 + j, 142, 4, 3);
      if (buzz) { pen.c('#ecd96f'); const r = 20 + ((t * 24) % 16); for (const a of [-0.6, -0.3, 0, 0.3, 0.6]) { pen.rect(243 + Math.cos(a) * r, 138 + Math.sin(a) * r, 2, 2); pen.rect(243 - Math.cos(a) * r, 138 + Math.sin(a) * r, 2, 2); } }
      if (end > 0) {
        const was = end; end -= dt;
        if (was > 2.2 && end <= 2.2) say('You', "I'm on it. We'll fix this.");
        if (end < 0.7) { ctx.globalAlpha = Math.min(1, (0.7 - end) / 0.6); pen.c('#0d0c0a').rect(0, 0, W, H); ctx.globalAlpha = 1; }
        if (end <= 0) done();
      }
    },
    down(p) { if (dist(p, { x: 243, y: 138 }) < 44) tap(); },
    guide: () => (n < 3 ? [{ x: 243, y: 140 }] : null),
    key(k) { if (k === ' ' || k === 'Enter') tap(); },
  };
}

// ------------------------------------------------------------ the world, in dots
const LAND: [number, number[][]][] = [
  [75, [[-120, -70], [-55, -20], [60, 110]]], [65, [[-165, -65], [-50, -38], [-22, -14], [10, 178]]],
  [55, [[-130, -60], [-8, -1], [5, 160]]], [45, [[-124, -62], [-5, 140]]], [35, [[-121, -76], [-8, 10], [25, 122], [132, 141]]],
  [25, [[-112, -98], [-83, -79], [-15, 58], [68, 120]]], [15, [[-105, -84], [-17, 48], [74, 82], [95, 108], [119, 124]]],
  [5, [[-78, -52], [-10, 48], [100, 117]]], [-5, [[-80, -36], [12, 40], [102, 150]]], [-15, [[-75, -39], [12, 40], [45, 50], [125, 145]]],
  [-25, [[-70, -42], [14, 34], [44, 47], [114, 153]]], [-35, [[-72, -54], [18, 27], [116, 121], [138, 151]]], [-45, [[-74, -64], [168, 174]]], [-52, [[-73, -68]]],
];
function land(x0: number, y0: number, w: number, h: number, step: number) {
  pen.c(pal.green);
  const s = step > 3 ? 2 : 1;
  for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) {
    const lat = 78 - (y / h) * 135, lon = -170 + (x / w) * 350;
    const row = LAND.reduce((a, b) => (Math.abs(b[0] - lat) < Math.abs(a[0] - lat) ? b : a));
    if (row[1].some(([a, b]) => lon >= a && lon <= b)) pen.rect(x0 + x, y0 + y, s, s);
  }
}
const at = (lon: number, lat: number): P => ({ x: 8 + ((lon + 170) / 350) * 304, y: 16 + ((78 - lat) / 135) * 150 });

// ------------------------------------------------------------ 3. fourteen days
function outage(done: () => void): Scene {
  const hub = at(85, 28);
  const pins = [at(-119, 40), at(-97, 30), at(-76, 42), at(-4, 54), at(21, 47), at(112, 32), at(104, 12), at(118, -29), at(148, -32)];
  // five lines to redraw; the day counter runs from one mark to the next, up to 14
  const waves = [[2], [4, 8], [0, 7]], marks = [0, 3, 6, 9, 12, 14];
  let shown = 0, roll = 0;
  const wires: P[][] = pins.map((p) => straight(p, hub));
  const broken = new Set<number>();
  let wave = -1, day = 0, cur: P[] | null = null, from = -1, gap = 0.7, pick = 0, auto: null | { pts: P[]; k: number } = null, end = 0, flash = 0, zaps = 0;
  // one storm in each gap: the Atlantic side, Europe, and the way down to Australia
  const clouds = [
    { x: 0, y: 0, cx: 140, cy: 84, dx: 34, dy: 34, v: 0.8, s: 1.5, r: 18 },
    { x: 0, y: 0, cx: 197, cy: 50, dx: 9, dy: 20, v: 1.1, s: 1, r: 12 },
    { x: 0, y: 0, cx: 246, cy: 106, dx: 24, dy: 9, v: 0.95, s: 1.1, r: 13 },
  ];
  const layer = document.createElement('canvas'); layer.width = W; layer.height = H;
  let layerFor: Pal | null = null;
  label('US', 72, 78); label('Europe', 158, 38); label('Asia', 272, 52); label('Australia', 276, 150); label('You', hub.x, hub.y + 16);
  tag('Day 0 of 14');
  say('', 'The lines keep dropping.');
  const next = () => {
    wave++;
    if (wave >= waves.length) { end = 1.9; hint(''); say('You', 'Everything syncs again.'); return; }
    waves[wave].forEach((i) => { broken.add(i); burst(pins[i].x, pins[i].y, pal.red, 10); });
    pick = 0; if (wave) rattle(0.35);
  };
  const cut = () => { cur = null; auto = null; release(); wake(true); rattle(0.25); flash = 0.2; zaps++; hint(zaps < 3 ? 'Zapped! Go around the storm.' : 'Wait for the storm to drift, then go.'); };
  const fix = (i: number, pts: P[]) => {
    cur = null; auto = null; broken.delete(i); wires[i] = pts; day++; pick = 0;
    burst(pins[i].x, pins[i].y, pal.yellow, 16); burst(hub.x, hub.y, pal.yellow, 8);
    hint(day < 3 ? 'Keep going. Go around the storm.' : '');
    if (day === 2) say('Team', "We're on it.");
    if (!broken.size) gap = 0.35;
  };
  const list = () => [...broken];
  const live = () => clouds;
  return {
    where: { You: [229, 60], Team: [229, 60] }, cap: [106, 13],
    hint: 'Press the red dot and drag to You.',
    draw(dt) {
      if (gap > 0 && (gap -= dt) <= 0) next();
      flash = Math.max(0, flash - dt);
      if (shown < marks[day] && (roll += dt) > 0.13) { roll = 0; shown++; tag(`Day ${shown} of 14`); }
      if (layerFor !== pal) {
        const lp = layer.getContext('2d')!; const keep = pen.x; pen.x = lp;
        pen.c(pal.bg).rect(0, 0, W, H); land(8, 16, 304, 150, 4); pen.x = keep; layerFor = pal;
      }
      ctx.drawImage(layer, 0, 0);
      if (shown % 2 && !end) { ctx.globalAlpha = 0.14; pen.c(pal.line).rect(0, 0, W, H); ctx.globalAlpha = 1; }
      wires.forEach((w, i) => {
        if (broken.has(i)) return;
        const idle = wave < 0;
        ctx.globalAlpha = idle ? 0.35 : 0.8; stroke(w, end ? pal.line : pal.mid, false); ctx.globalAlpha = 1;
        pulse(w, (t * (end ? 1.2 : 0.5) + i * 0.13) % 1, end ? pal.red : pal.yellowShade);
      });
      broken.forEach((i) => {
        const w = wires[i];
        stroke(w.slice(0, 5), pal.red); stroke(w.slice(-4), pal.red);
        if (Math.floor(t * 5 + i) % 2) pen.c(pal.yellow).rect(w[Math.min(5, w.length - 1)].x - 1, w[Math.min(5, w.length - 1)].y - 1, 3, 3);
      });
      pins.forEach((p, i) => {
        const bad = broken.has(i);
        if (bad) { pen.c(pal.red).circle(p.x, p.y, 7 + Math.round(Math.abs(Math.sin(t * 4)) * 3)); if (keys && list()[pick] === i) pen.c(pal.line).box(p.x - 13, p.y - 13, 27, 27); }
        pen.c(bad ? pal.red : pal.yellow).disc(p.x, p.y, 4); pen.c(pal.line).circle(p.x, p.y, 4);
      });
      pen.c(pal.yellow).disc(hub.x, hub.y, 8); pen.c(pal.line).circle(hub.x, hub.y, 8); pen.circle(hub.x, hub.y, 9);
      big(icons.code, hub.x - 5, hub.y - 5, 1);
      if (auto) {
        auto.k = Math.min(1, auto.k + dt / 0.8);
        cur = auto.pts.slice(0, Math.max(2, Math.ceil(auto.k * auto.pts.length)));
        if (auto.k >= 1) fix(from, auto.pts);
      }
      if (cur) stroke(cur, pal.blue);
      if (wave >= 0 && !end) live().forEach((c, i) => {
        c.x = c.cx + Math.sin(t * c.v + i * 2.1) * c.dx; c.y = c.cy + Math.sin(t * c.v * 1.3 + i * 1.9) * c.dy;
        ctx.globalAlpha = 0.28; pen.c(pal.red).disc(Math.round(c.x), Math.round(c.y), c.r + 1 + Math.round(Math.sin(t * 5 + i))); ctx.globalAlpha = 1;
        ctx.save(); ctx.translate(Math.round(c.x), Math.round(c.y)); ctx.scale(c.s, c.s); ctx.translate(-160, -(G - 17)); S.boss(pen, pal, 'outage', 160, 3, t + i, flash); ctx.restore();
        if (cur && cur.some((q) => dist(q, c) < c.r)) { burst(c.x, c.y + 8, pal.yellow, 14); cut(); }
      });
      if (end > 0 && (end -= dt) <= 0) done();
    },
    down(p) {
      if (end || auto) return;
      const near = list().map((i) => ({ i, d: dist(p, pins[i]) })).sort((a, b) => a.d - b.d)[0];
      if (near && near.d < 26) { from = near.i; cur = [pins[from], p]; }
      else if (dist(p, hub) < 22) { from = -1; cur = [hub, p]; }
    },
    move(p) {
      if (!cur || auto) return;
      cur.push(p);
      if (from >= 0) { if (dist(p, hub) < 14) fix(from, [...cur, hub]); }
      else { const i = list().find((k) => dist(p, pins[k]) < 13); if (i !== undefined) fix(i, [...cur, pins[i]].reverse()); }
    },
    guide() {
      const i = list()[pick]; if (i === undefined || end || auto) return null;
      // the shortest curve that misses the storm
      const a = pins[i], b = hub;
      for (const bend of [8, -18, 24, -34, 42, -52, 62, -72]) {
        const pts = Array.from({ length: 31 }, (_, j) => { const u = j / 30, m = Math.sin(u * Math.PI) * bend; return { x: a.x + (b.x - a.x) * u, y: Math.max(6, Math.min(172, a.y + (b.y - a.y) * u - m)) }; });
        if (!live().some((c) => pts.some((q) => dist(q, c) < c.r + 7))) return pts;
      }
      return null;
    },
    up() { if (cur && !auto) { cur = null; hint('Almost. Keep holding until you reach You.'); } },
    key(k) {
      const l = list(); if (!l.length || auto) return;
      if (k === 'ArrowRight' || k === 'ArrowDown') pick = (pick + 1) % l.length;
      if (k === 'ArrowLeft' || k === 'ArrowUp') pick = (pick + l.length - 1) % l.length;
      if (k === ' ' || k === 'Enter') { from = l[pick]; auto = { pts: straight(pins[from], hub), k: 0 }; }
    },
  };
}

// ------------------------------------------------------------ 4. film scene: pull the sun up
function sunrise(done: () => void): Scene {
  let k = 0, grab: number | null = null, base = 0, won = 0, hold = 0;
  say('', 'Day 14. Almost morning.');
  const flags = ['blue', 'fill', 'red', 'green', 'yellow'] as const;
  return {
    where: { You: [110, 100] },
    hint: 'Press the sun and drag it up.',
    draw(dt) {
      if (won) { k = Math.min(1, k + dt); won += dt; }
      if (hold > 0) { hold -= dt; k = Math.min(1, k + dt * 0.8); }
      if (k >= 0.92 && !won) { won = 0.01; grab = null; hint(''); say('You', 'Everything syncs again.'); burst(214, 48, pal.yellow, 40, 110); }
      pen.c(pal.bg).rect(0, 0, W, H);
      const sy = 122 - k * 76;
      dawnSky(pen, k, 214, 128);
      // rays, in pencil
      if (k > 0.15) for (let i = 0; i < 28; i++) {
        const a = (i / 28) * 6.283 + (calm ? 0 : t * 0.08), r1 = 24 + (i % 2) * 5, r2 = r1 + k * (i % 2 ? 60 : 110);
        ctx.globalAlpha = 0.55 * k; pen.c('#fff0b8').line(214 + Math.cos(a) * r1, sy + Math.sin(a) * r1, 214 + Math.cos(a) * r2, sy + Math.sin(a) * r2);
      }
      ctx.globalAlpha = 1;
      pen.c('#fff0b8').disc(214, Math.round(sy), 21); pen.c('#f7d774').disc(214, Math.round(sy), 17);
      range(pen, pal, 128, 46, 5.2, 0, { snow: true, line: pal.line, rock: pal.mid, fill: pal.bg });
      pen.c(pal.bg).rect(0, 128, W, 52);
      for (let i = 0; i < 30; i++) {
        const x = Math.round(S.hash(i * 2.9) * W), y = 134 + Math.round(S.hash(i * 6.1) * 22), w = 9 + Math.round(S.hash(i) * 12);
        pen.panel(x, y - 6, w, 12, pal.fill, pal.mid);
      }
      ctx.globalAlpha = 0.74 * (1 - k); pen.c(pal.dark ? '#000' : '#1c1915').rect(0, 0, W, H); ctx.globalAlpha = 1;
      for (let i = 0; i < 70; i++) if (S.hash(i + Math.floor(t * 2)) > 0.15) { ctx.globalAlpha = Math.max(0, 1 - k * 2); pen.c('#fbf8f0').px(S.hash(i * 3.3) * W, S.hash(i * 9.1) * 76); }
      ctx.globalAlpha = 1;
      // windows wake up with the sun
      for (let i = 0; i < 60; i++) if (S.hash(i * 4.7) < k) pen.c(pal.yellow).rect(S.hash(i * 1.7) * W, 132 + S.hash(i * 5.3) * 24, 2, 2);
      // prayer flags, and you at the railing
      for (let x = 0; x <= W; x += 2) {
        const sag = Math.round(Math.sin((x / W) * Math.PI) * 14);
        pen.c(pal.line).px(x, 8 + sag);
        if (x % 12 === 6) { const h = 8 + Math.round(calm ? 0 : Math.sin(t * 2.5 + x * 0.2) * 1.4); pen.panel(x - 3, 9 + sag, 7, h, pal[flags[(x / 12 | 0) % 5]], pal.line); }
      }
      { const b = outfit('blanket').back; big(b, 88, 172 - b.height * 3, 3); }
      pen.c(pal.line).h(0, W, 158); pen.h(0, W, 159); for (let x = 4; x < W; x += 14) pen.rect(x, 158, 2, 12); pen.h(0, W, 170);
      pen.c(pal.bg).rect(0, 171, W, 9);
      if (won > 2.6) done();
    },
    down(p) { if (!won) { grab = p.y; base = k; } },
    move(p) { if (grab !== null) k = Math.max(0, Math.min(1, base + (grab - p.y) / 76)); },
    guide: () => (won ? null : Array.from({ length: 20 }, (_, i) => ({ x: 214, y: 122 - k * 76 - (i / 19) * (1 - k) * 76 }))),
    up() { if (grab !== null) { grab = null; if (k < 0.92) hint('Higher. Keep pulling.'); } },
    key(q) { if (!won && (q === 'ArrowUp' || q === ' ' || q === 'Enter')) hold = 0.35; },
  };
}

export default [features, nightRoom, outage, sunrise, levelUp({ outfit: 'support', icon: 'trophy', label: 'Key Contributor Award', line: '14 straight days to bring it back.', skills: ['code', 'board', 'shield', 'mic'], crowd: ['seller3', 'dev'] })];
