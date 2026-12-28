import { templates, type Template } from './templates';
import { checkKey, commit, forgetKey, listFiles, readBytes, readText, savedKey, useKey, type Change, type FileRef } from './github';
import { closeTalk, likesFor, openTalk } from './talk';
import { DIR, problems, read, slugify, write, type Data } from './post-file';

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const all = <T extends HTMLElement = HTMLElement>(sel: string) => Array.from(document.querySelectorAll<T>(sel));
const say = (e: unknown) => (e instanceof Error ? e.message : 'Something went wrong. Try again.');

type Entry = { id: string; sha: string; data: Data; body: string };
type Upload = { bytes: Uint8Array; url: string };
/** `slot` names its unsaved copy. */
type Open = { slot: string; id: string; sha: string | null; data: Data; body: string; ownSlug: boolean };

let files: FileRef[] = [];
let entries: Entry[] = [];
let cur: Open | null = null;
let dirty = false;
let busy = false;
/** Picked but not saved yet, by repo path. */
let uploads = new Map<string, Upload>();
/** What the preview should load for an address: picked files, and covers that live in the repo. */
let shown: Record<string, string> = {};

// ---- Screens ----
function screen(name: 'lock' | 'desk' | 'pick' | 'edit') {
  all('.screen').forEach((s) => { s.hidden = s.id !== name; });
  scrollTo(0, 0);
}

// ---- Lock ----
async function enter() {
  screen('desk');
  $('desk-status').textContent = 'Getting your posts...';
  await load(await listFiles());
  $('desk-status').textContent = '';
  openTalk((id) => entries.find((x) => x.id === id)?.data.title ?? id);
}
$('lock-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const input = $<HTMLInputElement>('key');
  const btn = $('lock-form').querySelector('button')!;
  $('lock-error').textContent = '';
  btn.disabled = true;
  try {
    const value = input.value.trim();
    await checkKey(value);
    useKey(value, $<HTMLInputElement>('remember').checked);
    input.value = '';
    await enter();
  } catch (err) { screen('lock'); $('lock-error').textContent = say(err); }
  btn.disabled = false;
});
$('lock-now').addEventListener('click', () => { closeTalk(); forgetKey(); entries = []; $('lists').replaceChildren(); screen('lock'); $('key').focus(); });

