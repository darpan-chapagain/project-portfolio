// Chapter 1, Islington: the closed gate, sorting the day, spinning the clock back.
import { W, H, G, bigText, type Pal } from '../game/art';
import * as S from '../game/scenery';
import { range, terrace, himalaya, ocean, usa } from '../game/shots';
import * as A from '../game/art';
import { pen, ctx, pal, me, meTika, ppl, icons, back, backUp, planeImg, t, calm, keys, say, hint, tag, outfit, label, moveLabel, ringText, big, burst, stroke, pulse, straight, dist, wake, rattle, night, paper, ruled, stars, act, inside, levelUp, ui, type P, type Scene } from './core';
void [A, W, H, G, bigText, S, range, terrace, himalaya, ocean, usa];


function gate(done: () => void): Scene {
  let shut = 0;
  say('', 'Islington College, Kathmandu.');
  const go = () => { if (!shut) { shut = 0.01; rattle(0.3); hint(''); burst(160, 130, pal.yellow, 20); say('', 'Covid shut the campus. Class moved home.'); } };
  return {
    hint: 'Tap the door.',
    draw(dt) {
      const me = outfit(shut ? 'jacket+mask' : 'jacket');
      if (shut) shut += dt;
      paper();
      range(pen, pal, 96, 40, 3.1, 0, { snow: true, line: pal.faint, rock: pal.faint, fill: pal.bg });
      const w = S.BUILDING_W.college ?? 90;
      ctx.save(); ctx.translate(160 - w, 158 - G * 2); ctx.scale(2, 2);
      S.building(pen, pal, 'college', 0, 'ISLINGTON', shut ? 'CLOSED: COVID-19' : undefined, t, 0);
      ctx.restore();
      pen.c(pal.line).h(0, W, 158); pen.h(0, W, 159);
      const q = shut ? ppl.masked : ppl.student;
      big(q.r.idle, 14, 158 - 36, 2); big(q.l.idle, 282, 158 - 36, 2);
      big(me.l.idle, 236, 158 - me.h * 2 - (shut && shut < 0.4 ? 6 : 0), 2);
      if (shut > 3) done();
    },
    down(p) { if (inside(p, 60, 50, 200, 112)) go(); },
    guide: () => (shut ? null : [{ x: 160, y: 134 }]),
    key(k) { if (act(k)) go(); },
  };
}

function sortDay(done: () => void): Scene {
  const deck: [string, 0 | 1][] = [['Lecture at 10', 0], ['Client ticket', 1], ['Assignment', 0], ['Bug report', 1], ['Client call', 1], ['Exam', 0]];
  const home = { x: 160, y: 62 };
  let i = 0, x = home.x, y = home.y, off: P | null = null, bad = 0, end = 0, fly = 0, dir = 0;
  const piles = [0, 0];
  label('Class', 52, 20).className = 'oncard'; const cw = label('Client work', 262, 20); cw.className = 'oncard'; cw.style.color = '#fbf8f0';
  const card = label(deck[0][0], x, y); card.className = 'oncard';
  const drop = (side: 0 | 1) => {
    off = null;
    if (deck[i][1] === side) { fly = 0.25; dir = side ? 1 : -1; }
    else { bad = 0.3; x = home.x; y = home.y; hint(side ? 'That one is class. Drag it left.' : 'That one is for the client. Drag it right.'); wake(true); }
  };
  return {
    where: { You: [160, 88] },
    hint: 'Drag the card left, to Class.',
    draw(dt) {
      const me = outfit('home');
      bad = Math.max(0, bad - dt);
      if (fly > 0) {
        fly = Math.max(0, fly - dt); x += dir * dt * 520;
        if (fly <= 0) {
          const s = deck[i][1]; piles[s]++; burst(s ? 268 : 52, 100, pal.yellow, 14); i++;
          x = home.x; y = home.y;
          if (i < 6) { card.textContent = deck[i][0]; hint(i === 1 ? 'Now drag this one right, to Client work.' : i < 3 ? 'Class goes left. Client work goes right.' : ''); wake(i < 2); }
          else { card.textContent = ''; end = 1.7; say('You', 'Sleep? Later.'); hint(''); }
        }
      }
      // the day on the left, the night on the right
      pen.c('#f3e7b8').rect(0, 0, 160, H); pen.c('#2a2a36').rect(160, 0, 160, H);
      pen.c('#ecd96f').disc(104, 36, 11); pen.c('#1c1915').circle(104, 36, 11);
      pen.c('#fbf8f0').disc(206, 38, 9); pen.c('#2a2a36').disc(210, 35, 8);
      pen.c('#fbf8f0'); for (let q = 0; q < 24; q++) if (S.hash(q + Math.floor(t * 2)) > 0.2) pen.px(164 + S.hash(q * 3.3) * 152, S.hash(q * 9.1) * 90);
      for (let s = 0; s < 2; s++) {
        const cx = s ? 268 : 52;
        pen.panel(cx - 40, 120, 80, 5, '#c98a3e', '#1c1915'); pen.panel(cx - 34, 125, 5, 33, '#c98a3e', '#1c1915'); pen.panel(cx + 29, 125, 5, 33, '#c98a3e', '#1c1915');
        for (let q = 0; q < piles[s]; q++) pen.panel(cx - 24 + (q % 2) * 4, 111 - q * 9, 46, 9, '#fbf8f0', '#1c1915');
        if (!piles[s] || off) { pen.c(s ? '#fbf8f0' : '#1c1915').dashBox(cx - 32, 84, 64, 34); }
      }
      pen.c('#1c1915').rect(0, 158, W, 2); pen.c('#8f8570').rect(0, 160, W, 20);
      big(me.r.idle, 160 - me.w * 1.5, 158 - me.h * 3 + (bad ? 3 : 0), 3);
      if (i < 6) {
        const w = Math.round(bad > 0 ? Math.sin(t * 60) * 3 : 0);
        for (let q = Math.min(2, 5 - i); q > 0; q--) if (!off) pen.panel(home.x - 48 + q * 3, home.y - 14 + q * 3, 96, 28, '#fbf8f0', '#1c1915');
        pen.panel(x - 48 + w, y - 14, 96, 28, '#ecd96f', '#1c1915');
        moveLabel(card, x + w, y + 1);
      }
      if (end > 0 && (end -= dt) <= 0) done();
    },
    down(p) { if (i < 6 && !fly && inside(p, x - 54, y - 24, 108, 48)) off = { x: p.x - x, y: p.y - y }; },
    move(p) { if (off) { x = p.x - off.x; y = p.y - off.y; } },
    up() { if (!off) return; if (Math.abs(x - 160) < 34) { off = null; x = home.x; y = home.y; hint('Drag it further, to a desk.'); } else drop(x > 160 ? 1 : 0); },
    guide: () => (i < 6 && fly <= 0 ? Array.from({ length: 20 }, (_, q) => ({ x: 160 + (deck[i][1] ? 1 : -1) * q * 5.6, y: 66 + q * 1.6 })) : null),
    key(k) { if (i < 6 && fly <= 0) { if (k === 'ArrowLeft') drop(0); if (k === 'ArrowRight') drop(1); } },
  };
}

