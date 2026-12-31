// The phone version of the network: one job at a time, with room to read. web.ts decides what's picked and runs the signals.
// Job view:  the job, its three habits, then a card for each piece of work. Threads run down the left side, one for each habit.
// Work view: up to three things he did, the jobs they add up to, then the habits behind them.
import type { Data, Did, Job, Line, Pick } from './web';
import type { Habit } from '../data/web';

type Api = { data: Data; show: (p: Pick) => void; found: () => Job[]; adds: (ids: string[]) => Job[]; almost: (ids: string[]) => { j: Job; miss: Habit[] }[]; group: (id: string) => string };
const first = 'product-manager';
const inks = ['#c8603f', '#5f7fa8', '#d9a62e'];

export function phoneMap(box: HTMLElement, { data, show, found, adds, almost, group }: Api) {
  const $ = <T extends HTMLElement>(q: string) => box.querySelector<T>(q)!;
  const tree = $('[data-tree]'), svg = box.querySelector('[data-tree] > svg')!, body = $('[data-body]'), open = $('[data-open]'), name = $('[data-open-name]'), sheet = $<HTMLDialogElement>('[data-sheet]'), list = $('[data-list]');
  const did = new Map(data.did.map((d) => [d.id, d])), habit = new Map(data.habits.map((h) => [h.id, h])), job = new Map(data.jobs.map((j) => [j.id, j]));
  const el = (tag: string, cls = '', text = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const button = (cls: string, text: string, go: () => void) => { const b = el('button', cls, text) as HTMLButtonElement; b.type = 'button'; b.addEventListener('click', go); return b; };
  const make = <K extends keyof SVGElementTagNameMap>(k: K) => document.createElementNS('http://www.w3.org/2000/svg', k);
  const nodes = new Map<string, HTMLElement>(), lines: Line[] = [], dots = make('g');
  let pick: Pick = { did: [] }, tab: 'job' | 'did' = 'job', paths: { line: Line; from: HTMLElement; to: HTMLElement; rail?: number }[] = [];

  const node = (key: string, e: HTMLElement) => { nodes.set(key, e); return e; };
  function thread(a: string, b: string, from: HTMLElement, to: HTMLElement, color: string, rail?: number) {
    const p = make('path'); p.style.stroke = color; svg.insertBefore(p, dots);
    const line: Line = { a, b, el: p, pts: [], color }; lines.push(line); paths.push({ line, from, to, rail });
  }
  function draw() {
    const o = tree.getBoundingClientRect(); if (!o.width) return;
    const under = Math.max(0, ...paths.filter((p) => p.rail !== undefined).map((p) => p.to.getBoundingClientRect().bottom - o.y));
    for (const { line, from, to, rail } of paths) {
      const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), bx = b.x + b.width / 2 - o.x;
      line.pts = [];
      if (rail === undefined) { const x = a.x + a.width / 2 - o.x, y = a.y - o.y + (a.y > b.y ? 2 : a.height - 2), y1 = b.y - o.y + (a.y > b.y ? b.height - 2 : 2); line.el.setAttribute('d', `M${x} ${y}V${y1}`); continue; }
      // from the sentence, left to its thread, up the side, then across to the habit. Each thread crosses at its own height, so they never touch.
      const x = 6 + rail * 13, y = a.y + 13 - o.y, x0 = a.x - o.x - 10, level = under + 14 + rail * 11, q = 9;
      line.el.setAttribute('d', `M${x0} ${y}H${x + q}Q${x} ${y} ${x} ${y - q}V${level + q}Q${x} ${level} ${x + q} ${level}H${bx - q}Q${bx} ${level} ${bx} ${level - q}V${b.bottom - o.y - 2}`);
    }
  }

  const sentence = (label: string, text: string, color: string) => { const p = el('p', 'proof'); p.style.setProperty('--c', color); p.append(el('b', '', label), ` ${text}`); return p; };
  const row = (cls: string, ...kids: HTMLElement[]) => { const r = el('div', cls); r.append(...kids); return r; };
  const seeLink = (j: Job) => { const a = el('a', '', j.see.text) as HTMLAnchorElement; a.href = j.see.href; return a; };

  function jobView(j: Job) {
    const card = node(`job:${j.id}`, el('div', 'big')); card.append(el('h3', '', j.name), el('p', '', j.sum), seeLink(j));
    const ovals = j.needs.map((h, i) => { const o = node(`habit:${h}`, el('div', 'oval', habit.get(h)!.name)); o.style.borderColor = inks[i]; return o; });
    const cards = j.from.map((id) => {
      const d = did.get(id)!, c = node(`did:${id}`, el('div', 'work')), h = el('h4', '', d.name); h.append(el('span', '', d.place)); c.append(h);
      j.needs.forEach((n, i) => { if (!d.links[n]) return; const p = sentence(habit.get(n)!.name, d.links[n]!, inks[i]); c.append(p); thread(`did:${id}`, `habit:${n}`, p, ovals[i], inks[i], i); });
      const others = data.jobs.filter((o) => o.from.includes(id)).length - 1;
      if (others > 0) c.append(button('more', `See ${others} more ${others === 1 ? 'job' : 'jobs'} from this`, () => { show({ did: [id] }); toTop(); }));
      return c;
    });
    j.needs.forEach((n, i) => thread(`habit:${n}`, `job:${j.id}`, ovals[i], card, inks[i]));
    body.replaceChildren(card, row('ovals', ...ovals), row('works', ...cards));
    name.textContent = j.name;
  }

  function workView() {
    const ids = pick.did, mix = pick.mix !== undefined ? data.surprises[pick.mix] : undefined;
    name.textContent = ids.length ? 'Change what I did' : 'Choose from the list';
    if (!ids.length) { const e = el('div', 'big'); e.append(el('h3', '', 'Pick something I did'), el('p', '', 'Pick one to see which jobs it helps make. Pick two or three to see what they add up to.')); body.replaceChildren(e); return; }
    const tops = ids.map((id, i) => { const d = did.get(id)!, c = node(`did:${id}`, el('div', 'top-did', d.name)); c.style.borderColor = inks[i]; return c; });
    const more = ids.length < 3 && !mix ? [button('more-did', '+ Add', () => sheetFor('did'))] : [];
    const card = node('sum', el('div', 'big')), got = ids.length > 1 ? adds(ids) : found(), near = almost(ids)[0];
    const chips = (l: Job[]) => {
      const c = el('div', 'chips'), put = (n: number) => c.replaceChildren(...l.slice(0, n).map((j) => button('', j.name, () => { show({ did: [], job: j.id }); toTop(); })), ...(l.length > n ? [button('all', `Show all ${l.length}`, () => put(l.length))] : []));
      put(l.length > 8 ? 6 : 8); return c;
    };
    if (mix) card.append(el('h3', '', `They share: ${habit.get(mix.habit)!.name}`), el('p', '', mix.why));
    else if (ids.length === 1) card.append(el('h3', '', `Helps make ${got.length} ${got.length === 1 ? 'job' : 'jobs'}`), chips(got));
    else if (got.length) card.append(el('h3', '', `Adds up to ${got.length} ${got.length === 1 ? 'job' : 'jobs'}`), chips(got));
    else if (near) card.append(el('h3', '', `Almost ${near.j.name}`), el('p', '', `It still needs "${habit.get(near.miss[0])!.name}".`), chips([near.j]));
    else card.append(el('h3', '', "These don't meet in one job"), el('p', '', "Each one is useful, just not together. Change one of them and try again."));
    ids.forEach((id, i) => thread(`did:${id}`, 'sum', tops[i], card, inks[i]));
    const shown = data.habits.filter((h) => mix ? h.id === mix.habit : ids.some((i) => did.get(i)!.links[h.id]));
    // what they share comes first
    const count = (h: Habit) => ids.filter((i) => did.get(i)!.links[h]).length;
    shown.sort((a, b) => count(b.id) - count(a.id));
    const cards = shown.map((h) => { const c = el('div', 'work'); c.append(el('h4', '', h.name)); ids.forEach((id, i) => { const d = did.get(id) as Did; if (d.links[h.id]) c.append(sentence(d.name, d.links[h.id]!, inks[i])); }); return c; });
    body.replaceChildren(row('tops', ...tops, ...more), card, row('works flat', ...cards));
  }

  // ---- the list to pick from ----
  function sheetFor(kind: 'job' | 'did') {
    const draft = new Set(pick.mix === undefined ? pick.did : []);
    $('[data-sheet-title]').textContent = kind === 'job' ? 'Pick a job' : 'Pick up to 3';
    const all = kind === 'job' ? data.jobs.map((j) => ({ id: j.id, name: j.name, in: group(j.group) })) : data.did.map((d) => ({ id: d.id, name: d.name, in: d.place }));
    list.replaceChildren(...[...new Set(all.map((x) => x.in))].flatMap((g) => [el('h4', '', g), row('chips', ...all.filter((x) => x.in === g).map((x) => {
      const b = button('', x.name, () => {
        if (kind === 'job') { sheet.close(); show({ did: [], job: x.id }); toTop(); return; }
        if (draft.has(x.id)) draft.delete(x.id); else { if (draft.size === 3) return; draft.add(x.id); }
        list.querySelectorAll<HTMLButtonElement>('button').forEach((o) => { const on = draft.has(o.dataset.id!); o.setAttribute('aria-pressed', String(on)); o.disabled = draft.size === 3 && !on; });
        tab = 'did'; show({ did: [...draft] });
      });
      b.dataset.id = x.id; b.setAttribute('aria-pressed', String(kind === 'job' ? x.id === (pick.job ?? first) : draft.has(x.id))); b.disabled = kind === 'did' && draft.size === 3 && !draft.has(x.id); return b;
    }))]));
    sheet.showModal(); list.scrollTop = 0; list.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: 'center' });
  }
  $('[data-done]').addEventListener('click', () => { sheet.close(); toTop(); });
  sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); });
  open.addEventListener('click', () => sheetFor(tab));

  /** Back to the top of the tree when the reader has scrolled past it. */
  const toTop = () => { const bar = $('.bar').getBoundingClientRect(); if (tree.getBoundingClientRect().top < bar.bottom - 4 || pick.mix !== undefined) scrollBy({ top: tree.getBoundingClientRect().top - bar.height - 90, behavior: 'instant' }); };
  box.querySelectorAll<HTMLElement>('[data-step]').forEach((b) => b.addEventListener('click', () => { const i = data.jobs.findIndex((j) => j.id === (pick.job ?? first)), n = data.jobs.length; show({ did: [], job: data.jobs[(i + Number(b.dataset.step) + n) % n].id }); toTop(); }));
  box.querySelectorAll<HTMLElement>('[data-tab]').forEach((b) => b.addEventListener('click', () => { tab = b.dataset.tab as typeof tab; show(tab === 'job' ? { did: [], job: first } : { did: [] }); if (tab === 'did') sheetFor('did'); }));

  function render(next: Pick) {
    pick = next; if (pick.did.length) tab = 'did'; else if (pick.job) tab = 'job';
    nodes.clear(); lines.length = 0; paths = []; svg.replaceChildren(dots); dots.replaceChildren();
    if (tab === 'did') workView(); else jobView(job.get(pick.job ?? first)!);
    box.dataset.view = tab;
    box.querySelectorAll<HTMLElement>('[data-tab]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tab === tab)));
    draw();
  }
  return { render, draw, nodes, lines, dots, toTop };
}
