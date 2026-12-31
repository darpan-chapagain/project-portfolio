// Draws and runs the network in components/Web.astro. The words and links come from src/data/web.ts, through the JSON in the page.
import type { Habit, jobs, surprises } from '../data/web';
import { pace } from './pace';
import { guide } from './web-guide';
import { phoneMap } from './web-phone';

export type Did = { id: string; name: string; links: Partial<Record<Habit, string>>; place: string; color: string };
export type Job = (typeof jobs)[number] & { see: { href: string; text: string } };
export type Data = { habits: { id: Habit; name: string; means: string }[]; jobs: Job[]; surprises: typeof surprises; did: Did[] };
export type Line = { a: string; b: string; el: SVGPathElement; pts: DOMPoint[]; color: string; len?: number };
export type Pick = { did: string[]; habit?: Habit; job?: string; mix?: number; fam?: Job['group'] };

const root = document.querySelector<HTMLElement>('[data-web]');
if (root) start(root);

function start(root: HTMLElement) {
  const data: Data = JSON.parse(root.querySelector('[data-json]')!.textContent!);
  const net = root.querySelector<HTMLElement>('[data-net]')!, svg = net.querySelector('svg')!, say = root.querySelector<HTMLElement>('[data-say]')!, jobsCol = net.querySelector<HTMLElement>('.job')!;
  const phone = matchMedia('(max-width: 699px)');
  const did = new Map(data.did.map((s) => [s.id, s])), habit = new Map(data.habits.map((h) => [h.id, h])), job = new Map(data.jobs.map((j) => [j.id, j]));
  const nodes = new Map([...net.querySelectorAll<HTMLButtonElement>('[data-n]')].map((b) => [b.dataset.n!, b]));
  const make = <K extends keyof SVGElementTagNameMap>(k: K) => document.createElementNS('http://www.w3.org/2000/svg', k);
  const el = (tag: string, text = '', cls = '') => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
  const and = (l: string[]) => l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l.at(-1)}`;

  // ---- lines ----
  const lines: Line[] = [];
  const add = (a: string, b: string, color: string) => { const p = make('path'); if (color) p.style.setProperty('--c', color); else p.dataset.out = ''; svg.append(p); lines.push({ a, b, el: p, pts: [], color }); };
  for (const s of data.did) for (const h of Object.keys(s.links)) add(`did:${s.id}`, `habit:${h}`, s.color);
  for (const j of data.jobs) for (const h of j.needs) add(`habit:${h}`, `job:${j.id}`, '');
  const dots = make('g'); svg.append(dots);

  function draw() {
    if (phone.matches) return small.draw();
    const box = net.getBoundingClientRect(), edge = jobsCol.getBoundingClientRect().x - box.x;
    for (const l of lines) {
      const a = nodes.get(l.a)!.getBoundingClientRect(), b = nodes.get(l.b)!.getBoundingClientRect();
      const [x0, y0, x1, y1] = [a.right - 2 - box.x, a.y + a.height / 2 - box.y, b.x + 2 - box.x, b.y + b.height / 2 - box.y].map((n) => Math.round(n * 10) / 10);
      // a job in the far column: bend first, then run straight through the gap
      const xm = l.color ? x1 : Math.min(x1, edge + 2), k = (xm - x0) / 2;
      l.el.setAttribute('d', `M${x0} ${y0}C${x0 + k} ${y0} ${xm - k} ${y1} ${xm} ${y1}H${x1}`); l.pts = [];
    }
  }

  // ---- what's lit ----
  let pick: Pick = { did: [] };
  let lit = lines, hit = new Set<string>();
  /** Does this work, picked for this job, show that habit? */
  const shows = (ids: string[], j: Job, n: Habit) => ids.some((i) => j.from.includes(i) && did.get(i)!.links[n]);
  /** Jobs these add up to: all three habits are shown, and every piece helps. A piece that adds nothing would be a bluff. */
  const adds = (ids: string[]) => data.jobs.filter((j) => ids.every((i) => j.from.includes(i)) && j.needs.every((n) => shows(ids, j, n)));
  /** Almost: every piece helps, but a habit is missing. Closest first. */
  const almost = (ids: string[]) => data.jobs.filter((j) => ids.every((i) => j.from.includes(i))).map((j) => ({ j, miss: j.needs.filter((n) => !shows(ids, j, n)) })).filter((q) => q.miss.length).sort((a, b) => a.miss.length - b.miss.length);
  /** The first job a piece of work helps make. */
  const toward = (id: string) => data.jobs.find((j) => j.from.includes(id))!;
  /** The jobs that light up for what's picked. */
  function found(): Job[] {
    if (pick.job) return [job.get(pick.job)!];
    if (pick.fam) return data.jobs.filter((j) => j.group === pick.fam);
    if (pick.mix !== undefined) return data.jobs.filter((j) => j.needs.includes(pick.habit!) && pick.did.some((d) => j.from.includes(d)));
    if (pick.habit) return data.jobs.filter((j) => j.needs.includes(pick.habit!));
    if (pick.did.length === 1) return data.jobs.filter((j) => j.from.includes(pick.did[0]));
    if (pick.did.length) { const got = adds(pick.did), near = almost(pick.did); return got.length ? got : near.length ? near.slice(0, 3).map((q) => q.j) : [...new Set(pick.did.map(toward))]; }
    return [];
  }

  function on(l: Line) {
    const [, a] = l.a.split(':'), [, b] = l.b.split(':');
    if (l.a.startsWith('did:')) {
      if (pick.mix !== undefined) return pick.did.includes(a) && b === pick.habit;
      if (pick.habit) return b === pick.habit;
      if (pick.did.length) return pick.did.includes(a);
      return [...hit].some((i) => job.get(i)!.from.includes(a) && job.get(i)!.needs.includes(b as Habit));
    }
    return hit.has(b) && (pick.habit ? a === pick.habit : pick.did.length ? shows(pick.did, job.get(b)!, a as Habit) : true);
  }

  // ---- words ----
  /** Title and summary always show. On small screens the rest waits behind a button. */
  function fill(out: HTMLElement[]) {
    const why = el('div', '', 'why'), head = out.filter((o) => o.tagName === 'H3' || o.className === 'sum' || o.className === 'try'), rest = out.filter((o) => !head.includes(o));
    why.append(...rest); say.replaceChildren(...head, ...(rest.length ? [why] : []));
    if (!rest.length) return;
    const b = el('button', '', 'why-toggle') as HTMLButtonElement; b.type = 'button';
    const set = () => { const o = say.classList.contains('open'); b.textContent = o ? 'Hide' : 'Show why'; b.setAttribute('aria-expanded', String(o)); };
    b.addEventListener('click', () => { say.classList.toggle('open'); set(); }); set(); say.append(b);
  }
  const proof = (id: string, h: Habit) => { const s = did.get(id)!, p = el('span'), i = el('i', s.name); i.style.setProperty('--c', s.color); p.append(i, ` ${s.links[h]}`); return p; };
  const card = (h: Habit, ids: string[]) => { const li = el('li'); li.append(el('b', habit.get(h)!.name), ...ids.filter((i) => did.get(i)!.links[h]).map((i) => proof(i, h))); return li; };
  const link = (id: string) => { const j = job.get(id)!, a = el('a', j.see.text) as HTMLAnchorElement; a.href = j.see.href; return a; };
  const some = (l: Job[]) => l.length > 4 ? `${l.length} jobs, from ${l[0].name} to ${l.at(-1)!.name}` : and(l.map((j) => j.name));
  function tell() {
    const out: HTMLElement[] = [], list = el('ul');
    if (pick.job) {
      const j = job.get(pick.job)!; list.append(...j.needs.map((n) => card(n, j.from)));
      const next = el('p', '', 'next'); next.append(link(j.id)); out.push(el('h3', j.name), el('p', j.sum, 'sum'), list, next);
    } else if (pick.fam) {
      const l = found(); list.append(...l.map((j) => { const li = el('li'); li.append(el('b', j.name), el('span', j.needs.map((n) => habit.get(n)!.name).join(' + '))); return li; }));
      out.push(el('h3', root.querySelector(`[data-fam="${pick.fam}"]`)!.textContent!), el('p', `${l.length} jobs. Each one is its own mix of three habits. Pick one to see the proof.`, 'sum'), list);
    } else if (pick.mix !== undefined) {
      const s = data.surprises[pick.mix]; list.append(...s.mix.map((id) => { const li = el('li'); li.append(proof(id, s.habit)); return li; }));
      out.push(el('h3', `They share: ${habit.get(s.habit)!.name}`), el('p', s.why, 'sum'), list);
    } else if (pick.habit) {
      const h = habit.get(pick.habit)!, ids = data.did.filter((s) => s.links[h.id]).map((s) => s.id);
      list.append(...ids.map((id) => { const li = el('li'); li.append(proof(id, h.id)); return li; }));
      out.push(el('h3', h.name), el('p', `${h.means} It goes into ${some(found())}.`, 'sum'), list);
    } else if (pick.did.length === 1) {
      const s = did.get(pick.did[0])!; list.append(...(Object.keys(s.links) as Habit[]).map((h) => { const li = el('li'); li.append(el('b', habit.get(h)!.name), el('span', s.links[h]!)); return li; }));
      out.push(el('h3', `${s.name}, ${s.place}`), el('p', `Helps make ${some(found())}. Pick another one to combine them.`, 'sum'), list);
    } else if (pick.did.length) {
      const ids = pick.did, names = ids.map((i) => did.get(i)!.name), got = adds(ids);
      const shared = data.habits.filter((h) => ids.every((i) => did.get(i)!.links[h.id]));
      out.push(el('h3', names.join(' + ')));
      if (got.length) out.push(el('p', `Adds up to ${some(got)}.`, 'sum'), el('p', got.length > 1 ? `${got[0].name}: ${got[0].sum}` : got[0].sum, 'sum'));
      else {
        const near = almost(ids)[0], by = near && data.did.find((s) => !ids.includes(s.id) && near.j.from.includes(s.id) && near.miss.some((n) => s.links[n]));
        out.push(el('p', near ? `Almost ${near.j.name}. It still needs "${habit.get(near.miss[0])!.name}".${by ? ` Try adding ${by.name}.` : ''}`
          : `These don't meet in one job. ${ids.map((i) => `${did.get(i)!.name} goes toward ${toward(i).name}.`).join(' ')}`, 'sum'));
      }
      if (shared.length) { list.append(...shared.slice(0, 3).map((h) => { const li = card(h.id, ids); li.firstChild!.textContent = `Both: ${h.name}`; if (ids.length > 2) li.firstChild!.textContent = `All: ${h.name}`; return li; })); out.push(list); }
      if (got.length) { const next = el('p', '', 'next'); next.append(link(got[0].id)); out.push(next); }
    } else {
      const tries = el('div', '', 'try');
      for (const [text, p] of [['Sales', { did: [], job: 'sales' }], ['Forward deployed engineer', { did: [], job: 'forward-deployed-engineer' }], ['Support team + 16 banks', { did: ['support', 'banks'] }]] as [string, Pick][]) { const b = el('button', text) as HTMLButtonElement; b.type = 'button'; b.addEventListener('click', () => show(p)); tries.append(b); }
      out.push(el('h3', 'Pick anything'), el('p', 'Every line has a reason behind it. Start with one of these if you like.', 'sum'), tries);
    }
    fill(out);
  }

  function show(next: Pick) {
    pick = next;
    const any = !!(pick.job || pick.fam || pick.habit || pick.did.length), jobsNow = found();
    hit = new Set(jobsNow.map((j) => j.id));
    const nearly = pick.did.length > 1 && pick.mix === undefined && !adds(pick.did).length;
    for (const j of data.jobs) { nodes.get(`job:${j.id}`)!.classList.toggle('near', nearly && hit.has(j.id)); }
    root.querySelectorAll<HTMLElement>('[data-fam]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.fam === pick.fam)));
    net.classList.toggle('picked', any); net.classList.toggle('many', hit.size > 5);
    const up = new Set<string>();
    for (const l of lines) { const o = any && on(l); l.el.classList.toggle('on', o); if (o) { up.add(l.a); up.add(l.b); svg.insertBefore(l.el, dots); } }
    lit = any ? lines.filter((l) => l.el.classList.contains('on')) : lines;
    for (const d of pick.did) up.add(`did:${d}`);
    for (const [k, b] of nodes) { const [t, id] = k.split(':'); b.classList.toggle('on', up.has(k) && !b.classList.contains('near')); b.setAttribute('aria-pressed', String(t === 'job' ? pick.job === id : t === 'habit' ? pick.habit === id && pick.mix === undefined : pick.did.includes(id))); }
    root.querySelectorAll<HTMLElement>('[data-mix]').forEach((b) => b.setAttribute('aria-pressed', String(pick.mix === Number(b.dataset.mix))));
    // the signals carry on whatever is picked. Only the phone view starts again, because its threads are redrawn.
    if (phone.matches) { dots.replaceChildren(); sparks.length = 0; small.render(pick); } else tell();
  }

  net.addEventListener('click', (e) => {
    const f = (e.target as HTMLElement).closest<HTMLElement>('[data-fam]'); if (f) return show(pick.fam === f.dataset.fam ? { did: [] } : { did: [], fam: f.dataset.fam as Job['group'] });
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-n]'); if (!b) return;
    const [t, id] = b.dataset.n!.split(':');
    if (t === 'job') show(pick.job === id ? { did: [] } : { did: [], job: id });
    else if (t === 'habit') show(pick.habit === id && pick.mix === undefined ? { did: [] } : { did: [], habit: id as Habit });
    else { const now = pick.mix !== undefined ? [] : pick.did; show({ did: now.includes(id) ? now.filter((d) => d !== id) : [...now.slice(-2), id] }); }
  });
  root.querySelectorAll<HTMLElement>('[data-mix]').forEach((b) => b.addEventListener('click', () => { const i = Number(b.dataset.mix), s = data.surprises[i]; show(pick.mix === i && !phone.matches ? { did: [] } : { did: s.mix, habit: s.habit, mix: i }); if (phone.matches) small.toTop(); }));

  phone.addEventListener('change', () => { show(pick); draw(); });

  const small = phoneMap(root.querySelector<HTMLElement>('[data-mini]')!, { data, show, found, adds, almost, group: (id) => root.querySelector(`[data-fam="${id}"]`)!.textContent! });

  // ---- signals running along the lines ----
  type Spark = { l: Line; t: number; c: SVGCircleElement };
  const sparks: Spark[] = [];
  let still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const watch = pace(() => { still = true; dots.replaceChildren(); sparks.length = 0; });
  let ai = false, seen = false, last = 0, wait = 0, raf = 0;
  // the dot gets its place at once, or it shows in the top left corner for one frame
  const fire = (l: Line) => { if (!l.pts.length) { const n = l.len = l.el.getTotalLength(), k = Math.max(30, Math.round(n / 14)); l.pts = Array.from({ length: k + 1 }, (_, i) => l.el.getPointAtLength((n * i) / k)); } const c = make('circle'); c.setAttribute('cx', String(l.pts[0].x)); c.setAttribute('cy', String(l.pts[0].y)); c.setAttribute('r', ai ? '5.5' : '4.5'); c.style.fill = ai ? '#ecd96f' : l.color || 'var(--paper)'; if (ai) c.style.stroke = '#1c1915'; (phone.matches ? small.dots : dots).append(c); sparks.push({ l, t: 0, c }); };
  const flash = (k: string) => { const b = (phone.matches ? small.nodes : nodes).get(k); if (!b) return; b.classList.remove('fire'); void b.offsetWidth; b.classList.add('fire'); };
  function tick(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000), live = phone.matches ? small.lines : lines, picked = !phone.matches && lit !== lines; last = now; wait -= dt;
    const far = (l: Line) => picked && !l.el.classList.contains('on');
    if (wait <= 0 && sparks.length < (ai ? 30 : 14)) { const all = live.filter((l) => l.a.startsWith('did:') && !(phone.matches && sparks.some((k) => k.l === l))), near = all.filter((l) => !far(l)), from = near.length && Math.random() < 0.6 ? near : all; if (from.length) fire(from[Math.floor(Math.random() * from.length)]); wait = ai ? 0.1 : 0.35; }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i]; s.t += dt * (ai ? 1.9 : 0.6) * Math.min(1, 420 / (s.l.len || 420));
      if (s.t >= 1) {
        s.c.remove(); sparks.splice(i, 1); if (!far(s.l)) flash(s.l.b);
        // a habit passes the signal on to a job
        if (s.l.b.startsWith('habit:')) { const out = live.filter((l) => l.a === s.l.b && far(l) === far(s.l)); if (out.length) fire(out[Math.floor(Math.random() * out.length)]); }
        continue;
      }
      const f = s.t * (s.l.pts.length - 1), k = Math.floor(f), p = s.l.pts[k], q = s.l.pts[k + 1] ?? p; if (!p) continue;
      s.c.style.opacity = far(s.l) ? '0.4' : '1';
      s.c.setAttribute('cx', String(p.x + (q.x - p.x) * (f - k))); s.c.setAttribute('cy', String(p.y + (q.y - p.y) * (f - k)));
    }
    watch(now); if (!still) raf = requestAnimationFrame(tick);
  }
  const run = () => { cancelAnimationFrame(raf); if (seen && !still && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const eye = new IntersectionObserver((l) => { for (const e of l) if ((e.target === net) !== phone.matches) seen = e.isIntersecting; run(); });
  const tree = root.querySelector<HTMLElement>('[data-tree]')!; eye.observe(net); eye.observe(tree);
  document.addEventListener('visibilitychange', run);
  const sw = root.querySelector<HTMLElement>('[data-ai]')!;
  sw.addEventListener('click', () => {
    ai = !ai; sw.setAttribute('aria-pressed', String(ai)); wait = 0;
    root.querySelector<HTMLElement>('[data-ai-note]')!.hidden = !ai;
    if (ai) fill([el('h3', 'AI adds no new lines'), el('p', 'It makes every one of them run faster. The experience and the judgement are still mine.', 'sum')]); else tell();
  });

  const size = new ResizeObserver(draw); size.observe(net); size.observe(tree);
  document.fonts?.ready.then(draw);
  const asked = () => { const id = location.hash.slice(1); if (job.has(id)) { show({ did: [], job: id }); return true; } };
  addEventListener('hashchange', asked);
  if (!asked()) show({ did: [] }); draw();
  // the hand presses real buttons, and only while nobody has picked anything
  guide(root, net, say, phone, {
    press: (key) => { const [t, id] = key?.split(':') ?? []; show(!key ? { did: [] } : t === 'job' ? { did: [], job: id } : t === 'habit' ? { did: [], habit: id as Habit } : { did: [id] }); },
    free: () => !ai && !pick.job && !pick.fam && !pick.habit && !pick.did.length,
  });
}
