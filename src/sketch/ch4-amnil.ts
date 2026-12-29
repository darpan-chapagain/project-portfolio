// Chapter 4, AMNIL: leading the team on the rooftop, fitting six wishes into Friday, the queue.
import { W, H, G, bigText, type Pal } from '../game/art';
import * as S from '../game/scenery';
import { range, terrace, himalaya, ocean, usa } from '../game/shots';
import * as A from '../game/art';
import { pen, ctx, pal, me, meTika, ppl, icons, back, backUp, planeImg, t, calm, keys, say, hint, tag, outfit, label, moveLabel, big, burst, stroke, pulse, straight, dist, wake, rattle, night, paper, ruled, stars, act, inside, levelUp, ui, type P, type Scene } from './core';
void [A, W, H, G, bigText, S, range, terrace, himalaya, ocean, usa];


// The client wants everything by Friday. Only three things fit, so pick what people need.
function friday(done: () => void): Scene {
  const all = [
    { t: 'Dark mode', need: false, no: 'Nice. But not by Friday.' }, { t: 'Check the ID', need: true, no: '' }, { t: 'Confetti', need: false, no: 'Fun. Later.' },
    { t: 'Fill the form', need: true, no: '' }, { t: 'Open account', need: true, no: '' }, { t: 'Fun stickers', need: false, no: 'Nobody needs that to open an account.' },
  ];
  const home = (i: number): P => ({ x: 52 + (i % 2) * 90, y: 42 + Math.floor(i / 2) * 24 }), slot = (n: number): P => ({ x: 258, y: 61 + n * 24 });
  const pos = all.map((_, i) => home(i)), state: ('' | 'in' | 'later')[] = all.map(() => ''), tags = all.map((q, i) => { const e = label('', pos[i].x, pos[i].y); e.className = 'oncard'; return e; });
  const top = label('', 160, 15); top.className = 'strong';
  let s = 0, grab = -1, off: P = { x: 0, y: 0 }, n = 0, end = 0, sel = 0;
  say('Client', 'I want all six. By Friday!');
  const drop = (i: number) => {
    grab = -1;
    if (all[i].need) {
      state[i] = 'in'; pos[i] = slot(n++); burst(pos[i].x, pos[i].y, pal.yellow, 18); hint(n < 3 ? 'Good. What else do they need?' : '');
      if (n === 3) { end = 0.01; rattle(0.3); burst(258, 80, pal.yellow, 50, 140); all.forEach((q, j) => { if (!q.need) state[j] = 'later'; }); top.textContent = 'Three things that work beat six that don\'t.'; say('Client', 'It works!'); }
    } else { state[i] = 'later'; pos[i] = home(i); rattle(0.12); say('You', all[i].no); }
  };
  return {
    where: { Client: [28, 122], You: [160, 114] },
    hint: '',
    draw(dt) {
      const me = outfit('blazer');
      const was = s; s += dt; if (end) end += dt; ruled();
      if (was < 2.2 && s >= 2.2) { top.textContent = 'Only 3 fit. What do people need to open an account?'; hint('Drag it into the Friday box.'); say('', ''); wake(true); }
      // the Friday box, with room for three
      pen.c(pal.shade).rect(207, 31, 108, 98); pen.panel(204, 28, 108, 98, end ? '#8fb487' : pal.fill, pal.line); bigText(pen.c(end ? '#1c1915' : pal.line), end ? 'SHIPPED' : 'FRIDAY', 258, 34, 2, 'center');
      for (let i = n; i < 3; i++) pen.c(pal.mid).dashBox(slot(i).x - 46, slot(i).y - 10, 92, 21);
      all.forEach((q, i) => {
        const born = 0.5 + i * 0.22; if (s < born) return;
        if (s - dt < born) { burst(pos[i].x, pos[i].y, pal.yellow, 8); tags[i].textContent = q.t; }
        const p = pos[i], late = state[i] === 'later', lift = grab === i ? 2 : 0;
        if (lift) pen.c(pal.shade).rect(p.x - 40, p.y - 6, 86, 21);
        ctx.globalAlpha = late ? 0.45 : 1; pen.panel(p.x - 43, p.y - 10 - lift, 86, 21, late ? '#b9b3a7' : '#ecd96f', '#1c1915'); ctx.globalAlpha = 1;
        if (keys && sel === i && !state[i]) pen.c(pal.line).box(p.x - 45, p.y - 12, 90, 25);
        moveLabel(tags[i], p.x, p.y + 1 - lift); tags[i].style.opacity = late ? '0.55' : '1'; tags[i].style.textDecoration = late ? 'line-through' : '';
      });
      pen.c(pal.line).h(0, W, 160); pen.h(0, W, 161);
      const hop = end ? Math.abs(Math.sin(t * 9)) * 7 : 0, mad = !end && s < 2.2 && !calm ? Math.abs(Math.sin(t * 16)) * 3 : 0;
      big(ppl.exec.r.idle, 16, 124 - hop - mad, 2); big(me.r.idle, 146, 160 - me.h * 2 - hop, 2);
      ['intern', 'junior', 'intern2'].forEach((w, i) => big(ppl[w].l.idle, 218 + i * 30, 124 + (end ? -hop : 6), 2));
      pen.c(pal.bg).rect(0, 162, W, 18);
      if (end > 3.6) done();
    },
    down(p) { if (end || s < 2) return; grab = pos.findIndex((q, i) => !state[i] && inside(p, q.x - 45, q.y - 14, 90, 28)); if (grab >= 0) off = { x: p.x - pos[grab].x, y: p.y - pos[grab].y }; },
    move(p) { if (grab >= 0) pos[grab] = { x: p.x - off.x, y: p.y - off.y }; },
    up(p) { if (grab < 0) return; if (p.x > 192) drop(grab); else { pos[grab] = home(grab); grab = -1; } },
    guide() { if (end || s < 2.2) return null; const i = all.findIndex((q, j) => q.need && !state[j]); if (i < 0) return null; const a = home(i), b = slot(n); return Array.from({ length: 20 }, (_, j) => ({ x: a.x + ((b.x - a.x) * j) / 19, y: a.y + ((b.y - a.y) * j) / 19 })); },
    key(k) { const step = (d: number) => { do sel = (sel + d + 6) % 6; while (state[sel]); }; if (end || s < 2.2) return; if (state[sel]) step(1); if (k === 'ArrowRight' || k === 'ArrowDown') step(1); else if (k === 'ArrowLeft' || k === 'ArrowUp') step(-1); else if (act(k)) drop(sel); },
  };
}

