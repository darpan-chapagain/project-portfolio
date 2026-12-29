// The sketchbook's engine: canvas, pencil helpers, the guiding hand, scenes and page turns.
// Every chapter file exports scenes; main.ts puts them in order. The markup is in pages/play/sketchbook.astro.
import { W, H, G, Pen, readPal, makePerson, heroSprite, iconSprites, sprite, bigText, type Pal } from '../game/art';
import { wear } from './wardrobe';
import { DIPLOMA, suitcase } from '../game/art';
import * as S from '../game/scenery';

export type P = { x: number; y: number };
export type Scene = {
  hint: string;
  draw(dt: number): void;
  down?(p: P): void;
  move?(p: P): void;
  up?(p: P): void;
  key?(k: string): void;
  /** What the guiding hand should show right now: one point is a tap, more is a drag. */
  guide?(): P[] | null;
  /** Where each speaker's bubble points, in game pixels. Someone not listed speaks as a caption. */
  where?: Record<string, [number, number]>;
  /** Centre of the caption (default: top) and of the instruction (default: bottom). */
  cap?: [number, number];
  hintAt?: [number, number];
};

export const $ = <T extends HTMLElement>(s: string) => document.querySelector(`.sketch ${s}`) as T;
export const canvas = $<HTMLCanvasElement>('#stage');
export const ctx = canvas.getContext('2d')!;
export const pen = new Pen(ctx);
export const ui = { labels: $('#labels'), who: $('#who'), line: $('#line'), bub: $('#bub'), cap: $('#cap'), hint: $('#hint'), tag: $('#tag'), skip: $<HTMLButtonElement>('#skip') };
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

export let pal: Pal, me: any, ppl: Record<string, any>, icons: Record<string, HTMLCanvasElement>, back: HTMLCanvasElement, backUp: HTMLCanvasElement, meTika: any, planeImg: HTMLCanvasElement;
export function loadArt() {
  pal = readPal();
  me = makePerson('me', pal);
  ppl = Object.fromEntries(['seller', 'seller2', 'seller3', 'dev', 'student', 'manager', 'exec', 'intern', 'intern2', 'junior', 'junior2', 'aama', 'buwa', 'bhai', 'hajuraama', 'hajurbuwa', 'prof', 'friend', 'friend2', 'supervisor'].map((k) => [k, makePerson(k, pal)]));
  icons = iconSprites(pal);
  back = heroSprite('me', 'back', pal)!;
  backUp = heroSprite('me', 'backUp', pal)!;
  meTika = makePerson('me', pal, { tika: true });
  ppl.masked = makePerson('student', pal, { mask: true });
  icons.diploma = sprite(DIPLOMA, pal);
  icons.suitcase = suitcase(pal);
  planeImg = document.createElement('canvas'); planeImg.width = 66; planeImg.height = 30;
  S.plane(new Pen(planeImg.getContext('2d')!), pal, 2, 24, false, 0);
}
loadArt();
new MutationObserver(loadArt).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