// ---- Desk ----
const NOW = 'src/data/reading-now.json';
async function load(list: FileRef[]) {
  files = list;
  const known = new Map(entries.map((x) => [x.sha, x]));
  const posts = files.filter((f) => new RegExp(`^${DIR}/[^_/][^/]*\\.md$`).test(f.path));
  const broken: string[] = [];
  entries = (await Promise.all(posts.map(async (f) => {
    const id = f.path.slice(DIR.length + 1, -3);
    const had = known.get(f.sha);
    if (had?.id === id) return had;
    try { return { id, sha: f.sha, ...read(await readText(f.sha)) }; } catch (e) { broken.push(id); return null; }
  }))).filter((x): x is Entry => x !== null).sort((a, b) => b.data.date.localeCompare(a.data.date));
  drawDesk(broken);
  const now = files.find((f) => f.path === NOW);
  const book = now ? JSON.parse(await readText(now.sha)) : null;
  $<HTMLInputElement>('now-title').value = book?.title ?? '';
  $<HTMLInputElement>('now-author').value = book?.author ?? '';
}
function make(tag: string, text = '', cls = '') { const el = document.createElement(tag); el.textContent = text; if (cls) el.className = cls; return el; }
function drawDesk(broken: string[] = []) {
  const box = $('lists');
  box.replaceChildren();
  for (const [kind, label] of [['review', 'Book reviews'], ['post', 'Build notes']] as const) {
    const mine = entries.filter((x) => x.data.kind === kind);
    box.append(make('h2', label));
    if (!mine.length) { box.append(make('p', 'None yet.', 'status')); continue; }
    const ul = make('ul');
    for (const x of mine) {
      const li = make('li');
      const open = make('button', x.data.title || x.id) as HTMLButtonElement;
      open.type = 'button';
      open.addEventListener('click', () => openPost(x));
      li.append(open);
      if (x.data.draft) li.append(make('span', 'Draft', 'tag'));
      else { const a = make('a', 'View', 'when') as HTMLAnchorElement; a.href = `/writing/${x.id}/`; a.target = '_blank'; li.append(a); }
      const likes = make('span', '', 'when');
      likes.dataset.likes = x.id;
      const n = likesFor(x.id);
      if (n) likes.textContent = `${n} ${n === 1 ? 'like' : 'likes'}`;
      li.append(likes, make('span', x.data.date, 'when'));
      ul.append(li);
    }
    box.append(ul);
  }
  if (broken.length) box.append(make('p', `Couldn't read: ${broken.join(', ')}. Fix ${broken.length > 1 ? 'them' : 'it'} on GitHub.`, 'error'));
  const kept = Object.values(readKept());
  $('unsaved').hidden = !kept.length;
  $('unsaved').replaceChildren(...kept.map((k) => {
    const row = make('div', '', 'notice-row');
    const p = make('p', 'You left something unsaved: ');
    p.append(make('strong', k.data.title || 'Untitled'));
    const open = make('button', 'Pick it up', 'btn') as HTMLButtonElement;
    const drop = make('button', 'Throw it away', 'quiet') as HTMLButtonElement;
    open.type = drop.type = 'button';
    open.addEventListener('click', () => { start(k); dirty = true; $('edit-status').textContent = 'Not saved yet'; });
    drop.addEventListener('click', () => { dropKept(k.slot); drawDesk(); });
    row.append(p, open, drop);
    return row;
  }));
}
$('now-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (busy) return;
  const title = $<HTMLInputElement>('now-title').value.trim();
  const author = $<HTMLInputElement>('now-author').value.trim();
  const status = $('desk-status');
  if (title && !author) { status.textContent = 'Add the author too.'; return; }
  busy = true;
  status.textContent = 'Saving...';
  try {
    await load(await commit(title ? `Reading now: ${title}` : 'Reading now: nothing', [{ path: NOW, text: `${JSON.stringify(title ? { title, author } : null, null, 2)}\n` }]));
    status.textContent = title ? 'Saved. It lands on the shelf in about a minute.' : 'Saved. The shelf will be clear in about a minute.';
  } catch (err) { status.textContent = say(err); }
  busy = false;
});

// ---- Keep unsaved text if the tab closes ----
const KEPT = 'vault:unsaved';
function readKept(): Record<string, Open> { try { return JSON.parse(localStorage.getItem(KEPT) ?? '{}') ?? {}; } catch { return {}; } }
function writeKept(k: Record<string, Open>) { try { localStorage.setItem(KEPT, JSON.stringify(k)); } catch {} }
function keep() { if (cur && dirty) writeKept({ ...readKept(), [cur.slot]: cur }); }
function dropKept(slot: string) { const k = readKept(); delete k[slot]; writeKept(k); }
addEventListener('beforeunload', (e) => { if (dirty) e.preventDefault(); });

// ---- Templates ----
$('new').addEventListener('click', () => screen('pick'));
function today() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function fromTemplate(t: Template): Open {
  const data: Data = { title: '', date: today(), kind: t.kind, summary: '', art: t.art, draft: true };
  if (t.takeaway) data.takeaway = '[[One line to remember]]';
  if (t.kind === 'review') data.book = { title: '', author: '' };
  if (t.project) data.project = { name: '' };
  return { slot: `new-${Date.now()}`, id: '', sha: null, data, body: t.body, ownSlug: false };
}
all('[data-template]').forEach((b) => b.addEventListener('click', () => {
  start(fromTemplate(templates.find((t) => t.id === b.dataset.template)!));
  field('title').focus();
}));
all('[data-home]').forEach((b) => b.addEventListener('click', () => { keep(); dirty = false; cur = null; drawDesk(); screen('desk'); }));

// ---- Editor ----
const form = $<HTMLFormElement>('fields');
const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
const body = $<HTMLTextAreaElement>('body');

function openPost(x: Entry) { start({ slot: x.id, id: x.id, sha: x.sha, data: structuredClone(x.data), body: x.body, ownSlug: true }); }

