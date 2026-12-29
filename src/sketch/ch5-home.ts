// Chapter 5, leaving home: the terrace, packing, the hugs, the flight.
import { W, H, G, bigText, type Pal } from '../game/art';
import * as S from '../game/scenery';
import { range, terrace, himalaya, ocean, usa } from '../game/shots';
import * as A from '../game/art';
import { pen, ctx, pal, me, meTika, ppl, icons, back, backUp, planeImg, t, calm, keys, say, hint, tag, outfit, label, moveLabel, big, burst, stroke, pulse, straight, dist, wake, rattle, night, paper, ruled, stars, act, inside, levelUp, ui, type P, type Scene } from './core';
void [A, W, H, G, bigText, S, range, terrace, himalaya, ocean, usa];


const HEART = ['.kk.kk.', 'krrkrrk', 'krrrrrk', 'krrrrrk', '.krrrk.', '..krk..', '...k...'];

function pack(done: () => void): Scene {
  const items = [{ n: 'Laptop', i: 'code', x: 40, y: 44 }, { n: 'Diploma', i: 'diploma', x: 112, y: 44 }, { n: 'Phone', i: 'phone', x: 40, y: 112 }, { n: 'Family photo', i: 'photo', x: 112, y: 112 }];
  const pos = items.map((q) => ({ x: q.x, y: q.y })), inn = new Set<number>(), box = { x: 176, y: 44, w: 124, h: 100 };
  const tags = items.map((q) => label(q.n, q.x, q.y + 26));
  let grab = -1, end = 0;
  say('', 'One suitcase.');
  const put = (i: number) => {
    inn.add(i); grab = -1; pos[i] = { x: 210 + (inn.size - 1) % 2 * 56, y: 72 + Math.floor((inn.size - 1) / 2) * 42 }; tags[i].textContent = ''; burst(pos[i].x, pos[i].y, pal.yellow, 14);
    if (inn.size === 1) hint('Pack the rest.');
    if (inn.size === 4) { end = 2; hint(''); say('', 'That can\'t be everything.'); }
  };
  const photo = (x: number, y: number) => { pen.panel(x - 14, y - 13, 28, 26, '#fbf8f0', '#1c1915'); pen.c('#86a3c7').rect(x - 11, y - 10, 22, 16); for (let i = 0; i < 4; i++) { pen.c('#c98f63').rect(x - 9 + i * 5, y - 5 + (i % 2) * 2, 3, 3); pen.c(['#b9553f', '#5f8a5a', '#ecd96f', '#5f7fa8'][i]).rect(x - 9 + i * 5, y - 2 + (i % 2) * 2, 3, 6); } };
  return {
    cap: [88, 14],
    hint: 'Drag your things into the suitcase.',
    draw(dt) {
      ruled();
      pen.panel(box.x, 10, box.w, 34, '#86392a', pal.line); pen.panel(box.x + 6, 15, box.w - 12, 24, '#a9503d', pal.line);
      pen.panel(box.x, box.y, box.w, box.h, '#b9553f', pal.line); pen.panel(box.x + 7, box.y + 7, box.w - 14, box.h - 14, '#efe4c6', pal.line);
      if (end && end < 1.1) { pen.panel(box.x, box.y, box.w, box.h, '#b9553f', pal.line); pen.c('#86392a').rect(box.x + 18, box.y + 1, 8, box.h - 2); pen.rect(box.x + box.w - 26, box.y + 1, 8, box.h - 2); pen.panel(box.x + 46, box.y - 9, 32, 10, '#86392a', pal.line); pen.c(pal.bg).rect(box.x - 1, 9, box.w + 2, 26); }
      else pos.forEach((q, i) => { if (items[i].i === 'photo') photo(q.x, q.y); else { const im = icons[items[i].i]; big(im, q.x - im.width * 1.5, q.y - im.height * 1.5, 3); } });
      if (end > 0 && (end -= dt) <= 0) done();
    },
    down(p) { grab = pos.findIndex((q, i) => !inn.has(i) && dist(p, q) < 30); if (grab >= 0) tags[grab].textContent = ''; },
    move(p) { if (grab >= 0) pos[grab] = { ...p }; },
    up(p) { if (grab < 0) return; if (p.x > box.x - 12) put(grab); else { pos[grab] = { x: items[grab].x, y: items[grab].y }; tags[grab].textContent = items[grab].n; grab = -1; hint('All the way into the suitcase.'); } },
    guide() { const i = items.findIndex((_, j) => !inn.has(j)); if (i < 0) return null; const a = items[i]; return Array.from({ length: 20 }, (_, j) => ({ x: a.x + ((236 - a.x) * j) / 19, y: a.y + ((92 - a.y) * j) / 19 })); },
    key(k) { if (act(k)) { const i = items.findIndex((_, j) => !inn.has(j)); if (i >= 0) put(i); } },
  };
}