// ------------------------------------------------------------ helpers
export let t = 0, shake = 0;
export const dist = (a: P, b: P) => Math.hypot(a.x - b.x, a.y - b.y);
let talk = { who: '', line: '', left: 0 };
/** Someone speaks. It shows on the drawing: a bubble over them, or a caption when nobody is named. */
export const say = (who: string, line: string) => { ui.who.textContent = who; ui.line.textContent = line; talk = { who, line, left: line ? 2.6 + line.length * 0.05 : 0 }; };
const pct = (v: number, of: number) => `${(v / of) * 100}%`;
function speech(dt: number) {
  talk.left = Math.max(0, talk.left - dt);
  const spot = scene?.where?.[talk.who], on = talk.left > 0;
  ui.bub.hidden = !(on && spot); ui.cap.hidden = !(on && !spot);
  if (on && spot) {
    const region = talk.who.startsWith('Seller, ') ? talk.who.slice(8) : '';
    const html = ui.bub.firstElementChild as HTMLElement;
    if (html.dataset.l !== talk.who + talk.line) { html.dataset.l = talk.who + talk.line; html.replaceChildren(); if (region) { const n = document.createElement('b'); n.textContent = region; html.append(n); } html.append(talk.line); ui.bub.classList.remove('pop'); void ui.bub.offsetWidth; ui.bub.classList.add('pop'); }
    ui.bub.style.left = pct(spot[0], W); ui.bub.style.bottom = pct(H - spot[1], H);
    // keep the bubble on the page while its tail stays on the speaker
    const w = html.offsetWidth, full = canvas.clientWidth, x = (spot[0] / W) * full;
    html.style.left = `${Math.max(6, Math.min(full - w - 6, x - w / 2)) - x}px`;
  } else if (on) {
    ui.cap.textContent = talk.line; const c = scene?.cap; ui.cap.style.left = pct(c?.[0] ?? 160, W); ui.cap.style.top = c ? pct(c[1], H) : '4px'; ui.cap.classList.toggle('mid', !!c);
  }
  const h = scene?.hintAt; ui.hint.style.left = pct(h?.[0] ?? 160, W); ui.hint.style.top = h ? pct(h[1], H) : ''; ui.hint.classList.toggle('mid', !!h);
}
export const hint = (s: string) => { ui.hint.textContent = s; ui.hint.classList.toggle('on', !!s); };
export const tag = (s: string) => { ui.tag.textContent = s; ui.tag.hidden = !s; ui.tag.classList.remove('pop'); void ui.tag.offsetWidth; ui.tag.classList.add('pop'); };
export function label(text: string, x: number, y: number) {
  const el = document.createElement('span');
  el.textContent = text;
  el.style.left = `${(x / W) * 100}%`;
  el.style.top = `${(y / H) * 100}%`;
  ui.labels.append(el);
  return el;
}
/** Real type on a circle, laid over the drawing. Sharp at any size, and it can spin. */
export function ringText(cx: number, cy: number, rad: number) {
  const ns = 'http://www.w3.org/2000/svg', mk = (n: string, at: Record<string, string | number>) => { const e = document.createElementNS(ns, n); Object.entries(at).forEach(([k, v]) => e.setAttribute(k, String(v))); return e; };
  const svg = mk('svg', { viewBox: `0 0 ${W} ${H}`, class: 'ring' }), text = mk('text', {}), on = mk('textPath', { href: '#ringpath' });
  svg.append(mk('path', { id: 'ringpath', fill: 'none', d: `M${cx} ${cy - rad}a${rad} ${rad} 0 1 1 -0.01 0` }), text); text.append(on);
  ui.labels.append(svg);
  let now = '';
  return {
    set(s: string) { if (s !== now) { now = s; on.textContent = s.replace(/ /g, '\u00a0'); on.setAttribute('textLength', String(2 * Math.PI * rad - 1)); } },
    look(deg: number, size: number, alpha: number, ink: string, edge: string) {
      text.setAttribute('transform', `translate(${cx} ${cy}) rotate(${deg.toFixed(2)}) scale(${size.toFixed(3)}) translate(${-cx} ${-cy})`);
      text.setAttribute('style', `opacity:${Math.max(0, Math.min(1, alpha)).toFixed(2)};fill:${ink};stroke:${edge}`);
    },
  };
}
export function big(img: HTMLCanvasElement, x: number, y: number, s: number) {
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(img, Math.round(x), Math.round(y), img.width * s, img.height * s);
}
export type Bit = { x: number; y: number; vx: number; vy: number; life: number; col: string };
export let bits: Bit[] = [];
export function burst(x: number, y: number, col: string, n: number, v = 60) {
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = v * (0.3 + Math.random()); bits.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 20, life: 0.4 + Math.random() * 0.5, col }); }
}
/** A pencil stroke: two pixels thick, with a little wobble. */
export function stroke(pts: P[], col: string, thick = true) {
  pen.c(col);
  const b = calm ? 0 : Math.floor(t * 5) % 3;
  for (let i = 1; i < pts.length; i++) {
    const w = S.wob(i, b);
    pen.line(pts[i - 1].x, pts[i - 1].y + w, pts[i].x, pts[i].y + w);
    if (thick) pen.line(pts[i - 1].x, pts[i - 1].y + 1 + w, pts[i].x, pts[i].y + 1 + w);
  }
}
/** A dot that runs along a stroke, so a working line looks alive. */
export function pulse(pts: P[], k: number, col: string) {
  const p = pts[Math.min(pts.length - 1, Math.floor(k * pts.length))];
  if (p) pen.c(col).rect(p.x - 1, p.y - 1, 3, 3);
}
export const straight = (a: P, b: P, n = 24): P[] => Array.from({ length: n + 1 }, (_, i) => ({ x: a.x + ((b.x - a.x) * i) / n, y: a.y + ((b.y - a.y) * i) / n - Math.sin((i / n) * Math.PI) * 10 }));