async function start(p: Open) {
  cur = p;
  dirty = false;
  uploads.forEach((u) => URL.revokeObjectURL(u.url));
  uploads = new Map();
  shown = {};
  const d = p.data;
  form.reset();
  const set = (name: string, v: unknown) => { field(name).value = v === undefined || v === null ? '' : String(v); };
  set('title', d.title); set('summary', d.summary); set('date', d.date); set('slug', p.id); set('takeaway', d.takeaway); set('art', d.art ?? (d.kind === 'review' ? 'book' : 'laptop'));
  field('slug').readOnly = p.sha !== null;
  set('book.title', d.book?.title); set('book.author', d.book?.author); set('book.rating', d.book?.rating); set('book.jacket', d.book?.jacket);
  field('hasProject').checked = !!d.project;
  set('project.name', d.project?.name); set('project.blurb', d.project?.blurb); set('project.stack', d.project?.stack?.join(', '));
  set('project.live', d.project?.live); set('project.repo', d.project?.repo); set('demo.alt', d.project?.demo?.alt); set('demo.caption', d.project?.demo?.caption);
  body.value = p.body;
  all('[data-for]').forEach((el) => { el.hidden = el.dataset.for !== d.kind; });
  $('delete').hidden = p.sha === null;
  $('problems').hidden = true;
  $('edit-status').textContent = '';
  pane('write');
  labels();
  screen('edit');
  fit();
  send();
  // A saved cover sits beside the post, not on the live site, so fetch it for the preview.
  const cover = d.book?.cover;
  const ref = cover && files.find((f) => f.path === `${DIR}/${cover.replace(/^\.\//, '')}`);
  if (cover && ref) {
    try { const url = URL.createObjectURL(new Blob([await readBytes(ref.sha)])); if (cur === p && !shown[cover]) { shown[cover] = url; send(); } } catch {}
  }
}

function labels() {
  const d = cur!.data;
  $('publish').textContent = d.draft ? 'Publish' : 'Save changes';
  $('save-draft').textContent = d.draft ? 'Save draft' : 'Unpublish';
  $('project-fields').hidden = !d.project;
  $('cover-name').textContent = d.book?.cover ? d.book.cover.replace('./', '') : 'None, so one gets drawn.';
  $('cover-clear').hidden = !d.book?.cover;
  $('demo-name').textContent = d.project?.demo?.src ? d.project.demo.src.replace('/media/', '') : 'None';
  $('demo-clear').hidden = !d.project?.demo?.src;
  $('demo-fields').hidden = !d.project?.demo?.src;
}

/** Form to post. Fields the form doesn't know about are left as they were. */
function collect() {
  if (!cur) return;
  const v = (n: string) => field(n).value.trim();
  const d = cur.data;
  Object.assign(d, { title: v('title'), summary: v('summary'), date: v('date'), takeaway: v('takeaway') || undefined, art: v('art') || undefined });
  if (d.kind === 'review') d.book = { ...d.book, title: v('book.title'), author: v('book.author'), rating: v('book.rating') ? Number(v('book.rating')) : undefined, jacket: v('book.jacket') || undefined };
  else if (field('hasProject').checked) {
    const demo = d.project?.demo?.src ? { ...d.project.demo, alt: v('demo.alt'), caption: v('demo.caption') || undefined } : undefined;
    d.project = { ...d.project, name: v('project.name'), blurb: v('project.blurb') || undefined, stack: v('project.stack').split(',').map((s) => s.trim()).filter(Boolean), live: v('project.live') || undefined, repo: v('project.repo') || undefined, demo };
  } else delete d.project;
  cur.body = body.value;
  if (cur.sha === null) {
    if (!cur.ownSlug) field('slug').value = slugify(d.title);
    cur.id = slugify(field('slug').value);
  }
}
let timer = 0;
function changed() {
  collect();
  dirty = true;
  $('edit-status').textContent = 'Not saved yet';
  labels();
  if (!$('problems').hidden && cur) check(cur, asked);
  clearTimeout(timer);
  timer = window.setTimeout(() => { send(); keep(); }, 180);
}
field('slug').addEventListener('input', () => { if (cur) cur.ownSlug = field('slug').value !== ''; });
form.addEventListener('input', changed);
form.addEventListener('submit', (e) => e.preventDefault());

