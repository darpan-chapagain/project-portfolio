// The page side of the side-scroller: input, the clock, and the words over the picture.
import { ALL_SKILLS, CAST, LEVELS } from './levels';
import { noKeys, World, type Keys } from './world';
import { View } from './draw';

const root = document.querySelector('.run') as HTMLElement, $ = <T extends HTMLElement>(s: string) => root.querySelector(s) as T;
const canvas = $<HTMLCanvasElement>('canvas'), view = new View(canvas), SKILLS = ALL_SKILLS.length, coarse = matchMedia('(pointer: coarse)').matches;
let w = new World(), on = false, paused = false, auto = false;
const keys: Keys = noKeys(), mouse = { on: false, x: 0, y: 0, jump: false };
/** Presses not yet seen by the game, so a tap shorter than a frame still counts. */
let dash = false; const quick = { jump: false, hit: false };
new MutationObserver(() => view.theme()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

const el = { name: $('[data-name]'), tag: $('[data-tag]'), stars: $('[data-stars]'), skills: $('[data-skills]'), bub: $('[data-bub]'), toast: $('[data-toast]'), banner: $('[data-banner]'), start: $('[data-start]'), end: $('[data-end]'), pause: $('[data-pause]'), boss: $('[data-boss]'), card: $('[data-card]'), skip: $('[data-skip]') };
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; let full = false, saved = 0;
// your place is kept in this browser, so you can close the page and carry on
type Save = { n: number; stars: number; skills: string[]; cards: number[]; time: number; full: boolean };
const load = (): Save | null => { try { const s = JSON.parse(localStorage.getItem('run-save') ?? 'null'); return s && s.n > 0 && s.n < LEVELS.length && Array.isArray(s.skills) && Array.isArray(s.cards) ? s : null; } catch { return null; } };
const keep = (s: Save | null) => { try { if (s) localStorage.setItem('run-save', JSON.stringify(s)); else localStorage.removeItem('run-save'); } catch {} };
const set = (e: HTMLElement, s: string) => { if (e.textContent !== s) e.textContent = s; };
const show = (e: HTMLElement, v: boolean) => { if (e.hidden === v) e.hidden = !v; };

function words() {
  if (on && w.n !== saved) { saved = w.n; if (w.n) keep({ n: w.n, stars: w.stars, skills: w.skills, cards: w.cards, time: w.time, full }); }
  set(el.name, `${w.n + 1}. ${w.lv.name}`); set(el.stars, String(w.stars)); set(el.skills, `${w.skills.length}/${SKILLS}`);
  set(el.tag, w.tag); show(el.tag, !!w.tag && w.mode === 'run' && !w.bossOn);
  set(el.boss, w.lv.boss?.name ?? ''); show(el.boss, w.bossOn && !w.boss?.dead);
  set(el.toast, w.toast); show(el.toast, w.toastT > 0 && on);
  const b = el.banner; show(b, !!w.banner && w.mode === 'pole'); if (w.banner) { set(b.children[0] as HTMLElement, w.banner); set(b.children[1] as HTMLElement, w.bannerSub); }
  show(el.card, on && w.mode === 'run' && w.t < 1.9); set(el.card.children[0] as HTMLElement, w.lv.name); set(el.card.children[1] as HTMLElement, w.lv.when); show(el.skip, on && w.mode === 'scene');
  const said = w.talk, away = said && !said.me && !said.fix && Math.abs(said.x - w.cam - 160) > 185, t = away ? null : said, p = el.bub.firstElementChild as HTMLElement; show(el.bub, !!t && (w.mode === 'run' || w.mode === 'scene'));
  if (t) {
    const name = CAST[t.who]?.[0] ?? ''; if (p.dataset.l !== name + t.line) { p.dataset.l = name + t.line; p.replaceChildren(); if (name) { const b = document.createElement('b'); b.textContent = name; p.append(b); } p.append(t.line); } const sx = t.fix ? t.x : (t.me ? w.p.x : t.x) - w.cam, sy = t.me ? w.p.y - 26 : t.y, wide = canvas.clientWidth, x = (Math.max(6, Math.min(314, sx)) / 320) * wide;
    el.bub.style.left = `${x}px`; el.bub.style.top = `${(Math.max(40, sy) / 180) * canvas.clientHeight}px`;
    const q = p.offsetWidth; p.style.left = `${Math.max(5, Math.min(wide - q - 5, x - q / 2)) - x}px`;
  }
  if (w.mode === 'end' && el.end.hidden) { show(el.end, true); on = false; root.classList.remove('playing'); let time = '';
    if (full) { let best = 0; try { best = Number(localStorage.getItem('run-best')) || 0; if (!best || w.time < best) localStorage.setItem('run-best', String(w.time)); } catch {} time = ` Time ${mmss(w.time)}.${best ? (w.time < best ? ' New best!' : ` Best ${mmss(best)}.`) : ''}`; }
    set($('[data-final]'), `${w.stars} stars. ${w.skills.length} of ${SKILLS} skills. ${w.cards.length} of ${LEVELS.length} postcards.${time}`); keep(null); sheet(); $('[data-again]').focus({ preventScroll: true }); }
}

// on a phone sprint is a switch, so the same thumb can jump and throw
const setDash = (v: boolean) => { dash = v; $('[data-dash]').setAttribute('aria-pressed', String(v)); };
/** What you found, and which level the rest are hiding in. */
function sheet() {
  const box = $('[data-got]'); box.replaceChildren(); if (coarse) $('.screen').after(box);
  ALL_SKILLS.forEach((s, i) => { const li = document.createElement('li'), has = w.skills.includes(s.name); li.className = has ? '' : 'no'; li.append(view.chip('skill', i), has ? s.name : `Level ${s.n + 1}`); if (!has) li.setAttribute('aria-label', `Missed a skill in level ${s.n + 1}`); box.append(li); });
  LEVELS.forEach((_, i) => { const li = document.createElement('li'); li.className = w.cards.includes(i) ? 'pc' : 'pc no'; li.title = `Postcard, level ${i + 1}`; li.append(view.chip('card', i)); box.append(li); });
}
function begin(n: number, from: Save | null = null) {
  const old = w; w = new World(); full = from ? from.full : !n; saved = n; $('[data-got]').replaceChildren();
  if (from) Object.assign(w, { stars: from.stars, skills: from.skills, cards: from.cards, time: from.time }); else if (n) Object.assign(w, { stars: old.stars, skills: old.skills, cards: old.cards });
  w.load(n); on = true; paused = false; setDash(false); root.classList.add('playing'); show(el.start, false); show(el.end, false); show(el.pause, false); quick.jump = quick.hit = false; canvas.focus({ preventScroll: true }); }
const pause = (v: boolean) => { if (!on) return; paused = v; show(el.pause, v); if (!v) canvas.focus({ preventScroll: true }); Object.assign(keys, noKeys()); };

const MAP: Record<string, keyof Keys> = { ArrowLeft: 'left', a: 'left', ArrowRight: 'right', d: 'right', ArrowDown: 'down', s: 'down', f: 'hit', x: 'hit', Shift: 'sprint' };
const key = (e: KeyboardEvent, v: boolean) => {
  if (!on || e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (k === 'Escape' || k === 'p') { if (v && !e.repeat) pause(!paused); return; }
  if (paused) return;
  if (k === ' ' || k === 'ArrowUp' || k === 'w') { keys.jump = keys.up = v; if (v && !e.repeat) quick.jump = true; e.preventDefault(); } else if (MAP[k]) { keys[MAP[k]] = v; if (v && MAP[k] === 'hit') quick.hit = true; e.preventDefault(); }
};
addEventListener('keydown', (e) => key(e, true)); addEventListener('keyup', (e) => key(e, false));
addEventListener('blur', () => { Object.assign(keys, noKeys()); mouse.on = false; });
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); });