function clock(done: () => void): Scene {
  const c = { x: 160, y: 82 }, NEED = Math.PI * 5;
  let a = 0, last: number | null = null, won = 0, wrong = 0, said = 0;
  // the words live around the clock, because that is where people look
  const rings = ['Spin me back  \u2022  Spin me back  \u2022  Spin me back  \u2022  ', 'Class by day  \u2022  Client work by night  \u2022  ', 'Assignment due tomorrow  \u2022  Sleep? Later  \u2022  ', 'Nearly there  \u2022  Keep going  \u2022  Nearly there  \u2022  '];
  const ring = ringText(c.x, c.y, 63); ring.set(rings[0]);
  const jobs = [{ w: 'LECTURE', x: 46, y: 34, s: 3 }, { w: 'TICKETS', x: 274, y: 34, s: 3 }, { w: 'ASSIGNMENT', x: 272, y: 112, s: 2 }];
  const hit = [9, 9, 9];
  let swap = 1;
  const turn = (d: number) => {
    if (won) return;
    if (d < 0) { a -= d; wrong = 0; } else if ((wrong += d) > 1.2) { wrong = 0; hint('Other way. Spin it back.'); }
    const n = Math.floor((a / NEED) * 4);
    if (n > said && n <= 3) { said = n; hit[n - 1] = 0; swap = 0; rattle(0.12); burst(jobs[n - 1].x, jobs[n - 1].y, pal.yellow, 18); burst(c.x, c.y, pal.yellow, 12); }
    if (a >= NEED) { won = 0.01; last = null; hint(''); burst(c.x, c.y, pal.yellow, 60, 150); }
  };
  return {
    hint: '',
    draw(dt) {
      const me = outfit('home');
      if (won) won += dt;
      const day = won ? 1 : 0.5 + Math.cos(a) * 0.5;
      paper();
      ctx.globalAlpha = 0.6 * day; pen.c(pal.yellow).disc(Math.round(160 - Math.sin(a) * 130), Math.round(80 - Math.cos(a) * 60), 15); ctx.globalAlpha = 1;
      range(pen, pal, 150, 54, 5.2, 0, { snow: true, line: pal.mid, rock: pal.faint, fill: pal.bg });
      pen.c(pal.bg).rect(0, 150, W, 30);
      night(0.72 * (1 - day)); stars(1 - day * 1.6, 100);
      const cream = pal.dark || day < 0.55, ink = cream ? '#fbf8f0' : '#1c1915', edge = cream ? '#1c1915' : '#ece5d5';
      swap = Math.min(1, swap + dt * 2.5);
      // a ring of letters that turns with the hand, and flies off when the clock is beaten
      ring.set(rings[Math.min(3, Math.floor((a / NEED) * 4))]);
      ring.look((-a * 0.35 - (calm ? 0 : t * 0.12)) * 57.3, won ? 1 + won * 1.6 : 1.12 - swap * 0.12, won ? 1 - won * 2.6 : swap, ink, edge);
      jobs.forEach((j, i) => {
        hit[i] += dt; const did = i < said, w = (j.w.length * 4 - 1) * j.s, h = 5 * j.s;
        if (!did) { ctx.globalAlpha = 0.55; const sh = calm ? 0 : Math.round(Math.sin(t * 9 + i * 2)); bigText(pen.c(ink), j.w, j.x + sh, j.y, j.s, 'center'); ctx.globalAlpha = 1; return; }
        const k = Math.max(1, 1.9 - hit[i] * 5);
        ctx.save(); ctx.translate(j.x, j.y + h / 2); ctx.scale(k, k);
        pen.panel(-w / 2 - 4, -h / 2 - 4, w + 8, h + 8, '#ecd96f', '#1c1915'); bigText(pen.c('#1c1915'), j.w, 0, -h / 2, j.s, 'center');
        pen.panel(-23, h / 2 + 5, 46, 15, '#5f8a5a', '#1c1915'); bigText(pen.c('#fbf8f0'), 'DONE', 0, h / 2 + 8, 2, 'center'); ctx.restore();
      });
      const r = 55;
      pen.c('#1c1915').disc(c.x + 3, c.y + 4, r); pen.c('#fbf8f0').disc(c.x, c.y, r); pen.c('#1c1915').circle(c.x, c.y, r); pen.circle(c.x, c.y, r - 1); pen.circle(c.x, c.y, r - 4);
      for (let i = 0; i < 12; i++) { const q = (i / 12) * 6.283; pen.c('#1c1915').rect(c.x + Math.cos(q) * 46 - 1, c.y + Math.sin(q) * 46 - 1, i % 3 ? 2 : 4, i % 3 ? 2 : 4); }
      // its face: cross at first, beaten at the end
      pen.c('#1c1915'); const mood = won ? 0 : 1;
      pen.rect(c.x - 20, c.y - 18, 6, 6); pen.rect(c.x + 15, c.y - 18, 6, 6);
      if (mood) { pen.line(c.x - 24, c.y - 27, c.x - 11, c.y - 21); pen.line(c.x + 24, c.y - 27, c.x + 11, c.y - 21); }
      for (let x = -12; x <= 12; x++) pen.rect(c.x + x, c.y + 26 + (won ? -1 : 1) * Math.round((x * x) / 24), 1, 2);
      const h = -a - Math.PI / 2;
      pen.c('#5f7fa8'); for (let i = 0; i < 30; i++) pen.rect(c.x + Math.cos(-a / 6) * i - 1, c.y + Math.sin(-a / 6) * i - 1, 3, 3);
      pen.c('#b9553f'); for (let i = 0; i < 40; i++) pen.rect(c.x + Math.cos(h) * i - 1, c.y + Math.sin(h) * i - 1, 3, 3);
      pen.disc(Math.round(c.x + Math.cos(h) * 40), Math.round(c.y + Math.sin(h) * 40), 5);
      pen.c('#1c1915').disc(c.x, c.y, 4);
      // how much time you have won back
      pen.panel(60, 164, 200, 8, '#fbf8f0', '#1c1915'); pen.c('#ecd96f').rect(61, 165, 198 * Math.min(1, a / NEED), 6);
      const hop = won ? Math.abs(Math.sin(t * 9)) * 9 : 0;
      big(me.r.idle, 34, 160 - me.h * 2 - hop, 2);
      if (won) {
        const k = Math.max(1, 2.4 - won * 6);
        ctx.save(); ctx.translate(160, 82); ctx.scale(k, k);
        pen.c('#1c1915').rect(-133, -29, 270, 64); pen.panel(-136, -33, 270, 64, '#ecd96f', '#1c1915');
        bigText(pen.c('#1c1915'), 'TIME MANAGEMENT', 0, -26, 4, 'center'); bigText(pen, 'BEATEN!', 0, 1, 5, 'center'); ctx.restore();
      }
      if (won > 2.8) done();
    },
    down(p) { last = Math.atan2(p.y - c.y, p.x - c.x); },
    move(p) { if (last === null || dist(p, c) < 6) return; const n = Math.atan2(p.y - c.y, p.x - c.x); let d = n - last; if (d > Math.PI) d -= 6.283; if (d < -Math.PI) d += 6.283; last = n; turn(d); },
    up() { last = null; },
    guide: () => (won ? null : Array.from({ length: 34 }, (_, i) => { const q = -a - Math.PI / 2 - i * 0.16; return { x: c.x + Math.cos(q) * 42, y: c.y + Math.sin(q) * 42 }; })),
    key(k) { if (k === 'ArrowLeft' || act(k)) turn(-1); if (k === 'ArrowRight') turn(1.3); },
  };
}
export default [gate, sortDay, clock, levelUp({ outfit: 'gown', icon: 'diploma', label: 'First Class Honours', line: 'Ping from work: promoted to team lead.', skills: ['medal'], crowd: ['student', 'friend2'] })];
