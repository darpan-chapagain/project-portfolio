// Chapter 6, Wright State: rice, laundry, the mirror.
import { W, H, G, bigText, type Pal } from '../game/art';
import * as S from '../game/scenery';
import { range, terrace, himalaya, ocean, usa } from '../game/shots';
import * as A from '../game/art';
import { pen, ctx, pal, me, meTika, ppl, icons, back, backUp, planeImg, t, calm, keys, say, hint, tag, outfit, label, moveLabel, big, burst, stroke, pulse, straight, dist, wake, rattle, night, paper, ruled, stars, act, inside, levelUp, ui, type P, type Scene } from './core';
void [A, W, H, G, bigText, S, range, terrace, himalaya, ocean, usa];


function rice(done: () => void): Scene {
  let heat = 0, tries = 0, smoke = 0, end = 0, pause = 0, dir = 1;
  say('', 'First week alone. First pot of rice.');
  const tap = () => {
    if (!tries || pause || end) return;
    if (heat > 0.52 && heat < 0.8) { end = 2.2; hint(''); say('You', 'Rice: saved.'); burst(160, 84, pal.yellow, 40, 110); }
    else { hint(heat <= 0.52 ? 'Too early. Wait for the yellow.' : 'Too late. Wait for the yellow.'); pause = 0.5; rattle(0.15); }
  };
  return {
    where: { You: [46, 100] }, hintAt: [160, 40],
    hint: 'Watch the pot.',
    draw(dt) {
      const me = outfit('apron');
      pause = Math.max(0, pause - dt);
      if (!tries) { heat += dt * 0.62; if (heat >= 1.25) { tries = 1; heat = 0; smoke = 2.6; pause = 0; rattle(0.4); say('You', 'Rice: burnt. Try again.'); hint('Tap the pot when the marker hits yellow.'); wake(); } }
      else if (!end && !pause) { heat += dir * dt * 0.42; if (heat > 1) dir = -1; if (heat < 0) { heat = 0; dir = 1; } }
      smoke = Math.max(0, smoke - dt);
      ruled();
      pen.panel(20, 14, 60, 46, pal.bg, pal.line); pen.c(pal.line).v(50, 14, 59); pen.c(pal.green).disc(34, 50, 6); pen.disc(66, 48, 8); pen.panel(20, 14, 60, 4, pal.fill, pal.line);
      pen.panel(230, 18, 74, 34, pal.fill, pal.line); pen.c(pal.line).v(267, 18, 51); pen.rect(262, 34, 2, 5); pen.rect(271, 34, 2, 5);
      pen.panel(-2, 128, W + 4, 54, pal.dark ? '#2b2721' : '#c9bda0', pal.line); pen.panel(96, 122, 128, 8, '#5a554c', pal.line);
      // the flame, the pot, the steam
      const hot = Math.min(1, heat);
      for (let i = 0; i < 7; i++) { const h = 5 + Math.round(Math.abs(Math.sin(t * 11 + i * 2)) * (4 + hot * 9)); pen.c(i % 2 ? '#ecd96f' : '#d9795f').rect(124 + i * 11, 122 - h, 5, h); }
      const wob = hot > 0.5 && !calm ? Math.round(Math.sin(t * 40) * hot) : 0;
      pen.panel(114, 66, 92, 48, smoke || (!tries && heat > 1) ? '#3a342a' : '#b9b3a7', '#1c1915'); pen.panel(100, 76, 14, 8, '#5a554c', '#1c1915'); pen.panel(206, 76, 14, 8, '#5a554c', '#1c1915');
      if (end) { pen.c('#fbf8f0').disc(160, 62, 22); for (let i = 0; i < 40; i++) { pen.c('#b9b3a7').rect(142 + S.hash(i) * 36, 44 + S.hash(i * 3) * 18, 2, 1); } pen.panel(110, 62, 100, 6, '#b9b3a7', '#1c1915'); }
      else { pen.panel(110 + wob, 58 - (hot > 0.6 ? Math.abs(wob) * 2 : 0), 100, 9, '#8f8570', '#1c1915'); pen.panel(154 + wob, 50, 12, 8, '#1c1915', '#1c1915'); }
      for (let i = 0; i < 6; i++) { const q = (t * 0.7 + i / 6) % 1; ctx.globalAlpha = (1 - q) * (smoke ? 0.9 : 0.5) * (smoke ? 1 : hot); pen.c(smoke ? '#3a342a' : pal.mid).disc(Math.round(130 + i * 12 + Math.sin(t * 2 + i) * 5), Math.round(50 - q * 44), smoke ? 8 : 4); } ctx.globalAlpha = 1;
      // how done it is
      pen.panel(60, 150, 200, 13, '#fbf8f0', '#1c1915'); pen.c('#ecd96f').rect(60 + 200 * 0.52, 151, 200 * 0.28, 11); pen.c('#b9553f').rect(60 + 200 * 0.8, 151, 39, 11);
      pen.c('#1c1915').rect(60 + 196 * hot, 145, 4, 23);
      big(me.r.idle, 24, 172 - me.h * 3 + (smoke > 2 ? -6 : 0), 3);
      if (end > 0 && (end -= dt) <= 0) done();
    },
    down(p) { if (inside(p, 90, 36, 140, 92)) tap(); },
    guide: () => (tries && !end && !pause && dir > 0 && heat > 0.42 && heat < 0.54 ? [{ x: 160, y: 88 }] : null),
    key(k) { if (act(k)) tap(); },
  };
}