// mouse: hold where you want to run, press above him to jump, press an enemy to throw. A tap on the picture jumps.
const at = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mouse.x = ((e.clientX - r.left) / r.width) * 320; mouse.y = ((e.clientY - r.top) / r.height) * 180; };
canvas.addEventListener('pointerdown', (e) => {
  if (!on || paused) return; e.preventDefault(); canvas.focus({ preventScroll: true }); at(e); try { canvas.setPointerCapture(e.pointerId); } catch {}
  if (e.pointerType !== 'mouse') { keys.jump = keys.up = quick.jump = true; return; }
  mouse.on = true; mouse.jump = mouse.y < w.p.y - 30;
  if (w.ents.some((q) => q.k === 'foe' && !q.dead && Math.hypot(q.x - w.cam - mouse.x, q.y - 7 - mouse.y) < 18) || (w.bossOn && w.bossParts().some((q) => Math.abs(q.x - w.cam - mouse.x) < q.w / 2 + 6 && mouse.y > q.y - q.h - 6))) { w.p.face = mouse.x > w.p.x - w.cam ? 1 : -1; keys.hit = true; mouse.jump = false; setTimeout(() => { keys.hit = false; }, 60); }
});
canvas.addEventListener('pointermove', (e) => { if (mouse.on) at(e); });
for (const ev of ['pointerup', 'pointercancel'] as const) canvas.addEventListener(ev, () => { mouse.on = mouse.jump = false; keys.jump = keys.up = false; });