function wishes(done: () => void): Scene {
  const st = [{ x: 196, y: 58 }, { x: 240, y: 66 }, { x: 288, y: 54 }], lines = ['Is this it?', 'I can do more.', 'I want to learn more.'];
  let n = 0, shoot = 0, dawn = 0, end = 0;
  say('', 'The last night on the terrace.');
  const wish = () => { if (n >= 3) return; burst(st[n].x, st[n].y, '#ecd96f', 20, 50); say('You', lines[n]); n++; hint(n === 3 ? '' : 'Tap the next star.'); if (n === 3) end = 0.01; };
  return {
    where: { You: [133, 92] },
    hint: 'Tap the bright star.',
    draw(dt) {
      if (end) { end += dt; if (end > 1.2) shoot = Math.min(1, shoot + dt / 1.1); if (end > 2.4) dawn = Math.min(1, dawn + dt / 2.6); }
      terrace(pen, pal, t, dawn, outfit('sweater').backUp, shoot);
      ctx.globalAlpha = 1 - dawn;
      st.forEach((q, i) => {
        if (i > n) return; const on = i < n, r = on ? 3 : 4 + Math.round(Math.abs(Math.sin(t * 4)) * 3);
        pen.c('#ecd96f').rect(q.x - 1, q.y - 1, 3, 3); pen.h(q.x - r, q.x + r, q.y); pen.v(q.x, q.y - r, q.y + r);
        if (i > 0 && on) { pen.c('#ecd96f').line(st[i - 1].x, st[i - 1].y, q.x, q.y); }
      });
      ctx.globalAlpha = 1;
      pen.c('#0d0c0a').rect(0, 0, W, 10); pen.rect(0, 170, W, 10);
      if (end > 5.6) done();
    },
    down(p) { if (n < 3 && dist(p, st[n]) < 28) wish(); },
    guide: () => (n < 3 ? [st[n]] : null),
    key(k) { if (act(k)) wish(); },
  };
}

/** Real crying: tears well up at both eyes, run down the face and drop. `top` is the top of the head. */
function tears(x: number, top: number, w: number, left: boolean, seed: number, eyes = 7) {
  for (const col of [7, 10]) {
    const ex = x + 2 * (left ? w - 1 - col : col), ey = top + 2 * (eyes + 1);
    pen.c('#7fb6ea').rect(ex, ey, 2, 5); pen.c('#d8ecfb').px(ex, ey);
    for (let d = 0; d < 2; d++) {
      const k = (t * 0.9 + seed * 0.37 + col * 0.13 + d * 0.5) % 1, fall = k * k * 30, out = k > 0.35 ? (k - 0.35) * (left ? -7 : 7) : 0;
      ctx.globalAlpha = k > 0.85 ? (1 - k) / 0.15 : 1;
      pen.c('#1c1915').rect(ex - 1 + out, ey + 3 + fall, 4, 6); pen.c('#7fb6ea').rect(ex + out, ey + 4 + fall, 2, 4); pen.c('#d8ecfb').px(ex + out, ey + 4 + fall);
      ctx.globalAlpha = 1;
    }
  }
}