function fold(done: () => void): Scene {
  const from: P[] = [{ x: 84, y: 60 }, { x: 236, y: 60 }, { x: 160, y: 140 }], to: P[] = [{ x: 140, y: 60 }, { x: 180, y: 60 }, { x: 160, y: 66 }];
  let step = 0, k = 0, grab: P | null = null, end = 0;
  const words = ['Now the right sleeve.', 'Now fold the bottom up.', ''];
  say('', 'Then laundry.');
  const next = () => { burst(to[step].x, to[step].y, pal.yellow, 14); hint(words[step]); step++; k = 0; grab = null; if (step === 3) { end = 1.8; say('You', 'Laundry: figured out.'); } else wake(true); };
  return {
    where: { You: [20, 126] },
    hint: 'Drag the left sleeve in.',
    draw(dt) {
      const me = outfit('laundry');
      ruled(); pen.panel(30, 24, 260, 132, pal.dark ? '#2b2721' : '#c9bda0', pal.line);
      const c = '#ecd96f', d = '#c4a43c', L = '#1c1915', up = step === 2 ? k : step > 2 ? 1 : 0, bot = 146 - up * 52;
      const sl = (s: number) => (step > s ? 1 : step === s ? k : 0);
      const lx = 112 - 34 * (1 - sl(0) * 2), rx = 208 + 34 * (1 - sl(1) * 2);
      if (lx < 112) pen.panel(lx, 44, 113 - lx, 32, c, L); if (rx > 208) pen.panel(207, 44, rx - 206, 32, c, L);
      pen.panel(112, 36, 96, bot - 36, c, L); pen.c(pal.dark ? '#2b2721' : '#c9bda0').rect(146, 36, 28, 5); pen.c(L).h(146, 174, 41);
      if (lx > 112) pen.panel(112, 44, lx - 111, 32, d, L); if (rx < 208) pen.panel(rx, 44, 209 - rx, 32, d, L);
      if (up) pen.panel(112, bot - Math.round(up * 52), 96, Math.round(up * 52), d, L);
      if (step < 3) { const h = grab ?? from[step], j = calm ? 0 : Math.round(Math.sin(t * 6) * 2); if (!grab) { pen.c(L).circle(h.x, h.y, 9 + j); pen.circle(h.x, h.y, 8 + j); } }
      big(me.r.idle, 4, 176 - me.h * 2 - (end ? Math.abs(Math.sin(t * 10)) * 8 : 0), 2);
      if (end > 0 && (end -= dt) <= 0) done();
    },
    down(p) { if (step < 3 && dist(p, from[step]) < 34) grab = p; },
    move(p) { if (!grab) return; const a = from[step], b = to[step], len = dist(a, b); k = Math.max(0, Math.min(1, ((p.x - grab.x) * (b.x - a.x) + (p.y - grab.y) * (b.y - a.y)) / (len * len))); if (k > 0.85) next(); },
    up() { if (grab) { grab = null; k = 0; hint('Keep holding, and fold it over.'); } },
    guide: () => (step < 3 ? Array.from({ length: 18 }, (_, i) => ({ x: from[step].x + ((to[step].x - from[step].x) * i) / 17, y: from[step].y + ((to[step].y - from[step].y) * i) / 17 })) : null),
    key(q) { if (act(q) && step < 3) next(); },
  };
}

