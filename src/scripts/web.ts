// Draws and runs the network in components/Web.astro. The words and links come from src/data/web.ts, through the JSON in the page.
import type { Habit, jobs, surprises } from '../data/web';

type Did = { id: string; name: string; links: Partial<Record<Habit, string>>; place: string; color: string };
type Data = { habits: { id: Habit; name: string; means: string }[]; jobs: typeof jobs; surprises: typeof surprises; did: Did[] };
type Line = { a: string; b: string; el: SVGPathElement; pts: DOMPoint[]; color: string };
type Pick = { did: string[]; habit?: Habit; job?: string; mix?: number };

const root = document.querySelector<HTMLElement>('[data-web]');
if (root) start(root);

function start(root: HTMLElement) {
  const data: Data = JSON.parse(root.querySelector('[data-json]')!.textContent!);
  const net = root.querySelector<HTMLElement>('[data-net]')!, svg = net.querySelector('svg')!, say = root.querySelector<HTMLElement>('[data-say]')!;
  const did = new Map(data.did.map((s) => [s.id, s])), habit = new Map(data.habits.map((h) => [h.id, h])), job = new Map(data.jobs.map((j) => [j.id, j]));
  const nodes = new Map([...net.querySelectorAll<HTMLButtonElement>('[data-n]')].map((b) => [b.dataset.n!, b]));
  const make = <K extends keyof SVGElementTagNameMap>(k: K) => document.createElementNS('http://www.w3.org/2000/svg', k);
  const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  const and = (l: string[]) => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l.at(-1)}`;

  // ---- lines ----
  const lines: Line[] = [];
  const add = (a: string, b: string, color: string) => { const p = make('path'); if (color) p.style.setProperty('--c', color); svg.append(p); lines.push({ a, b, el: p, pts: [], color }); };
  for (const s of data.did) for (const h of Object.keys(s.links)) add(`did:${s.id}`, `habit:${h}`, s.color);
  for (const j of data.jobs) for (const h of j.needs) add(`habit:${h}`, `job:${j.id}`, '');
  const dots = make('g'); svg.append(dots);

  function draw() {
    const box = net.getBoundingClientRect();
    for (const l of lines) {
      const a = nodes.get(l.a)!.getBoundingClientRect(), b = nodes.get(l.b)!.getBoundingClientRect();
      const [x0, y0, x1, y1] = [a.right - 2 - box.x, a.y + a.height / 2 - box.y, b.x + 2 - box.x, b.y + b.height / 2 - box.y].map((n) => Math.round(n * 10) / 10);
      const k = (x1 - x0) / 2;
      l.el.setAttribute('d', `M${x0} ${y0}C${x0 + k} ${y0} ${x1 - k} ${y1} ${x1} ${y1}`);
      const n = l.el.getTotalLength(); l.pts = Array.from({ length: 31 }, (_, i) => l.el.getPointAtLength((n * i) / 30));
    }
  }

  // ---- what's lit ----
  let pick: Pick = { did: [] };
  let lit = lines;
  /** Jobs whose three habits are all shown by the chosen work, counting only the work that really proves that job. */
  const adds = (ids: string[]) => data.jobs.filter((j) => j.needs.every((n) => ids.some((i) => j.from.includes(i) && did.get(i)!.links[n])));

  function on(l: Line) {
    const [, a] = l.a.split(':'), [, b] = l.b.split(':'), left = l.a.startsWith('did:');
    if (pick.job) { const j = job.get(pick.job)!; return left ? j.from.includes(a) && j.needs.includes(b as Habit) : b === j.id; }
    if (pick.habit && !pick.did.length) return left ? b === pick.habit : a === pick.habit;
    if (pick.mix !== undefined) return left ? pick.did.includes(a) && b === pick.habit : a === pick.habit;
    if (left) return pick.did.includes(a);
    if (pick.did.length === 1) { const s = did.get(pick.did[0])!; return !!s.links[a as Habit] && job.get(b)!.from.includes(s.id); }
    return adds(pick.did).some((j) => j.id === b);
  }

  // ---- words ----
  /** Title and summary always show. On small screens the rest waits behind a button. */
  function fill(out: HTMLElement[]) {
    const why = el('div', '', 'why'), head = out.filter((o) => o.tagName === 'H3' || o.className === 'sum'), rest = out.filter((o) => !head.includes(o));
    why.append(...rest); say.replaceChildren(...head, ...(rest.length ? [why] : []));
    if (!rest.length) return;
    const b = el('button', '', 'why-toggle') as HTMLButtonElement; b.type = 'button';
    const set = () => { const o = say.classList.contains('open'); b.textContent = o ? 'Hide' : 'Show why'; b.setAttribute('aria-expanded', String(o)); };
    b.addEventListener('click', () => { say.classList.toggle('open'); set(); }); set(); say.append(b);
  }
  const proof = (id: string, h: Habit) => { const s = did.get(id)!, p = el('span'), i = el('i', s.name); i.style.setProperty('--c', s.color); p.append(i, ` ${s.links[h]}`); return p; };
  const card = (h: Habit, ids: string[]) => { const li = el('li'); li.append(el('b', habit.get(h)!.name), ...ids.filter((i) => did.get(i)!.links[h]).map((i) => proof(i, h))); return li; };
  const link = (id: string) => { const a = el('a', `See the ${job.get(id)!.name} page`) as HTMLAnchorElement; a.href = `/${id}/`; return a; };
  function tell() {
    const out: HTMLElement[] = [], list = el('ul');
    if (pick.job) {
      const j = job.get(pick.job)!; list.append(...j.needs.map((n) => card(n, j.from)));
      const next = el('p', '', 'next'); next.append(link(j.id)); out.push(el('h3', j.name), el('p', j.sum, 'sum'), list, next);
    } else if (pick.mix !== undefined) {
      const s = data.surprises[pick.mix]; list.append(...s.mix.map((id) => { const li = el('li'); li.append(proof(id, s.habit)); return li; }));
      out.push(el('h3', `They share: ${habit.get(s.habit)!.name}`), el('p', s.why, 'sum'), list);
    } else if (pick.habit) {
      const h = habit.get(pick.habit)!, ids = data.did.filter((s) => s.links[h.id]).map((s) => s.id);
      list.append(...ids.map((id) => { const li = el('li'); li.append(proof(id, h.id)); return li; }));
      out.push(el('h3', h.name), el('p', `${h.means} It goes into ${and(data.jobs.filter((j) => j.needs.includes(h.id)).map((j) => j.name))}.`, 'sum'), list);
    } else if (pick.did.length === 1) {
      const s = did.get(pick.did[0])!; list.append(...(Object.keys(s.links) as Habit[]).map((h) => { const li = el('li'); li.append(el('b', habit.get(h)!.name), el('span', s.links[h]!)); return li; }));
      out.push(el('h3', `${s.name}, ${s.place}`), el('p', `Helps make: ${and(data.jobs.filter((j) => j.from.includes(s.id)).map((j) => j.name))}. Pick another one to combine them.`, 'sum'), list);
    } else if (pick.did.length) {
      const ids = pick.did, names = ids.map((i) => did.get(i)!.name), got = adds(ids);
      const shared = data.habits.filter((h) => ids.every((i) => did.get(i)!.links[h.id]));
      let line = got.length ? `Adds up to: ${and(got.map((j) => j.name))}.` : '';
      if (!got.length) {
        // the job they get closest to, and the piece of work that would finish it
        const near = data.jobs.map((j) => ({ j, miss: j.needs.filter((n) => !ids.some((i) => j.from.includes(i) && did.get(i)!.links[n])) })).filter((q) => ids.some((i) => q.j.from.includes(i))).sort((a, b) => a.miss.length - b.miss.length)[0];
        if (near) { const by = data.did.find((s) => near.j.from.includes(s.id) && near.miss.some((n) => s.links[n]))!; line = `Closest to: ${near.j.name}. Still needs "${habit.get(near.miss[0])!.name}". Try adding ${by.name}.`; }
      }
      out.push(el('h3', names.join(' + ')), el('p', line, 'sum'));
      if (got.length) out.push(el('p', got[0].sum, 'sum'));
      if (shared.length) { list.append(...shared.slice(0, 3).map((h) => { const li = card(h.id, ids); li.firstChild!.textContent = `Both: ${h.name}`; if (ids.length > 2) li.firstChild!.textContent = `All: ${h.name}`; return li; })); out.push(list); }
      if (got.length) { const next = el('p', '', 'next'); next.append(...got.slice(0, 2).map((j) => link(j.id))); out.push(next); }
    } else out.push(el('h3', 'Nothing picked'), el('p', 'Pick anything above. Every line has a reason behind it.', 'sum'));
    fill(out);
  }

  function show(next: Pick) {
    pick = next;
    const any = !!(pick.job || pick.habit || pick.did.length);
    net.classList.toggle('picked', any);
    const up = new Set<string>();
    for (const l of lines) { const o = any && on(l); l.el.classList.toggle('on', o); if (o) { up.add(l.a); up.add(l.b); svg.insertBefore(l.el, dots); } }
    lit = any ? lines.filter((l) => l.el.classList.contains('on')) : lines;
    for (const d of pick.did) up.add(`did:${d}`);
    for (const [k, b] of nodes) { const [t, id] = k.split(':'); b.classList.toggle('on', up.has(k)); b.setAttribute('aria-pressed', String(t === 'job' ? pick.job === id : t === 'habit' ? pick.habit === id && pick.mix === undefined : pick.did.includes(id))); }
    root.querySelectorAll<HTMLElement>('[data-mix]').forEach((b) => b.setAttribute('aria-pressed', String(pick.mix === Number(b.dataset.mix))));
    dots.replaceChildren(); sparks.length = 0; tell();
  }

  net.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-n]'); if (!b) return;
    const [t, id] = b.dataset.n!.split(':');
    if (t === 'job') show(pick.job === id ? { did: [] } : { did: [], job: id });
    else if (t === 'habit') show(pick.habit === id && pick.mix === undefined ? { did: [] } : { did: [], habit: id as Habit });
    else { const now = pick.job || pick.mix !== undefined ? [] : pick.did; show({ did: now.includes(id) ? now.filter((d) => d !== id) : [...now.slice(-2), id] }); }
  });
  root.querySelectorAll<HTMLElement>('[data-mix]').forEach((b) => b.addEventListener('click', () => { const i = Number(b.dataset.mix), s = data.surprises[i]; show(pick.mix === i ? { did: [] } : { did: s.mix, habit: s.habit, mix: i }); }));

  // ---- signals running along the lines ----
  type Spark = { l: Line; t: number; c: SVGCircleElement };
  const sparks: Spark[] = [], still = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('lite');
  let ai = false, seen = false, last = 0, wait = 0, raf = 0;
  const fire = (l: Line) => { const c = make('circle'); c.setAttribute('r', ai ? '5.5' : '4.5'); c.style.fill = ai ? '#ecd96f' : l.color || 'var(--paper)'; if (ai) c.style.stroke = '#1c1915'; dots.append(c); sparks.push({ l, t: 0, c }); };
  const flash = (k: string) => { const b = nodes.get(k)!; b.classList.remove('fire'); void b.offsetWidth; b.classList.add('fire'); };
  function tick(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; wait -= dt;
    if (wait <= 0 && sparks.length < (ai ? 26 : 9)) { const from = lit.filter((l) => l.a.startsWith('did:')); if (from.length) fire(from[Math.floor(Math.random() * from.length)]); wait = ai ? 0.1 : 0.45; }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i]; s.t += dt * (ai ? 1.9 : 0.6);
      if (s.t >= 1) {
        s.c.remove(); sparks.splice(i, 1); flash(s.l.b);
        // a habit passes the signal on to a job
        if (s.l.b.startsWith('habit:')) { const out = lit.filter((l) => l.a === s.l.b); if (out.length) fire(out[Math.floor(Math.random() * out.length)]); }
        continue;
      }
      const f = s.t * 30, k = Math.floor(f), p = s.l.pts[k], q = s.l.pts[k + 1] ?? p; if (!p) continue;
      s.c.setAttribute('cx', String(p.x + (q.x - p.x) * (f - k))); s.c.setAttribute('cy', String(p.y + (q.y - p.y) * (f - k)));
    }
    raf = requestAnimationFrame(tick);
  }
  const run = () => { cancelAnimationFrame(raf); if (seen && !still && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }).observe(net);
  document.addEventListener('visibilitychange', run);
  const sw = root.querySelector<HTMLElement>('[data-ai]')!;
  sw.addEventListener('click', () => {
    ai = !ai; sw.setAttribute('aria-pressed', String(ai)); wait = 0;
    if (ai) fill([el('h3', 'AI adds no new lines'), el('p', 'It makes every one of them run faster. The experience and the judgement are still mine.', 'sum')]); else tell();
  });

  new ResizeObserver(draw).observe(net);
  document.fonts?.ready.then(draw);
  const asked = () => { const id = location.hash.slice(1); if (job.has(id)) { show({ did: [], job: id }); return true; } };
  addEventListener('hashchange', asked);
  draw(); if (!asked()) show({ did: [], job: 'business-analyst' });
}