// thumbs: one pad for left and right (slide between them), and two buttons
const pad = $('[data-pad]'), press = (e: PointerEvent) => { const r = pad.getBoundingClientRect(), l = e.clientX < r.left + r.width / 2; keys.left = l; keys.right = !l; pad.dataset.on = l ? 'l' : 'r'; };
pad.addEventListener('pointerdown', (e) => { e.preventDefault(); pad.setPointerCapture(e.pointerId); press(e); }); pad.addEventListener('pointermove', (e) => { if (pad.dataset.on) press(e); });
for (const ev of ['pointerup', 'pointercancel'] as const) pad.addEventListener(ev, () => { keys.left = keys.right = false; pad.dataset.on = ''; });
for (const [sel, ks] of [['[data-jump]', ['jump', 'up']], ['[data-hit]', ['hit']]] as [string, (keyof Keys)[]][]) { const b = $(sel); b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.setPointerCapture(e.pointerId); ks.forEach((k) => { keys[k] = true; if (k === 'jump' || k === 'hit') quick[k] = true; }); }); for (const ev of ['pointerup', 'pointercancel'] as const) b.addEventListener(ev, () => ks.forEach((k) => { keys[k] = false; })); }
$('[data-dash]').addEventListener('pointerdown', (e) => { e.preventDefault(); setDash(!dash); });
$('[data-dash]').addEventListener('click', (e) => { if (!e.detail) setDash(!dash); });
root.addEventListener('contextmenu', (e) => { if ((e.target as HTMLElement).closest('.pads, canvas')) e.preventDefault(); });

LEVELS.forEach((l, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = `${i + 1}`; b.setAttribute('aria-label', `Level ${i + 1}, ${l().name}`); b.title = l().name; b.addEventListener('click', () => begin(i)); $('[data-levels]').append(b); });
const place = load(), cont = $('[data-continue]'); if (place) { cont.hidden = false; cont.textContent = `Continue: ${LEVELS[place.n]().name}`; cont.addEventListener('click', () => begin(place.n, place)); }
const fs = $('[data-full]'); if (!document.fullscreenEnabled || coarse) fs.hidden = true; else fs.addEventListener('click', () => { (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen()).catch(() => {}); canvas.focus({ preventScroll: true }); });
$('[data-begin]').addEventListener('click', () => begin(0)); $('[data-again]').addEventListener('click', () => begin(0)); $('[data-resume]').addEventListener('click', () => pause(false)); $('[data-stop]').addEventListener('click', () => pause(true)); el.skip.addEventListener('click', () => { w.skip(); canvas.focus({ preventScroll: true }); });

// a game controller works too: stick or pad to move, A to jump, B to throw, X or a trigger to sprint
function pad2(k: Keys): Keys {
  let g: Gamepad | null | undefined; try { g = navigator.getGamepads?.().find((q) => q?.connected && q.mapping === 'standard'); } catch {} if (!g) return k;
  const b = (i: number) => !!g!.buttons[i]?.pressed, x = g.axes[0] ?? 0, y = g.axes[1] ?? 0;
  return { left: k.left || b(14) || x < -0.35, right: k.right || b(15) || x > 0.35, up: k.up || b(12) || y < -0.5, down: k.down || b(13) || y > 0.5, jump: k.jump || b(0), hit: k.hit || b(1), sprint: k.sprint || b(2) || b(7) };
}

let last = performance.now(), acc = 0;
function frame(now: number) {
  requestAnimationFrame(frame); const dt = Math.min(0.05, (now - last) / 1000); last = now; if (paused) return;
  if (on) {
    acc += dt; const held = auto || acc < 1 / 120 ? keys : pad2(keys);
    while (acc >= 1 / 120) { acc -= 1 / 120; let k = held; if (auto) k = w.bot(); else if (mouse.on) { const px = w.mode === 'fly' ? 0 : w.p.x - w.cam; k = { ...held, sprint: held.sprint || Math.abs(mouse.x - px) > 120, right: mouse.x > px + 9, left: w.mode !== 'fly' && mouse.x < px - 9, jump: w.mode === 'fly' ? mouse.y < w.fly.y - 5 : mouse.jump, down: w.mode === 'fly' && mouse.y > w.fly.y + 5 }; } if (!auto && dash) k = { ...k, sprint: true }; if (!auto && (quick.jump || quick.hit)) { k = { ...k, jump: k.jump || quick.jump, hit: k.hit || quick.hit }; quick.jump = quick.hit = false; } w.step(1 / 120, k); }
  } else w.clock += dt;
  view.render(w); words();
}
requestAnimationFrame(frame);
if (new URLSearchParams(location.search).has('debug')) (window as any).__run = { begin, auto: (v: boolean) => { auto = v; }, world: () => w, levels: LEVELS.length, sim: (n: number, max = 120) => { const q = new World(); q.load(n); let s = 0; while (s < max && q.n === n && q.mode !== 'end') { q.step(1 / 120, q.bot()); s += 1 / 120; } return { clear: q.n > n || q.mode === 'end', s: Math.round(s) }; } };
