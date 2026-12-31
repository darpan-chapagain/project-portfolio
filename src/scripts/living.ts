// Draws the living network on the home page (Living.astro). It rests while off screen, and stands still for reduced motion or a device that can't keep up.
import { pace } from './pace';

type Data = { work: [string, string, string][]; mesh: [number, number][]; jobs: { name: string; a: string; from: number[] }[] };
type P = [number, number];

// homes for the dots, as shares of the width and height, clear of the words in the middle
const spots: P[] = [[.05, .30], [.15, .12], [.27, .23], [.36, .07], [.47, .17], [.58, .06], [.69, .20], [.80, .09], [.91, .22], [.96, .42], [.86, .52], [.95, .68], [.84, .80], [.73, .92], [.65, .79], [.54, .93], [.44, .82], [.33, .94], [.24, .77], [.13, .90], [.05, .72], [.13, .55], [.04, .50], [.88, .36]];
const order = [0, 8, 13, 4, 17, 20, 10, 2, 6, 15, 22, 12, 18, 7, 11, 1, 5, 14, 19, 23, 3, 9, 16, 21];
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const cubic = (a: P, b: P, c: P, d: P, t: number): P => { const u = 1 - t, f = (i: 0 | 1) => u ** 3 * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t ** 3 * d[i]; return [f(0), f(1)]; };
const quad = (a: P, m: P, b: P, t: number): P => { const u = 1 - t, f = (i: 0 | 1) => u * u * a[i] + 2 * u * t * m[i] + t * t * b[i]; return [f(0), f(1)]; };
const bend = (a: P, b: P): P => [(a[0] + b[0]) / 2 - (b[1] - a[1]) * 0.12, (a[1] + b[1]) / 2 + (b[0] - a[0]) * 0.12];

