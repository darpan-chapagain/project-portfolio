// The book: the cover, six chapters, and the tabs.
import { W, H, G, bigText } from '../game/art';
import * as S from '../game/scenery';
import { range } from '../game/shots';
import * as core from './core';
import { pen, pal, me, planeImg, big, paper, act, calm, ui, run, burst, type Scene } from './core';
import one from './ch1-islington';
import two from './ch2-proshore';
import three from './ch3-f1soft';
import four from './ch4-amnil';
import five from './ch5-home';
import six from './ch6-wright-state';

const root = document.querySelector('.sketch') as HTMLElement;

function cover(done: () => void): Scene {
  return {
    hint: 'Tap to open. Takes 4 minutes.',
    draw() {
      paper(); const t = core.t;
      pen.c(pal.yellow).disc(250, 58, 20); pen.c(pal.line).circle(250, 58, 20);
      range(pen, pal, 150, 62, 5.2, 0, { snow: true, line: pal.line, rock: pal.mid, fill: pal.bg });
      pen.c(pal.bg).rect(0, 150, W, 30); pen.c(pal.line).h(0, W, 160); pen.h(0, W, 161);
      const cols = [pal.blue, pal.fill, pal.red, pal.green, pal.yellow];
      for (let x = 0; x <= W; x += 2) { const y = 6 + Math.round(Math.sin((x / W) * Math.PI) * 9); pen.c(pal.line).px(x, y); if (x % 12 === 6) pen.panel(x - 3, y + 1, 7, 8 + Math.round(calm ? 0 : Math.sin(t * 2.5 + x * 0.2)), cols[(x / 12 | 0) % 5], pal.line); }
      bigText(pen.c(pal.line), 'PLAY MY', 22, 34, 4); bigText(pen, 'JOURNEY', 22, 60, 6);
      big(planeImg, ((calm ? 90 : t * 26) % 440) - 70, 92 + Math.sin(t) * 3, 1);
      big(me.r.idle, 46, 160 - me.h * 3, 3);
      ctx2();
    },
    down() { burst(160, 90, pal.yellow, 30, 120); done(); }, guide: () => [{ x: 190, y: 124 }], key(k) { if (act(k)) done(); },
  };
}
const ctx2 = () => { core.ctx.save(); core.ctx.translate(240, 160 - G); S.prop(pen, pal, 'stupa', 0, core.t, 0); core.ctx.restore(); };

const book = [
  { name: 'Islington', sub: 'Chapter 1. Kathmandu, until 2023', scenes: one },
  { name: 'Proshore', sub: 'Chapter 2. Remote, 2021 to 2023', scenes: two },
  { name: 'F1Soft', sub: 'Chapter 3. Kathmandu, 2023 to 2024', scenes: three },
  { name: 'AMNIL', sub: 'Chapter 4. Kathmandu, 2024 to 2025', scenes: four },
  { name: 'Leaving home', sub: 'Chapter 5. 2025', scenes: five },
  { name: 'Wright State', sub: 'Chapter 6. Ohio, now', scenes: six },
];
const title = root.querySelector('h1')!, sub = root.querySelector('#sub')!, nav = root.querySelector('nav')!, links = root.querySelector('#links') as HTMLElement;
// ------------------------------------------------------------ turning a real page
const pageEl = root.querySelector('.book') as HTMLElement;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** One sheet of the notebook, lying exactly over the page. With `copy` it carries the current page. */
function sheet(copy: boolean) {
  const r = pageEl.getBoundingClientRect(), leaf = document.createElement('div');
  leaf.className = 'leaf'; leaf.setAttribute('aria-hidden', 'true'); leaf.inert = true;
  Object.assign(leaf.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
  const front = document.createElement('div'), rear = document.createElement('div'); front.className = 'side'; rear.className = 'side rear';
  if (copy) {
    const c = pageEl.cloneNode(true) as HTMLElement; c.style.cssText = `width:${r.width}px;height:${r.height}px;min-width:0`;
    c.querySelector('canvas')!.getContext('2d')!.drawImage(core.canvas, 0, 0); front.append(c);
  } else front.classList.add('blank');
  leaf.append(front, rear); root.append(leaf);
  return leaf;
}
const swing = (leaf: HTMLElement, from: number, to: number, ms: number, delay: number) => leaf.animate(
  [0, 0.5, 1].map((k) => ({ transform: `perspective(2400px) rotateY(${from + (to - from) * k}deg) skewY(${Math.sin(k * Math.PI) * -3}deg)`, offset: k })),
  { duration: ms, delay, easing: 'cubic-bezier(.45,.05,.4,1)', fill: 'both' }).finished;
/** Forward lifts pages off to the left; back lays them down again. Far jumps riffle a few sheets. */
async function turnPage(from: number, to: number) {
  if (calm || from === to) return;
  core.turning.on = true;
  const n = Math.min(3, Math.abs(to - from));
  if (to > from) {
    const rest = Array.from({ length: n - 1 }, () => sheet(false)), top = sheet(true);
    [top, ...rest.reverse()].forEach((l, i) => void swing(l, 0, -178, 850, i * 130).then(() => l.remove()));
  } else {
    const all = Array.from({ length: n }, () => sheet(false));
    await Promise.all(all.map((l, i) => swing(l, -178, 0, 620, i * 110)));
    all.slice(0, -1).forEach((l) => l.remove());
    const last = all[n - 1]; void sleep(60).then(() => last.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'both' }).finished).then(() => last.remove());
  }
}

let jump: number | null = null;
const go = (i: number) => { jump = i; core.finish(); };
book.forEach((c, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', `Chapter ${i + 1}, ${c.name}`);
  const n = document.createElement('b'), s = document.createElement('span'); n.textContent = String(i + 1); s.textContent = c.name; b.append(n, s);
  b.addEventListener('click', () => go(i)); nav.append(b);
});
if (new URLSearchParams(location.search).has('debug')) (window as any).__sketch = { go, skip: () => core.finish(), scene: () => core.scene, at: () => where };
let where = 'cover';
(async () => {
  requestAnimationFrame(core.frame);
  let ch = -1;
  for (;;) {
    title.textContent = ch < 0 ? 'Darpan Chapagain' : book[ch].name; sub.textContent = ch < 0 ? 'The story so far' : book[ch].sub;
    [...nav.children].forEach((b, i) => { if (i === ch) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    const scenes = ch < 0 ? [cover] : book[ch].scenes;
    jump = null; const was = ch;
    for (let i = 0; i < scenes.length && jump === null; i++) {
      const last = ch === 5 && i === scenes.length - 1; links.hidden = !last;
      ui.skip.textContent = ch < 0 ? 'Start' : 'Skip'; where = `${ch}:${i}`;
      await run(scenes[i]); if (last && jump === null) ch = -2;
    }
    const to = jump ?? ch + 1;
    await turnPage(was, to);
    ch = to;
  }
})();
void H;