function goodbye(done: () => void): Scene {
  const f = [
    { w: 'hajurbuwa', n: 'Hajurbuwa', x: 20, l: 'Our blessings go with you.' }, { w: 'hajuraama', n: 'Hajuraama', x: 66, l: 'Come, let me put your tika.' },
    { w: 'buwa', n: 'Buwa', x: 112, l: "Go. We're proud of you." }, { w: 'aama', n: 'Aama', x: 158, l: 'Eat on time. Call every day.' }, { w: 'bhai', n: 'Bhai', x: 206, l: 'Bring me something from America!' },
  ];
  const hugged = new Set<number>(); let on = -1, k = 0, end = 0, auto = false, mx = 268, tika = false;
  const heart = A.sprite(HEART, { ...pal, line: '#1c1915', red: '#d9795f' });
  f.forEach((q, i) => label(q.n, q.x + 14, i % 2 ? 174 : 166));
  say('', 'They all came out to say goodbye.');
  const start = (i: number) => { on = i; k = 0; say(f[i].n, f[i].l); };
  return {
    where: { Hajurbuwa: [34, 113], Hajuraama: [80, 113], Buwa: [126, 113], Aama: [172, 113], Bhai: [218, 125] }, hintAt: [160, 46],
    hint: 'Press and hold Bhai to hug him.',
    draw(dt) {
      if (on >= 0) {
        k += dt / 1.5;
        if (k > 0.5 && f[on].w === 'hajuraama') tika = true;
        if (k >= 1) { hugged.add(on); burst(f[on].x + 16, 96, '#d9795f', 14); on = -1; auto = false; hint(hugged.size === 5 ? '' : 'Hold someone else. Take your time.'); if (hugged.size === 5) { end = 3; say('', 'They cheered me out the door anyway.'); } }
      }
      paper(); range(pen, pal, 92, 40, 3.1, 0, { snow: true, line: pal.faint, rock: pal.faint, fill: pal.bg });
      ctx.save(); ctx.translate(96 - 63, 158 - G * 1.5); ctx.scale(1.5, 1.5); S.prop(pen, pal, 'familyhome', 0, t, 0, { lit: [1, 4], door: 1 }); ctx.restore();
      for (let i = 0; i < 5; i++) { ctx.globalAlpha = 0.06; pen.c(pal.yellow).disc(130, 120, 50 + i * 26); } ctx.globalAlpha = 1;
      pen.c(pal.line).h(0, W, 158); pen.h(0, W, 159);
      const want = on >= 0 ? f[on].x + (f[on].w === 'bhai' ? 18 : 21) : end ? 268 + (3 - end) * 10 : 268; mx += (want - mx) * Math.min(1, dt * 9);
      f.forEach((q, i) => {
        const s = ppl[q.w], hug = on === i && Math.abs(want - mx) < 6, wave = end > 0 ? Math.abs(Math.sin(t * 8 + i)) * 4 : 0;
        // the women of the house first, then everyone
        const sad = [3, 0, 2, 0, 1][i] <= hugged.size, sob = sad && !calm ? Math.round(Math.abs(Math.sin(t * 7 + i * 1.7)) * 2) : 0, top = 158 - s.h * 2 - wave + sob;
        big(s.r[hug ? 'hug' : sad ? 'cry' : 'idle'], q.x, top, 2);
        if (sad) tears(q.x, top, s.w, false, i, q.w === 'bhai' ? 6 : 7);
        if (hugged.has(i)) big(heart, q.x + 7, 96 - (q.w === 'bhai' ? -10 : 0) + Math.round(calm ? 0 : Math.sin(t * 3 + i) * 2), 2);
      });
      const m = outfit(tika ? 'jacket+tika+mala' : 'jacket'), close = on >= 0 && Math.abs(want - mx) < 6;
      const mySob = hugged.size && !calm ? Math.round(Math.abs(Math.sin(t * 7)) * 2) : 0;
      big(m[end ? 'r' : 'l'][close ? 'hug' : hugged.size ? 'cry' : 'idle'], mx, 158 - me.h * 2 + mySob, 2);
      if (hugged.size) tears(mx, 158 - me.h * 2 + mySob, me.w, !end, 9);
      if (on < 0) big(icons.suitcase, 294, 158 - 18, 2);
      if (on >= 0) { pen.panel(mx - 34, 155, 62, 7, '#fbf8f0', '#1c1915'); pen.c('#d9795f').rect(mx - 33, 156, 60 * Math.min(1, k), 5); }
      if (end > 0 && (end -= dt) <= 0) done();
    },
    down(p) { if (on >= 0 || end) return; const i = f.findIndex((q, j) => !hugged.has(j) && inside(p, q.x - 8, 100, 45, 72)); if (i >= 0) start(i); },
    up() { if (on >= 0 && !auto) { on = -1; hint('Hold on a little longer.'); wake(true); } },
    guide() { if (on >= 0 || end) return null; const i = [4, 3, 2, 1, 0].find((q) => !hugged.has(q)); if (i === undefined) return null; const q = { x: f[i].x + 14, y: 134 }; return [q, q, q]; },
    key(q) { if (act(q) && on < 0 && !end) { const i = [4, 3, 2, 1, 0].find((z) => !hugged.has(z)); if (i !== undefined) { auto = true; start(i); } } },
  };
}