function rooftop(done: () => void): Scene {
  const who = [
    { w: 'intern', n: 'Intern one', x: 34, q: 'How do I write a good ticket?', a: 'Start with the user.' },
    { w: 'junior', n: 'Junior one', x: 84, q: 'What goes in a sprint?', a: 'Less than you think.' },
    { w: 'intern2', n: 'Intern two', x: 214, q: 'Who do I ask first?', a: 'The people who use it.' },
    { w: 'junior2', n: 'Junior two', x: 264, q: 'What if I get it wrong?', a: 'Then we fix it together.' },
  ];
  const lit = new Set<number>(); let talk = 0, cur = -1, end = 0, glow = 0;
  say('Supervisor', 'I need you to lead this team.');
  const ask = (i: number) => { if (lit.has(i) || end) return; lit.add(i); cur = i; talk = 3; say(who[i].n, who[i].q); hint(''); burst(who[i].x + 12, 96, pal.yellow, 14); };
  return {
    where: { Supervisor: [118, 97], You: [160, 90], 'Intern one': [46, 96], 'Junior one': [96, 96], 'Intern two': [226, 96], 'Junior two': [276, 96] },
    hint: 'Someone has a question. Tap them.',
    draw(dt) {
      const me = outfit('blazer');
      if (talk > 0) { const was = talk; talk -= dt; if (was > 1.6 && talk <= 1.6) say('You', who[cur].a); if (talk <= 0) { if (lit.size === 4) { end = 1.8; say('You', "That's what I've learned. Your turn."); } else { hint('Who is next? Tap them.'); wake(true); } } }
      glow += (lit.size / 4 - glow) * Math.min(1, dt * 2.5);
      paper(); range(pen, pal, 118, 46, 3.1, 0, { snow: true, line: pal.mid, rock: pal.faint, fill: pal.bg });
      pen.c(pal.bg).rect(0, 118, W, 62); night(0.76 - glow * 0.12); stars(1, 70);
      // the string of bulbs: four light up with every answer
      for (let x = 0; x <= W; x += 2) { const y = 30 + Math.round(Math.sin((x / W) * Math.PI * 2) ** 2 * 16); pen.c('#b9b3a7').px(x, y);
        if (x % 20 === 10) { const n = Math.floor(x / 20), on = n % 4 < lit.size; if (on) { ctx.globalAlpha = 0.16; pen.c('#ecd96f').disc(x, y + 4, 11); ctx.globalAlpha = 1; } pen.c(on ? '#ecd96f' : '#5a554c').disc(x, y + 4, 2); } }
      ctx.globalAlpha = 0.18 * glow; pen.c('#ecd96f').disc(160, 150, 96); ctx.globalAlpha = 1;
      pen.c('#3a342a').rect(0, 160, W, 20); pen.c('#efe4c6').h(0, W, 160);
      big(me.r.idle, 160 - me.w * 1.5, 160 - me.h * 3, 3);
      big(ppl.supervisor.r.idle, 110, 124, 2);
      who.forEach((q, i) => {
        const f = q.x < 160 ? 'r' : 'l', on = lit.has(i), hop = !on && !calm && talk <= 0 ? Math.abs(Math.sin(t * 5 + i)) * 5 : end ? Math.abs(Math.sin(t * 9 + i)) * 6 : 0;
        big(ppl[q.w][f].idle, q.x, 160 - 36 - hop, 2);
        if (!on) { pen.panel(q.x + 4, 100 - hop, 15, 17, '#ecd96f', '#1c1915'); bigText(pen.c('#1c1915'), '?', q.x + 9, 104 - hop, 2); }
        else { pen.c('#ecd96f').disc(q.x + 11, 110, 5); pen.c('#b9b3a7').rect(q.x + 9, 115, 5, 4); }
      });
      if (end > 0 && (end -= dt) <= 0) done();
    },
    down(p) { if (talk > 0) { talk = talk > 1.6 ? 1.61 : 0.01; return; } const i = who.findIndex((q) => inside(p, q.x - 8, 88, 42, 78)); if (i >= 0) ask(i); },
    guide() { if (talk > 0 || end) return null; const i = who.findIndex((_, j) => !lit.has(j)); return i < 0 ? null : [{ x: who[i].x + 12, y: 136 }]; },
    key(k) { if (act(k)) { if (talk > 0) { talk = talk > 1.6 ? 1.61 : 0.01; return; } const i = who.findIndex((_, j) => !lit.has(j)); if (i >= 0) ask(i); } },
  };
}

