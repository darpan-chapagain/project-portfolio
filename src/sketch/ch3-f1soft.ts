// Chapter 3, F1Soft: 16 banks go live, 100,000 records move, the big switch.
import { W, H, G, bigText, type Pal } from '../game/art';
import * as S from '../game/scenery';
import { range, terrace, himalaya, ocean, usa } from '../game/shots';
import * as A from '../game/art';
import { pen, ctx, pal, me, meTika, ppl, icons, back, backUp, planeImg, t, calm, keys, say, hint, tag, outfit, label, moveLabel, big, burst, stroke, pulse, straight, dist, wake, rattle, night, paper, ruled, stars, act, inside, levelUp, ui, type P, type Scene } from './core';
void [A, W, H, G, bigText, S, range, terrace, himalaya, ocean, usa];


function banks(done: () => void): Scene {
  const at = (i: number): P => ({ x: 34 + (i % 4) * 46, y: 34 + Math.floor(i / 4) * 34 });
  const order = [5, 10, 3, 12, 0, 7, 9, 14, 2, 4, 15, 8, 1, 11, 6, 13];
  const live = new Set<number>(); let ready: number[] = [], next = 0, end = 0, nope = 0;
  const top = () => { while (ready.length < 3 && next < 16) ready.push(order[next++]); };
  top(); tag('0 of 16 banks live');
  say('Manager', "We need to hit our revenue target.");
  const put = (i: number) => {
    live.add(i); ready = ready.filter((q) => q !== i); top(); burst(at(i).x, at(i).y, pal.yellow, 14); tag(`${live.size} of 16 banks live`);
    if (live.size === 1) { say('You', "We'll get there. Team, let's go."); hint('Keep tapping the waving banks.'); }
    if (live.size === 8) { hint(''); }
    if (live.size === 12) say('You', 'On it.');
    if (live.size === 16) { end = 2.4; say('Manager', 'Revenue target hit: +$11,000.'); rattle(0.2); }
  };
  return {
    where: { Manager: [297, 48], You: [222, 112] },
    hint: 'Tap the bank that waves its phone.',
    draw(dt) {
      const me = outfit('office');
      nope = Math.max(0, nope - dt);
      ruled();
      for (let i = 0; i < 16; i++) {
        const q = at(i), r = ready.includes(i), on = live.has(i), j = r && !calm ? Math.round(Math.abs(Math.sin(t * 7 + i)) * 4) : 0;
        pen.panel(q.x - 14, q.y - 14 - j, 29, 29, on ? pal.green : r ? pal.yellow : pal.fill, r || on ? pal.line : pal.mid);
        ctx.globalAlpha = r || on ? 1 : 0.45; big(icons.bank, q.x - 10, q.y - 10 - j, 2); ctx.globalAlpha = 1;
        if (r) big(icons.phone, q.x + 7, q.y - 22 - j, 1);
      }
      ctx.save(); ctx.translate(-32, 158 - G); ctx.scale(1, 1); S.chart(pen, pal, 272, live.size / 16, live.size === 16 ? '+$11,000' : ''); ctx.restore();
      pen.c(pal.line).h(206, W, 158); pen.h(206, W, 159);
      const hop = end ? Math.abs(Math.sin(t * 12)) * 7 : 0;
      big(me.r.idle, 208, 158 - me.h * 2 - hop, 2); big(ppl.manager.l.idle, 286, 50, 2); pen.c(pal.line).h(280, 316, 86);
      if (end > 0 && (end -= dt) <= 0) done();
    },
    down(p) {
      const i = ready.find((q) => dist(p, at(q)) < 22);
      if (i !== undefined) put(i); else if (inside(p, 10, 10, 190, 150) && !nope && !end) { nope = 1; hint('Not that one yet. Look for the phone.'); }
    },
    guide: () => (ready.length ? [at(ready[0])] : null),
    key(k) { if (act(k) && ready.length) put(ready[0]); },
  };
}