/** A wall of cloud that sweeps in from the right, fills the frame at k = 0.5, and clears to the left. */
function cloudBank(k: number) {
  const len = W + 190, left = W + 50 - k * (W + len + 100);
  const layers: [number, string, number, number][] = pal.dark ? [[-26, '#4a5160', 0.75, 1.15], [0, '#6d7585', 1, 1], [22, '#8f97a6', 1, 0.82]] : [[-26, '#c3ccd8', 0.75, 1.15], [0, '#dfe5ec', 1, 1], [22, '#fbf8f0', 1, 0.82]];
  layers.forEach(([shift, col, alpha, size], n) => {
    const a = left + shift * 1.4, b = left + len - shift * 1.4;
    ctx.globalAlpha = alpha; pen.c(col);
    if (b > a) pen.rect(Math.max(-2, a), 0, Math.max(0, Math.min(W + 2, b) - Math.max(-2, a)), H);
    // puffs along both edges, breathing a little
    for (let i = 0; i < 9; i++) {
      const y = i * 23 - 4, wob = calm ? 0 : Math.sin(t * 3 + i * 1.7 + n) * 3;
      pen.disc(Math.round(a + S.hash(i * 3.1 + n) * 16 + wob), y, Math.round((17 + S.hash(i * 5.7 + n) * 15) * size));
      pen.disc(Math.round(b - S.hash(i * 7.3 + n) * 16 - wob), y, Math.round((17 + S.hash(i * 2.9 + n) * 15) * size));
    }
  });
  // streaks rushing past inside the cloud
  ctx.globalAlpha = Math.max(0, 1 - Math.abs(k - 0.5) * 4) * 0.8; pen.c(pal.dark ? '#c3ccd8' : '#a9b6c6');
  for (let i = 0; i < 16; i++) { const l = 20 + S.hash(i) * 46, x = W - ((t * (260 + S.hash(i * 3) * 240) + i * 71) % (W + 120)); pen.h(x, x + l, Math.round(14 + S.hash(i * 9.1) * 152)); }
  ctx.globalAlpha = 1;
}