// ---- Preview ----
const frame = $<HTMLIFrameElement>('frame');
let size = 1280;
function send() {
  if (!cur || !frame.contentWindow) return;
  frame.contentWindow.postMessage({ vault: true, data: JSON.parse(JSON.stringify(cur.data)), body: cur.body, files: shown }, location.origin);
}
addEventListener('message', (e) => { if (e.origin === location.origin && e.source === frame.contentWindow && e.data?.vaultReady) send(); });
function fit() {
  const box = frame.parentElement!.getBoundingClientRect();
  if (!box.width) return;
  const scale = Math.min(1, box.width / size);
  frame.style.width = `${size}px`;
  frame.style.height = `${box.height / scale}px`;
  frame.style.transform = `translateX(${Math.max(0, (box.width - size * scale) / 2)}px) scale(${scale})`;
}
new ResizeObserver(fit).observe(frame.parentElement!);
all('[data-size]').forEach((b) => b.addEventListener('click', () => {
  size = Number(b.dataset.size);
  all('[data-size]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  fit();
}));
function pane(name: string) {
  document.querySelector<HTMLElement>('.panes')!.dataset.show = name;
  all('[data-pane]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.pane === name)));
  if (name === 'look') {
    // On a phone, show the phone view first.
    if (innerWidth <= 900) document.querySelector<HTMLElement>('[data-size="390"]')!.click();
    fit();
  }
}
all('[data-pane]').forEach((b) => b.addEventListener('click', () => pane(b.dataset.pane!)));

// ---- Formatting buttons ----
function insert(before: string, after = '', fallback = '', ownLine = false) {
  const { selectionStart: a, selectionEnd: b, value } = body;
  const picked = value.slice(a, b) || fallback;
  const lead = ownLine && a > 0 ? '\n'.repeat(Math.max(0, 2 - (/\n*$/.exec(value.slice(0, a))![0].length))) : '';
  const tail = ownLine && !value.slice(b).startsWith('\n') ? '\n\n' : '';
  body.focus();
  body.setRangeText(lead + before + picked + after + tail, a, b, 'end');
  const from = a + lead.length + before.length;
  body.setSelectionRange(from, from + picked.length);
  changed();
}
const lines = (mark: string, fallback: string) => {
  const picked = body.value.slice(body.selectionStart, body.selectionEnd);
  if (picked.includes('\n')) body.setRangeText(picked.replace(/\n(?=.)/g, `\n${mark}`), body.selectionStart, body.selectionEnd, 'select');
  insert(mark, '', fallback, true);
};
const actions: Record<string, () => void> = {
  heading: () => insert('## ', '', 'Heading', true),
  bold: () => insert('**', '**', 'bold'),
  italic: () => insert('*', '*', 'italic'),
  link: () => insert('[', '](https://)', 'link text'),
  list: () => lines('- ', 'First point'),
  quote: () => lines('> ', 'The quote'),
  code: () => insert('```ts title="example.ts"\n', '\n```', '// code goes here', true),
};
all('[data-do]').forEach((b) => b.addEventListener('click', () => actions[b.dataset.do!]()));
body.addEventListener('keydown', (e) => {
  if (!(e.metaKey || e.ctrlKey)) return;
  const act = ({ b: 'bold', i: 'italic', k: 'link' } as Record<string, string>)[e.key.toLowerCase()];
  if (act) { e.preventDefault(); actions[act](); }
});

// ---- Files ----
const picker = $<HTMLInputElement>('file');
const MB = 1024 * 1024;
let picking = '';
all('[data-pick]').forEach((b) => b.addEventListener('click', () => {
  picking = b.dataset.pick!;
  picker.accept = picking === 'cover' ? 'image/jpeg,image/png,image/webp' : 'image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm';
  picker.value = '';
  picker.click();
}));
/** Shrinks big photos. Redrawing also drops hidden data such as where the photo was taken. */
async function shrink(file: File, max: number): Promise<{ bytes: Uint8Array; ext: string }> {
  const img = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const k = Math.min(1, max / Math.max(img.width, img.height));
  const c = document.createElement('canvas');
  c.width = Math.round(img.width * k);
  c.height = Math.round(img.height * k);
  c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
  // Screenshots keep crisp text and see-through parts as PNG. Photos go to JPEG.
  const png = file.type !== 'image/jpeg' && max > 1200;
  const blob = await new Promise<Blob | null>((ok) => c.toBlob(ok, png ? 'image/png' : 'image/jpeg', 0.86));
  if (!blob) throw new Error("Couldn't read that image. Try a JPG or PNG.");
  return { bytes: new Uint8Array(await blob.arrayBuffer()), ext: png ? 'png' : 'jpg' };
}
picker.addEventListener('change', async () => {
  const file = picker.files?.[0];
  const open = cur;
  if (!file || !open) return;
  const status = $('edit-status');
  const kinds: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'video/mp4': 'mp4', 'video/webm': 'webm' };
  const ext = kinds[file.type];
  const still = ['jpg', 'png', 'webp'].includes(ext);
  if (!ext || (picking === 'cover' && !still)) { status.textContent = picking === 'cover' ? 'Covers need to be a JPG, PNG or WebP.' : 'Use a JPG, PNG, WebP, GIF, MP4 or WebM.'; return; }
  if (file.size > 20 * MB) { status.textContent = `That file is ${(file.size / MB).toFixed(0)} MB. Keep it under 20 MB, and under 2 MB if you can.`; return; }
  status.textContent = 'Reading the file...';
  try {
    const out = still ? await shrink(file, picking === 'cover' ? 1000 : 1600) : { bytes: new Uint8Array(await file.arrayBuffer()), ext };
    if (cur !== open) return;
    const stem = slugify(file.name.replace(/\.[^.]+$/, '')) || 'file';
    // A short stamp keeps two files with the same name apart.
    const name = `${stem}-${Date.now().toString(36).slice(-5)}.${out.ext}`;
    const mime = Object.keys(kinds).find((k) => kinds[k] === out.ext)!;
    const url = URL.createObjectURL(new Blob([out.bytes as BlobPart], { type: mime }));
    const add = (path: string, address: string) => { uploads.set(path, { bytes: out.bytes, url }); shown[address] = url; };
    if (picking === 'cover') { add(`${DIR}/${name}`, `./${name}`); open.data.book!.cover = `./${name}`; }
    else {
      add(`public/media/${name}`, `/media/${name}`);
      if (picking === 'demo') open.data.project!.demo = { alt: '', ...open.data.project!.demo, src: `/media/${name}` };
      else insert('![', `](/media/${name} "")`, 'What it shows', true);
    }
    changed();
    if (out.bytes.length > 3 * MB) status.textContent = `Added, but it's ${(out.bytes.length / MB).toFixed(1)} MB. A shorter clip or an MP4 will load faster.`;
  } catch (err) { status.textContent = say(err); }
});
$('cover-clear').addEventListener('click', () => { delete cur!.data.book!.cover; changed(); });
$('demo-clear').addEventListener('click', () => { delete cur!.data.project!.demo; changed(); });

// ---- Saving ----
/** Lists what's in the way. Runs on save, then again on each change until it's clear. */
let asked = false;
function check(p: Open, publishing: boolean) {
  const wrong = problems(p.data, p.body, publishing);
  if (p.sha === null && !p.id && p.data.title) wrong.push('Add an address using letters or numbers.');
  // Files picked before a refresh are gone, and a missing cover would stop the site from building.
  const have = (path: string) => uploads.has(path) || files.some((f) => f.path === path);
  const cover = p.data.book?.cover;
  if (cover && !have(`${DIR}/${cover.replace(/^\.\//, '')}`)) wrong.push('Choose the cover image again. It was lost when the page closed.');
  for (const [, name] of new Set((JSON.stringify(p.data) + p.body).matchAll(/\/media\/([\w.-]+)/g))) if (!have(`public/media/${name}`)) wrong.push(`Add ${name} again. It isn't on the site.`);
  const box = $('problems');
  box.hidden = !wrong.length;
  box.replaceChildren(...wrong.map((w) => make('li', w)));
  return wrong;
}
async function save(draft: boolean) {
  if (!cur || busy) return;
  collect();
  const p = cur;
  const wasLive = p.sha !== null && !p.data.draft;
  asked = !draft;
  const wrong = check(p, asked);
  if (wrong.length) { pane('write'); return; }

  const status = $('edit-status');
  busy = true;
  const buttons = [$<HTMLButtonElement>('save-draft'), $<HTMLButtonElement>('publish')];
  buttons.forEach((b) => { b.disabled = true; });
  status.textContent = 'Saving...';
  try {
    const data = { ...p.data, draft };
    // The site needs a summary to build, even on a draft.
    const text = write({ ...data, summary: data.summary || 'No summary yet.' }, p.body);
    const path = `${DIR}/${p.id}.md`;
    const used = [...uploads].filter(([f]) => text.includes(f.split('/').pop()!));
    const changes: Change[] = [{ path, text }, ...used.map(([f, u]) => ({ path: f, bytes: u.bytes }))];
    const before = p.body;
    const list = await commit(`${draft ? (wasLive ? 'Unpublish' : 'Draft') : wasLive ? 'Update' : 'Publish'}: ${p.data.title}`, changes, { [path]: p.sha });
    p.sha = list.find((f) => f.path === path)?.sha ?? null;
    p.data.draft = draft;
    used.forEach(([f]) => uploads.delete(f));
    if (cur === p) {
      collect();
      // Anything typed while it was saving still counts as unsaved.
      dirty = p.body !== before;
      field('slug').readOnly = true;
      $('delete').hidden = false;
      labels();
      send();
    }
    if (!dirty) dropKept(p.slot);
    status.textContent = draft ? (wasLive ? 'Unpublished. It leaves the site in about a minute.' : 'Draft saved.') : 'Saved. It goes live in about a minute.';
    await load(list);
    if (!draft && !wasLive) watch(p.id, p);
  } catch (err) { status.textContent = say(err); }
  buttons.forEach((b) => { b.disabled = false; });
  busy = false;
}
$('publish').addEventListener('click', () => save(false));
$('save-draft').addEventListener('click', () => save(true));
addEventListener('keydown', (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's' && cur) { e.preventDefault(); save(cur.data.draft); } });