// ------------------------------------------------------------ the guiding hand
// Shows the move when a scene opens, and again whenever the player has been still for a while.
export const HAND = ['...kk.......', '..kwwk......', '..kwwk......', '..kwwk......', '..kwwkkk....', '..kwwkwwkkk.', 'kkkwwkwwkwwk', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', '.kwwwwwwwwwk', '.kwwwwwwwwk.', '..kwwwwwwwk.', '..kwwwwwwk..', '..kkkkkkkk..'];
export const hand = sprite(HAND, { ...pal!, line: '#1c1915', fill: '#ffffff' });
export const WAIT = 2.6;
export let idle = 0, holding = false, demo: P[] | null = null, demoT = 0;
export const wake = (soon = false) => { idle = soon ? WAIT - 0.7 : 0; demo = null; };
export function guide(dt: number) {
  if (holding || flip > 0 || !scene?.guide) return;
  idle += dt;
  if (idle < WAIT) return;
  if (!demo) { demo = scene.guide(); demoT = 0; if (!demo) { idle = WAIT - 0.4; return; } }
  demoT += dt;
  const tap = demo.length === 1, len = tap ? 1.1 : 2.3;
  if (demoT >= len) { demo = null; return; }
  // press, move, let go
  const k = tap ? 0 : Math.max(0, Math.min(1, (demoT - 0.4) / 1.35));
  const e = k * k * (3 - 2 * k), i = Math.round(e * (demo.length - 1)), at = demo[i];
  const down = tap ? demoT > 0.35 && demoT < 0.7 : demoT > 0.3 && demoT < 1.85;
  ctx.globalAlpha = Math.min(1, demoT / 0.2, (len - demoT) / 0.25);
  if (!tap) for (let j = 0; j <= i; j++) { pen.c('#1c1915').rect(demo[j].x - 2, demo[j].y - 2, 4, 4); pen.c('#ffffff').rect(demo[j].x - 1, demo[j].y - 1, 2, 2); }
  if (down) {
    const q = tap ? (demoT - 0.35) / 0.35 : Math.min(1, (demoT - 0.3) / 0.3), rad = Math.round(5 + q * 9);
    pen.c('#1c1915').circle(at.x, at.y, rad + 1); pen.c('#ffffff').circle(at.x, at.y, rad); pen.circle(at.x, at.y, rad - 1);
  }
  const lift = down ? 0 : 5;
  big(hand, at.x - 7, at.y + lift, 2);
  ctx.globalAlpha = 1;
}

// ------------------------------------------------------------ running scenes
export let scene: Scene | null = null;
export let finish: () => void = () => {};
export let old: HTMLCanvasElement | null = null, flip = 0;
/** Set while a whole notebook page is turning, so the drawing inside doesn't fold as well. */
export const turning = { on: false };
export function run(make: (done: () => void) => Scene) {
  return new Promise<void>((res) => {
    if (scene && !calm && !turning.on) {
      old = document.createElement('canvas'); old.width = W; old.height = H;
      old.getContext('2d')!.drawImage(canvas, 0, 0);
      flip = 1;
    }
    ui.labels.replaceChildren();
    bits = []; shake = 0; tag('');
    say('', '');
    let over = false;
    finish = () => { if (!over) { over = true; res(); } };
    turning.on = false;
    scene = make(finish);
    hint(scene.hint);
    wake(true);
  });
}


export const release = () => { holding = false; };
/** The main character, dressed for the scene (see wardrobe.ts). */
export const outfit = (name: string) => wear(name, pal);
export const rattle = (sec: number) => { shake = sec; };
export const night = (a: number) => { ctx.globalAlpha = Math.max(0, a); pen.c(pal.dark ? '#000' : '#1c1915').rect(0, 0, W, H); ctx.globalAlpha = 1; };
export const paper = () => { pen.c(pal.bg).rect(0, 0, W, H); };
export const ruled = () => { paper(); pen.c(pal.faint); for (let y = 12; y < H; y += 12) pen.h(0, W, y); };
export const stars = (a: number, maxY = 76, n = 70) => { if (a <= 0) return; ctx.globalAlpha = Math.min(1, a); pen.c('#fbf8f0'); for (let i = 0; i < n; i++) if (S.hash(i + Math.floor(t * 2)) > 0.15) pen.px(S.hash(i * 3.3) * W, S.hash(i * 9.1) * maxY); ctx.globalAlpha = 1; };
export const act = (k: string) => k === ' ' || k === 'Enter';
export const inside = (p: P, x: number, y: number, w: number, h: number) => p.x >= x && p.x <= x + w && p.y >= y && p.y <= y + h;
/** Move a label from label() to a new spot. */
export const moveLabel = (el: HTMLElement, x: number, y: number) => { el.style.left = `${(x / W) * 100}%`; el.style.top = `${(y / H) * 100}%`; };

/** The end of every chapter: the stamp, the reward, the skills, and a page corner to turn. */
export const levelUp = (c: { icon: string; label: string; line: string; skills: string[]; word?: string; crowd?: string[]; hint?: string; sign?: string; outfit: string }) => (done: () => void): Scene => {
  let s = 0, put = false, drag: P | null = null, k = 0;
  ui.line.textContent = c.line;
  label(c.line, 160, 47); label(c.label, 160, 118).className = 'strong';
  ui.skip.textContent = c.sign ? 'Start over' : 'Next';
  return {
    hint: '',
    draw(dt) {
      s += dt;
      if (!put && s > 0.25) { put = true; burst(160, 80, pal.yellow, 50, 130); }
      paper();
      for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.283 + (calm ? 0 : t * 0.12); ctx.globalAlpha = 0.5; pen.tri(160, 84, 160 + Math.cos(a) * 240, 84 + Math.sin(a) * 240, 160 + Math.cos(a + 0.13) * 240, 84 + Math.sin(a + 0.13) * 240, pal.yellow); }
      ctx.globalAlpha = 1;
      bigText(pen.c(pal.line), c.word ?? 'LEVEL UP!', W / 2, 12, 5, 'center', Math.ceil(s * 16));
      const im = icons[c.icon], z = 4;
      big(im, 160 - (im.width * z) / 2, 84 - (im.height * z) / 2 + Math.round((calm ? 0 : Math.sin(t * 2.4)) * 3), z);
      c.skills.forEach((k2, i) => { if (s > 0.6 + i * 0.25) big(icons[k2], 160 - c.skills.length * 14 + i * 28 + 3, 130, 2); });
      const hop = calm ? 0 : Math.abs(Math.sin(t * 5)) * 7;
      big(outfit(c.outfit).r.idle, 40, 160 - me.h * 2 - hop, 2);
      (c.crowd ?? ['dev', 'friend2']).forEach((w, i) => { const q = ppl[w]; big(q.l.idle, 232 + i * 28, 160 - q.h * 2 - hop * (0.8 - i * 0.2), 2); });
      pen.c(pal.line).h(0, W, 160); pen.h(0, W, 161);
      // the sign that points at the corner, on the drawing where people look
      const sg = c.sign ?? 'TURN PAGE', sw = sg.length * 8 + 26, nudge = calm ? 0 : Math.round(Math.abs(Math.sin(t * 4)) * 4), sx = 284 - sw + nudge;
      if (s > 0.7) { pen.panel(sx, 163, sw, 16, '#ecd96f', '#1c1915'); bigText(pen.c('#1c1915'), sg, sx + 5, 166, 2); for (let i = 0; i < 5; i++) pen.v(sx + sw - 9 + i, 167 + i, 175 - i); pen.rect(sx + sw - 16, 170, 8, 2); }
      const z2 = 26 + k * 90 + (calm ? 0 : Math.sin(t * 4) * 2);
      pen.tri(W, H - z2, W, H, W - z2, H, pal.dark ? '#2d271f' : '#cdbf9f'); pen.tri(W, H - z2, W - z2, H, W - z2, H - z2, pal.fill, pal.line);
    },
    down(p) { if (inside(p, 110, 30, 100, 85)) burst(p.x, p.y, pal.yellow, 24, 120); else if (s > 0.4) drag = p; },
    move(p) { if (drag) { k = Math.max(0, Math.min(1, dist(drag, p) / 90)); if (k > 0.6) done(); } },
    up() { if (drag) done(); },
    guide: () => Array.from({ length: 20 }, (_, i) => ({ x: 302 - i * 4.4, y: 152 - i * 2.2 })),
    key(q) { if (act(q)) done(); },
  };
};