function fly(done: () => void): Scene {
  const none = document.createElement('canvas'); none.width = none.height = 1;
  let part = 0, k = 0, wipe = 0, y = 90, want = 90, go = false, got = 0;
  const trail: P[] = [];
  let gold = Array.from({ length: 7 }, (_, i) => ({ x: 330 + i * 62, y: 60 + Math.sin(i * 1.4) * 34 + 20, on: true }));
  say('', 'Kathmandu to Ohio. 2025.');
  return {
    hint: 'Hold the plane and steer up and down.',
    draw(dt) {
      if (go && !(wipe > 0 && wipe < 0.5)) k = Math.min(1, k + dt / (part === 2 ? 5.2 : 4.8));
      if (wipe > 0) {
        const was = wipe; wipe = Math.min(1, wipe + dt / 2);
        // the scene changes while the cloud fills the frame
        if (was < 0.02) { hint(''); wake(); }
        if (was < 0.5 && wipe >= 0.5) {
          part++; k = 0; trail.length = 0; hint('');
          if (part === 1) gold = Array.from({ length: 6 }, (_, i) => ({ x: 400 + i * 62, y: 80 - Math.sin(i * 1.4) * 34, on: true }));
        }
        if (was < 0.72 && wipe >= 0.72 && part === 1) say('', 'Across the ocean.');
        if (wipe >= 1) wipe = 0;
      } else if (k >= 1) { if (part === 2) { go = false; done(); } else wipe = 0.001; }
      if (part === 0) himalaya(pen, pal, t, k, none); else if (part === 1) ocean(pen, pal, t, k, none); else usa(pen, pal, t, k, planeImg);
      if (part < 2) {
        y += (want - y) * Math.min(1, dt * 5); trail.push({ x: 0, y: y + 32 }); if (trail.length > 40) trail.shift();
        trail.forEach((q, i) => { if (i % 3) pen.c(pal.mid).rect(60 - (trail.length - i) * 1.6, q.y, 2, 1); });
        for (const q of gold) {
          if (go) q.x -= dt * 74; if (!q.on || q.x > W + 8) continue;
          const r = 4 + Math.round(Math.abs(Math.sin(t * 5 + q.x * 0.05)) * 2); pen.c(pal.line).disc(Math.round(q.x), Math.round(q.y), r + 1); pen.c('#ecd96f').disc(Math.round(q.x), Math.round(q.y), r);
          if (q.x > 60 && q.x < 178 && Math.abs(q.y - (y + 32)) < 22) { q.on = false; got++; burst(q.x, q.y, '#ecd96f', 16); tag(got === 1 ? '1 star' : `${got} stars`); }
        }
        const tilt = Math.max(-0.25, Math.min(0.25, (want - y) * 0.012));
        ctx.save(); ctx.translate(120, y + 30); ctx.rotate(tilt); ctx.imageSmoothingEnabled = false; ctx.drawImage(planeImg, -66, -30, 132, 60); ctx.restore();
      }
      if (wipe > 0) {
        cloudBank(wipe);
        // the plane, faint inside the cloud
        const ghost = Math.max(0, 1 - Math.abs(wipe - 0.5) * 3.4) * 0.5;
        if (ghost) { ctx.globalAlpha = ghost; ctx.imageSmoothingEnabled = false; ctx.drawImage(planeImg, 54, Math.round(y + (calm ? 0 : Math.sin(t * 9) * 1.5)), 132, 60); ctx.globalAlpha = 1; }
      }
      pen.c('#0d0c0a').rect(0, 0, W, 10); pen.rect(0, 170, W, 10);
    },
    down(p) { want = Math.max(0, Math.min(120, p.y - 30)); if (!go) { go = true; say('', 'Over the Himalayas.'); hint('Catch the stars.'); } },
    move(p) { if (go) want = Math.max(0, Math.min(120, p.y - 30)); },
    guide: () => (part > 1 || wipe || k > 0.7 ? null : Array.from({ length: 30 }, (_, i) => ({ x: 130, y: y + 30 + Math.sin((i / 29) * 6.283) * -34 }))),
    key(q) { if (!go) { go = true; say('', 'Over the Himalayas.'); hint('Catch the stars.'); } if (q === 'ArrowUp') want = Math.max(0, want - 24); if (q === 'ArrowDown') want = Math.min(120, want + 24); },
  };
}
export default [wishes, pack, goodbye, fly, levelUp({ outfit: 'jacket+tika+mala', icon: 'suitcase', label: 'Ohio', line: 'Leaving home was the hardest part.', skills: [], crowd: ['friend', 'friend2'] })];
