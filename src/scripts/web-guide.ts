// The guiding hand on the network. It shows one real example, leaves, lets the network run on its own for a while, then comes back with another.
// On a phone it taps over the arrow instead. As soon as a visitor clicks, taps or uses a key on the map, it stops for good.
// It never runs for people who asked for less motion.
const examples = ['job:sales', 'did:migration', 'habit:listen', 'job:product-manager', 'did:support', 'job:ai-developer', 'did:football', 'job:data-engineer', 'habit:machine', 'did:fittracker'];
const REST = 5500; // how long the network is left alone between two examples

export function guide(root: HTMLElement, net: HTMLElement, say: HTMLElement, phone: MediaQueryList, map: { press: (key: string | null) => void; free: () => boolean }) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const hand = net.querySelector<HTMLElement>('[data-guide]')!, bar = root.querySelector<HTMLElement>('.bar')!;
  let timers: number[] = [], next = 0, demo = false, moved = -1e9, over = false;
  const later = (ms: number, f: () => void) => { timers.push(window.setTimeout(f, ms)); };
  const node = (key: string) => net.querySelector<HTMLElement>(`[data-n="${key}"]`)!;
  // in sight, and not behind the answer panel, which sits at the bottom of narrower windows
  const onScreen = (el: HTMLElement) => {
    const r = el.getBoundingClientRect(), p = say.getBoundingClientRect();
    return r.width > 0 && r.top > 90 && r.bottom < innerHeight - 20 && !(r.right > p.left && r.left < p.right && r.bottom + 45 > p.top && r.top < p.bottom);
  };

  /** Put everything down and wait. `clear` also takes back the example the hand had picked. */
  function leave(clear: boolean, back = REST) {
    timers.forEach(clearTimeout); timers = [];
    hand.classList.remove('here', 'press'); bar.classList.remove('hint'); net.querySelector('.down')?.classList.remove('down');
    if (demo) { demo = false; if (clear) map.press(null); }
    say.setAttribute('aria-live', 'polite');
    if (!over) later(back, start);
  }

  function start() {
    if (phone.matches) {
      if (document.hidden || !onScreen(bar)) return later(1200, start);
      bar.classList.add('hint'); return later(4600, () => leave(false, 11000));
    }
    const at = examples.findIndex((_, i) => onScreen(node(examples[(next + i) % examples.length])));
    if (document.hidden || !map.free() || at < 0 || performance.now() - moved < 1500) return later(1200, start);
    const key = examples[(next + at) % examples.length], b = node(key); next = (next + at + 1) % examples.length;
    const r = b.getBoundingClientRect(), o = net.getBoundingClientRect(), x = r.x - o.x + r.width * 0.62, y = r.y - o.y + r.height * 0.45;
    // it comes in from a little way off, so the eye catches it before it presses
    hand.style.transition = 'none'; hand.style.transform = `translate(${x - 70}px, ${y + 90}px)`; void hand.offsetWidth; hand.style.transition = '';
    hand.classList.add('here'); hand.style.transform = `translate(${x}px, ${y}px)`;
    later(1000, () => { hand.classList.add('press'); b.classList.add('down'); });
    later(1190, () => { hand.classList.remove('press'); b.classList.remove('down'); say.setAttribute('aria-live', 'off'); demo = true; map.press(key); }); // a screen reader shouldn't read out a demo
    later(2500, () => hand.classList.remove('here'));
    later(6200, () => leave(true));
  }

  net.addEventListener('pointermove', () => { moved = performance.now(); }, { passive: true });
  // They know what to do now. The map's own buttons stay in place, so an example can be cleared before the click lands. Anything in the panel would vanish under the finger.
  const stop = (clear: boolean) => { if (!over) { over = true; leave(clear); } };
  root.addEventListener('pointerdown', (e) => stop(!phone.matches && !!(e.target as HTMLElement).closest('[data-n], [data-fam], [data-mix]')), { capture: true });
  root.addEventListener('keydown', () => stop(false), { capture: true });
  phone.addEventListener('change', () => leave(false));
  later(1400, start);
}