function mirror(done: () => void): Scene {
  const m = { x: 92, y: 14, w: 136, h: 142 }, fog = document.createElement('canvas'); fog.width = m.w; fog.height = m.h;
  const f = fog.getContext('2d')!; f.fillStyle = '#c9cfd2'; f.fillRect(0, 0, m.w, m.h);
  for (let i = 0; i < 900; i++) { f.fillStyle = i % 2 ? '#dfe4e6' : '#b3bbbf'; f.fillRect(Math.floor(S.hash(i) * m.w), Math.floor(S.hash(i * 3.7) * m.h), 2, 1); }
  const cells = new Set<number>(); let last: P | null = null, won = 0, a = 1, row = 0;
  const NX = 9, NY = 9;
  const wipe = (p: P) => {
    if (won) return; f.globalCompositeOperation = 'destination-out'; f.fillStyle = '#000';
    const x = p.x - m.x, y = p.y - m.y; for (let j = -15; j <= 15; j++) { const w = Math.floor(Math.sqrt(225 - j * j)); f.fillRect(Math.round(x - w), Math.round(y + j), w * 2, 1); }
    for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) if (Math.hypot((i + 0.5) * (m.w / NX) - x, (j + 0.5) * (m.h / NY) - y) < 16) cells.add(i * 20 + j);
    if (cells.size > 20 && cells.size < 30) { say('', 'Working on myself. Living alone. Figuring it out.'); hint('Keep wiping.'); }
    if (cells.size > NX * NY * 0.68) { won = 0.01; hint(''); burst(160, 80, '#ecd96f', 60, 140); }
  };
  return {
    hint: 'Rub the steam off the mirror.',
    draw(dt) {
      const me = outfit('raider');
      if (won) { won += dt; a = Math.max(0, a - dt * 1.4); }
      paper(); pen.c(pal.faint); for (let y = 0; y < H; y += 16) { pen.h(0, W, y); for (let x = (y / 16) % 2 ? 12 : 0; x < W; x += 24) pen.v(x, y, y + 16); }
      for (let i = 0; i < 5; i++) { ctx.globalAlpha = 0.07; pen.c('#ecd96f').disc(160, 84, 80 + i * 12); } ctx.globalAlpha = 1;
      pen.panel(m.x - 7, m.y - 7, m.w + 14, m.h + 14, '#c98a3e', '#1c1915');
      ctx.save(); ctx.beginPath(); ctx.rect(m.x, m.y, m.w, m.h); ctx.clip();
      pen.c('#efe4c6').rect(m.x, m.y, m.w, m.h);
      if (won) for (let i = 0; i < 20; i++) { const q = (i / 20) * 6.283 + (calm ? 0 : t * 0.2); ctx.globalAlpha = 0.55; pen.tri(160, 84, 160 + Math.cos(q) * 160, 84 + Math.sin(q) * 160, 160 + Math.cos(q + 0.16) * 160, 84 + Math.sin(q + 0.16) * 160, '#ecd96f'); } ctx.globalAlpha = 1;
      big(me.r.idle, 160 - me.w * 3, m.y + m.h - me.h * 6 + 22, 6);
      ctx.globalAlpha = a; ctx.drawImage(fog, m.x, m.y); ctx.globalAlpha = 1; ctx.restore();
      if (won > 0.5) { pen.panel(m.x + 6, m.y + 6, m.w - 12, 18, '#ecd96f', '#1c1915'); bigText(pen.c('#1c1915'), 'THERE YOU ARE', 160, m.y + 10, 2, 'center', Math.ceil((won - 0.5) * 16)); }
      pen.c('#1c1915').box(m.x, m.y, m.w, m.h);
      pen.panel(60, 166, 200, 16, '#fbf8f0', '#1c1915');
      if (won > 3.2) done();
    },
    down(p) { last = p; wipe(p); },
    move(p) { if (!last) return; const n = Math.max(1, Math.ceil(dist(last, p) / 6)); for (let i = 1; i <= n; i++) wipe({ x: last.x + ((p.x - last.x) * i) / n, y: last.y + ((p.y - last.y) * i) / n }); last = p; },
    up() { last = null; },
    guide: () => (won ? null : Array.from({ length: 60 }, (_, i) => { const u = i / 59, z = (u * 5) % 2; return { x: 104 + (z < 1 ? z : 2 - z) * 112, y: 26 + u * 118 }; })),
    key(q) { if (act(q) || q.startsWith('Arrow')) { for (let x = 0; x < m.w; x += 8) wipe({ x: m.x + x, y: m.y + 10 + (row % 6) * 24 }); row++; } },
  };
}
export default [rice, fold, mirror, levelUp({ outfit: 'raider', word: 'THE SEQUEL', icon: 'star', label: 'Want a part in it?', line: 'Coming soon: product management, ideally in fintech.', skills: ['chip', 'controller', 'eye', 'rack'], crowd: ['prof', 'friend'], sign: 'START OVER' })];