function records(done: () => void): Scene {
  type R = { x: number; y: number; vy: number; vx: number; b: boolean };
  let list: R[] = [], x = 160, want = 160, got = 0, spawn = 0.5, end = 0, grab = false, n = 0, glow = 0;
  tag('0 of 100,000'); label('Old system', 160, 8).style.fontWeight = '700';
  say('', '100,000 records to move. Lose none.');
  return {
    where: { You: [160, 126] }, cap: [160, 58], hintAt: [160, 92],
    hint: 'Slide the database. Catch them all.',
    draw(dt) {
      ruled(); glow = Math.max(0, glow - dt);
      const src = 160 + Math.sin(t * 1.1) * 96;
      pen.c(pal.mid).h(20, 300, 18); pen.panel(src - 22, 16, 44, 22, pal.fill, pal.line); for (let i = 0; i < 3; i++) pen.c(pal.line).h(src - 16, src + 16, 21 + i * 6);
      if (!end && (spawn -= dt) <= 0 && list.length < 7) { spawn = 0.5; n++; list.push({ x: src, y: 40, vy: 34 + Math.min(40, n), vx: 0, b: false }); }
      x += (want - x) * Math.min(1, dt * 16);
      for (const r of list) {
        r.y += r.vy * dt; r.x += r.vx * dt; if (r.x < 16 || r.x > 304) r.vx *= -1;
        r.vy = Math.min(78, r.vy + 26 * dt);
        if (r.vy > 0 && r.y > 128 && r.y < 146 && Math.abs(r.x - x) < 30) {
          r.y = 999; got++; glow = 0.2; burst(x, 128, pal.yellow, 8); tag(`${(got * 5000).toLocaleString('en-US')} of 100,000`);
         
          if (got === 5) hint('');
          if (got === 20) { end = 1.8; list.forEach((q) => { q.y = 999; }); say('You', '100,000+ records moved. None lost.'); burst(x, 120, pal.yellow, 50, 130); hint(''); }
        } else if (r.y > 164 && r.y < 900) { r.y = 163; r.vy = -92; r.vx = (Math.random() - 0.5) * 50; r.b = true; say('', 'A miss just bounces back. Nothing gets lost.'); }
      }
      list = list.filter((r) => r.y < 900);
      for (const r of list) { pen.panel(r.x - 8, r.y - 9, 16, 19, r.b ? pal.yellow : pal.fill, pal.line); pen.c(pal.mid); for (let i = 0; i < 3; i++) pen.h(r.x - 5, r.x + 4 - i * 2, r.y - 5 + i * 4); }
      pen.c(pal.line).h(0, W, 170); pen.h(0, W, 171);
      const w = 27; pen.panel(x - w, 136, w * 2, 30, glow ? pal.yellow : pal.blue, pal.line); pen.c(pal.fill).rect(x - w + 1, 133, w * 2 - 2, 7); pen.c(pal.line).box(x - w, 132, w * 2, 8); pen.h(x - w, x + w, 150); pen.c(pal.fill).rect(x + 14, 143, 4, 3); pen.rect(x + 14, 156, 4, 3);
      if (end > 0 && (end -= dt) <= 0) done();
    },
    down(p) { grab = true; want = Math.max(28, Math.min(292, p.x)); }, move(p) { if (grab) want = Math.max(28, Math.min(292, p.x)); }, up() { grab = false; },
    guide() { const r = [...list].filter((q) => q.vy > 0).sort((a, b) => b.y - a.y)[0]; if (!r || end) return null; const to = r.x; return Array.from({ length: 16 }, (_, i) => ({ x: x + ((to - x) * i) / 15, y: 148 })); },
    key(k) { if (k === 'ArrowLeft') want = Math.max(28, want - 46); if (k === 'ArrowRight') want = Math.min(292, want + 46); if (act(k)) { const r = [...list].filter((q) => q.vy > 0).sort((a, b) => b.y - a.y)[0]; if (r) want = r.x; } },
  };
}

function lever(done: () => void): Scene {
  let k = 0, grab: number | null = null, base = 0, won = 0, auto = 0;
  say('Bank executive', 'We go live Friday. Right?');
  const b = Array.from({ length: 13 }, (_, i) => ({ x: 92 + i * 18, w: 16, h: 34 + Math.round(S.hash(i * 4.1) * 62) }));
  return {
    where: { 'Bank executive': [299, 136] }, cap: [180, 168],
    hint: 'Pull the lever down.',
    draw(dt) {
      if (won) { won += dt; k = Math.min(1, k + dt * 2); }
      if (auto > 0) { auto -= dt; k = Math.min(1, k + dt); }
      if (k > 0.93 && !won) { won = 0.01; grab = null; hint(''); say('', 'Zero data loss, zero rollbacks.'); rattle(0.5); burst(210, 70, pal.yellow, 70, 170); }
      paper(); range(pen, pal, 120, 50, 1.3, 0, { line: pal.faint, fill: pal.bg }); night(0.8); stars(1, 60);
      const lit = k * b.length;
      b.forEach((q, i) => {
        const on = i < lit;
        pen.panel(q.x, 150 - q.h, q.w, q.h, '#2b2721', on ? '#ecd96f' : '#5a554c');
        for (let y = 150 - q.h + 5; y < 146; y += 7) for (let x = q.x + 3; x < q.x + q.w - 3; x += 5) { pen.c(on && S.hash(x * 3 + y) > 0.18 ? '#ecd96f' : '#1c1915').rect(x, y, 3, 4); }
        if (on) { ctx.globalAlpha = 0.08; pen.c('#ecd96f').rect(q.x - 3, 150 - q.h - 8, q.w + 6, q.h + 8); ctx.globalAlpha = 1; }
      });
      pen.c('#3a342a').rect(0, 150, W, 30); pen.c('#efe4c6').h(0, W, 150);
      big(ppl.exec.l.idle, 288, 140, 2);
      // the switch
      pen.panel(22, 36, 44, 124, '#5a554c', '#efe4c6'); pen.c('#1c1915').rect(41, 48, 6, 98);
      const y = 52 + k * 86; pen.c('#b9b3a7').rect(42, Math.min(y, 98), 4, Math.abs(y - 98));
      pen.panel(30, y - 8, 28, 16, won ? '#8fb487' : '#d9795f', '#1c1915'); pen.c('#fbf8f0').h(34, 53, y - 4);
      if (won > 0.2) bigText(pen.c('#fbf8f0'), 'LIVE', 206, 14, 6, 'center', Math.ceil(won * 10));
      if (won > 2.8) done();
    },
    down(p) { if (!won && inside(p, 0, 20, 100, 150)) { grab = p.y; base = k; } },
    move(p) { if (grab !== null) k = Math.max(0, Math.min(1, base + (p.y - grab) / 86)); },
    up() { if (grab !== null) { grab = null; hint('Further. All the way down.'); } },
    guide: () => (won ? null : Array.from({ length: 20 }, (_, i) => ({ x: 44, y: 52 + k * 86 + (i / 19) * (1 - k) * 88 }))),
    key(q) { if (!won && (q === 'ArrowDown' || act(q))) auto = 0.4; },
  };
}
export default [banks, records, lever, levelUp({ outfit: 'office', icon: 'database', label: '100,000+ records moved', line: 'Mobile banking at 16 banks. Zero data loss.', skills: ['teams', 'phones', 'database'], crowd: ['manager', 'exec'] })];