function queue(done: () => void): Scene {
  const team = ['intern', 'junior', 'intern2', 'junior2'], desks = ['Form', 'ID check', 'Review', 'Open'];
  const dx = (i: number) => 58 + i * 72, home = (i: number): P => ({ x: 104 + i * 54, y: 152 });
  const at: (number | null)[] = [null, null, null, null], pos = team.map((_, i) => home(i));
  let grab = -1, end = 0, flow = 0;
  desks.forEach((d, i) => label(d, dx(i), 89).className = 'desk');
  tag('Account opening: 3 days');
  say('Customer', 'Three days to open an account?');
  const filled = () => at.filter((q) => q !== null).length;
  const seat = (m: number, d: number) => {
    at[d] = m; pos[m] = { x: dx(d), y: 62 }; burst(dx(d), 62, pal.yellow, 18); grab = -1;
    const f = filled();
    if (f === 1) hint('Good. Give every desk a person.');
    if (f === 2) { hint(''); say('You', "One desk each. We've got this."); }
    if (f === 4) { end = 3.2; tag('Under an hour'); say('Customer', 'Already done?'); rattle(0.2); }
    else tag('Account opening: faster');
  };
  const free = () => team.map((_, i) => i).filter((i) => !at.includes(i));
  return {
    where: { Customer: [16, 130], You: [54, 122] }, hintAt: [160, 46],
    hint: 'Drag a teammate up to a desk.',
    draw(dt) {
      const me = outfit('blazer');
      const f = filled(); flow += dt * (end ? 150 : 7 + f * 14); ruled();
      at.forEach((m, i) => { if (m === null) { pen.c(pal.mid).dashBox(dx(i) - 17, 34, 34, 42); } });
      pos.forEach((q, i) => { const s = at.includes(i); if (s) big(ppl[team[i]].r.idle, q.x - 12, 78 - 36 - (end && !calm ? Math.abs(Math.sin(t * 10 + i)) * 4 : 0), 2); });
      desks.forEach((_, i) => { const on = at[i] !== null; pen.panel(dx(i) - 26, 76, 52, 24, on ? pal.yellow : pal.fill, pal.line); });
      // the line of applications, crawling, then flying
      pen.panel(-2, 104, W + 4, 14, pal.fill, pal.line);
      for (let i = 0; i < 12; i++) { const x = ((flow + i * 30) % 360) - 20; pen.panel(x, 100, 13, 15, pal.fill, pal.line); pen.c(pal.mid).h(x + 3, x + 9, 105); pen.h(x + 3, x + 7, 109); }
      pen.c(pal.line).h(0, W, 170);
      pos.forEach((q, i) => { if (!at.includes(i)) big(ppl[team[i]].r[grab === i ? 'jump' : 'idle'], q.x - 12, q.y - 18, 2); });
      big(ppl.exec.r.idle, 4, 134, 2); big(me.r.idle, 40, 170 - me.h * 2, 2);
      if (end > 0 && (end -= dt) <= 0) done();
    },
    down(p) { const i = free().map((q) => ({ q, d: dist(p, pos[q]) })).sort((a, b) => a.d - b.d)[0]; if (i && i.d < 27) grab = i.q; },
    move(p) { if (grab >= 0) pos[grab] = { ...p }; },
    up(p) { if (grab < 0) return; const d = at.findIndex((q, i) => q === null && Math.abs(p.x - dx(i)) < 36 && p.y < 108); if (d >= 0) seat(grab, d); else { pos[grab] = home(grab); grab = -1; hint('Drop them on an empty desk.'); wake(true); } },
    guide() { const m = free()[0], d = at.indexOf(null); if (m === undefined || d < 0) return null; const a = home(m); return Array.from({ length: 20 }, (_, i) => ({ x: a.x + ((dx(d) - a.x) * i) / 19, y: a.y + ((58 - a.y) * i) / 19 })); },
    key(k) { if (act(k)) { const m = free()[0], d = at.indexOf(null); if (m !== undefined && d >= 0) seat(m, d); } },
  };
}
export default [rooftop, friday, queue, levelUp({ outfit: 'blazer', icon: 'clock', label: 'Senior', line: 'Account opening: 3 days, down to under an hour.', skills: ['bank', 'idcheck', 'mentor'], crowd: ['intern', 'junior2'] })];