const host = document.querySelector<HTMLElement>('[data-living]');
if (host) {
  const data: Data = JSON.parse(host.querySelector('[data-json]')!.textContent!);
  const cv = host.querySelector('canvas')!, c = cv.getContext('2d')!, key = host.querySelector<HTMLElement>('[data-next]')!, word = host.querySelector<HTMLElement>('[data-word]')!, tags = host.querySelector<HTMLElement>('[data-tags]')!;
  let still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, slots: [number, number, number][] = [], job = 0, since = -1e9, pos: P[] = [], before: P[] | null = null, mouse: P | null = null, hold = false, seen = false, raf = 0, last = 0, turn = 0;
  let ink = '', dim = '', page = '';
  const paint = () => { const s = getComputedStyle(host); ink = s.getPropertyValue('--paper').trim(); page = s.getPropertyValue('--ink').trim(); dim = `rgb(${s.getPropertyValue('--chalk-rgb').trim()} / 0.17)`; };

  function measure() {
    w = host!.clientWidth; h = host!.clientHeight; const q = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(w * q); cv.height = Math.round(h * q); c.setTransform(q, 0, 0, q, 0, 0);
    const s = getComputedStyle(host!), px = (n: string) => parseFloat(s.getPropertyValue(n)), x = (px('--x') / 100) * w, top = px('--top'), low = h - px('--low');
    slots = [[x, top, -1], [w - x, low, 1], [w - x, top, -1], [x, low, 1]];
    draw(performance.now());
  }

  function to(i: number) {
    job = i % data.jobs.length; before = pos.map((p) => [...p] as P); since = still ? -1e9 : performance.now();
    const j = data.jobs[job]; host!.querySelector('[data-article]')!.textContent = j.a; key.style.setProperty('--n', String(j.name.length));
    word.replaceChildren(...(still ? [j.name] : [...j.name].map((t, n) => { const l = document.createElement('i'); l.textContent = t; l.style.setProperty('--i', String(n)); return l; })));
    tags.classList.remove('in'); tags.replaceChildren(...j.from.map((f) => { const li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('span'); b.textContent = data.work[f][0]; s.textContent = data.work[f][2]; li.append(b, document.createElement('br'), s); return li; })); tags.classList.add('in');
    if (still) draw(performance.now());
  }
  /** The next job comes by itself, a little later after a click so there's time to read. */
  const wait = (ms: number) => { clearInterval(turn); if (!still) turn = window.setInterval(() => { if (seen && !hold && !document.hidden) { to(job + 1); wait(5200); } }, ms); };

  const sparks = Array.from({ length: 16 }, (_, k) => ({ l: (k * 7) % data.mesh.length, t: k / 16, v: 0.22 + (k % 5) * 0.05 }));
  const dot = (p: P, r: number, fill: string) => { c.fillStyle = fill; c.beginPath(); c.arc(p[0], p[1], r, 0, 7); c.fill(); };

  function draw(now: number) {
    if (!w) return;
    const dt = Math.min(0.05, (now - last) / 1000), s = still ? 0 : now / 1000, e = ease(Math.min(1, (now - since) / 950)), lit = data.jobs[job].from, small = w <= 700, col = (i: number) => data.work[i][1]; last = now;
    const mine = slots.slice(0, lit.length);
    pos = data.work.map((_, i): P => {
      const k = lit.indexOf(i), a = Math.sin(s * 0.5 + i * 1.7) * 9, b = Math.cos(s * 0.42 + i * 2.3) * 8, [sx, sy] = spots[order[i]];
      let t: P = k < 0 ? [sx * w + a, sy * h + b] : [mine[k][0] + a * 0.3, mine[k][1] + b * 0.3];
      if (k < 0) {
        // loose dots keep out of the way of the names, and of the mouse
        for (const [x, y, up] of mine) { const y1 = up < 0 ? -20 : y - 24, y2 = up < 0 ? y + 24 : h + 20; if (Math.abs(t[0] - x) < (small ? w * 0.23 : 140) + 12 && t[1] > y1 && t[1] < y2) t = [t[0], up < 0 ? y2 + 6 + ((i * 37) % 60) : y1 - 6 - ((i * 37) % 60)]; }
        if (mouse) { const dx = t[0] - mouse[0], dy = t[1] - mouse[1], d = Math.hypot(dx, dy) || 1; if (d < 150) { const f = (1 - d / 150) * 26; t = [t[0] + (dx / d) * f, t[1] + (dy / d) * f]; } }
      }
      return before ? [before[i][0] + (t[0] - before[i][0]) * e, before[i][1] + (t[1] - before[i][1]) * e] : t;
    });
    c.clearRect(0, 0, w, h); c.lineCap = 'round'; c.strokeStyle = dim; c.lineWidth = 1.1;
    for (const [a, b] of data.mesh) { c.beginPath(); c.moveTo(...pos[a]); c.quadraticCurveTo(...bend(pos[a], pos[b]), ...pos[b]); c.stroke(); }
    // the mouse joins in: a thread to the dots nearest to it
    if (mouse) { c.lineWidth = 2; for (const [d, i] of pos.map((p, i) => [Math.hypot(p[0] - mouse![0], p[1] - mouse![1]), i]).sort((x, y) => x[0] - y[0]).slice(0, 4)) if (d < 340) { c.strokeStyle = col(i); c.globalAlpha = 1 - d / 340; c.beginPath(); c.moveTo(...mouse); c.lineTo(...pos[i]); c.stroke(); } c.globalAlpha = 1; }
    // small signals between pieces of work, always running
    if (!still) for (const k of sparks) { k.t += dt * k.v; if (k.t >= 1) { k.t = 0; k.l = (k.l + 11) % data.mesh.length; } const [a, b] = data.mesh[k.l]; dot(quad(pos[a], bend(pos[a], pos[b]), pos[b], k.t), 3.6, col(a)); }
    // the picked work, plugged into the job
    const kw = key.offsetWidth, kh = key.offsetHeight, kx = (w - kw) / 2, ky = key.offsetTop, grow = still ? 1 : Math.max(0, Math.min(1, (now - since - 420) / 600));
    if (grow) lit.forEach((i, n) => {
      const up = mine[n][2] < 0, left = mine[n][0] < w / 2, side = small ? 0.06 : 0.2, a = pos[i], d: P = [kx + kw * (left ? side : 1 - side), up ? ky : ky + kh + 6], b1: P = [a[0], a[1] + (up ? 70 : -70)], b2: P = [d[0], d[1] + (up ? -70 : 70)];
      c.strokeStyle = col(i); c.lineWidth = 4; c.beginPath(); c.moveTo(...a); for (let t = 0.04; t <= grow + 1e-6; t += 0.04) c.lineTo(...cubic(a, b1, b2, d, t)); c.stroke();
      if (grow === 1 && !still) for (let r = 0; r < 2; r++) {
        const t = (now / 1500 + r / 2 + n * 0.23) % 1; dot(cubic(a, b1, b2, d, t), 5, ink);
        if (t > 0.88) { c.globalAlpha = (1 - t) / 0.12; c.lineWidth = 3; c.beginPath(); c.arc(d[0], d[1], 6 + (t - 0.88) * 150, 0, 7); c.stroke(); c.globalAlpha = 1; }
      }
    });
    pos.forEach((p, i) => { const on = lit.includes(i); dot(p, on ? 7 + 6 * e : small ? 5 : 7, col(i)); if (on) { c.strokeStyle = ink; c.lineWidth = 2.5; c.stroke(); } });
    // point at a loose dot to read its name
    const i = mouse ? pos.findIndex((p, k) => !lit.includes(k) && Math.hypot(p[0] - mouse![0], p[1] - mouse![1]) < 46) : -1;
    if (i >= 0) { c.font = "650 17px 'Literata Variable', Georgia, serif"; const t = data.work[i][0], tw = c.measureText(t).width, x = Math.max(8, Math.min(w - tw - 24, pos[i][0] - tw / 2 - 8)), y = Math.max(6, pos[i][1] - 44); c.fillStyle = ink; c.fillRect(x, y, tw + 16, 28); c.fillStyle = page; c.fillText(t, x + 8, y + 20); }
  }
  const watch = pace(() => { still = true; clearInterval(turn); });
  const frame = (now: number) => { draw(now); watch(now); if (!still) raf = requestAnimationFrame(frame); };
  const run = () => { cancelAnimationFrame(raf); if (seen && !still && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  key.addEventListener('click', () => { hold = false; to(job + 1); wait(14000); });
  key.addEventListener('pointerenter', (e) => { hold = e.pointerType === 'mouse'; }); key.addEventListener('pointerleave', () => { hold = false; });
  key.addEventListener('focus', () => { hold = key.matches(':focus-visible'); }); key.addEventListener('blur', () => { hold = false; });
  host.addEventListener('pointermove', (e) => { if (still || e.pointerType !== 'mouse') return; const r = host.getBoundingClientRect(); mouse = [e.clientX - r.x, e.clientY - r.y]; });
  host.addEventListener('pointerleave', () => { mouse = null; });
  new IntersectionObserver((l) => { seen = l[l.length - 1].isIntersecting; run(); }).observe(host);
  document.addEventListener('visibilitychange', run);
  new MutationObserver(() => { paint(); if (still) draw(performance.now()); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  paint(); measure(); new ResizeObserver(measure).observe(host); document.fonts?.ready.then(() => draw(performance.now()));
  wait(5200);
}