// ------------------------------------------------------------ input and loop
export let keys = false;
export const pos = (e: PointerEvent): P => { const r = canvas.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H }; };
canvas.addEventListener('pointerdown', (e) => { keys = false; holding = true; wake(); try { canvas.setPointerCapture(e.pointerId); } catch {} scene?.down?.(pos(e)); });
canvas.addEventListener('pointermove', (e) => {
  const all = e.getCoalescedEvents?.() ?? []; (all.length ? all : [e]).forEach((q) => scene?.move?.(pos(q)));
});
for (const ev of ['pointerup', 'pointercancel'] as const) canvas.addEventListener(ev, (e) => { holding = false; scene?.up?.(pos(e)); });
canvas.addEventListener('keydown', (e) => {
  if (![' ', 'Enter', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  e.preventDefault(); keys = true; wake(); if (!e.repeat || e.key === 'ArrowUp') scene?.key?.(e.key);
});
ui.skip.addEventListener('click', () => finish());

export let last = performance.now();
export function frame(now: number) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
  shake = Math.max(0, shake - dt);
  ctx.save();
  if (shake > 0 && !calm) ctx.translate(Math.round((Math.random() - 0.5) * 6), Math.round((Math.random() - 0.5) * 4));
  scene?.draw(dt);
  guide(dt);
  speech(dt);
  bits = bits.filter((b) => (b.life -= dt) > 0);
  for (const b of bits) { b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 130 * dt; pen.c(b.col).rect(b.x, b.y, 2, 2); }
  ctx.restore();
  if (old && flip > 0) {
    // the page turns: the old drawing folds away to the left
    flip = Math.max(0, flip - dt / 0.5);
    const w = Math.max(1, Math.round(W * flip * flip));
    ctx.globalAlpha = 0.25; pen.c('#000').rect(w, 0, Math.min(26, W * flip), H); ctx.globalAlpha = 1;
    ctx.drawImage(old, 0, 0, W, H, 0, 0, w, H); pen.c(pal.line).v(w, 0, H);
    if (!flip) old = null;
  }
}


ui.hint.style.setProperty('--hand', `url(${hand.toDataURL()})`);
ui.skip.addEventListener('click', () => { holding = false; });