/** Checks the live site until a new post shows up. */
async function watch(id: string, p: Open) {
  for (let i = 0; i < 20; i++) {
    await new Promise((r) => setTimeout(r, 12000));
    if (cur !== p || dirty || p.data.draft) return;
    try {
      if ((await fetch(`/writing/${id}/`, { method: 'HEAD', cache: 'no-store' })).ok) {
        const a = make('a', "It's live. Take a look.") as HTMLAnchorElement;
        a.href = `/writing/${id}/`;
        a.target = '_blank';
        $('edit-status').replaceChildren(a);
        return;
      }
    } catch {}
  }
  if (cur === p) $('edit-status').textContent = "Saved, but it isn't live yet. Check the build in Cloudflare.";
}

$('delete').addEventListener('click', async () => {
  const p = cur;
  if (!p?.sha || busy) return;
  const ask = $<HTMLDialogElement>('ask');
  $('ask-text').textContent = `Delete "${p.data.title}"? It comes off the site. GitHub's history still has a copy.`;
  ask.returnValue = '';
  ask.showModal();
  await new Promise((r) => ask.addEventListener('close', r, { once: true }));
  if (ask.returnValue !== 'yes') return;
  busy = true;
  $('edit-status').textContent = 'Deleting...';
  try {
    const path = `${DIR}/${p.id}.md`;
    const saved = entries.find((x) => x.id === p.id)?.data.book?.cover;
    // Take the cover too, unless another review uses it.
    const shared = entries.some((x) => x.id !== p.id && x.data.book?.cover === saved);
    const changes: Change[] = [{ path, remove: true }];
    if (saved && !shared) changes.push({ path: `${DIR}/${saved.replace(/^\.\//, '')}`, remove: true });
    const list = await commit(`Delete: ${p.data.title}`, changes, { [path]: p.sha });
    dirty = false;
    cur = null;
    dropKept(p.slot);
    await load(list);
    screen('desk');
    $('desk-status').textContent = 'Deleted. It leaves the site in about a minute.';
  } catch (err) { $('edit-status').textContent = say(err); }
  busy = false;
});

// ---- Go ----
(async () => {
  const saved = savedKey();
  if (!saved) { screen('lock'); return; }
  try { await checkKey(saved); await enter(); } catch (err) {
    screen('lock');
    $('lock-error').textContent = say(err);
  }
})();
