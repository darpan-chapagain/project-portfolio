// npm run check: opens the site in a real browser and tries everything. Runs on every push (.github/workflows/check.yml).
//   1. Builds the real site and opens every page, on desktop and phone, light and dark.
//   2. Builds again with sample posts (fixtures/) and tries reviews, notes, likes, comments, the vault and the game.
// The server is Cloudflare's own local runtime. GitHub is a stand-in, so nothing leaves this machine.
import { spawn, execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, readdirSync, readFileSync, rmSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { chromium } from 'playwright';

const PORT = 4411, HUB = 4412;
const site = `http://localhost:${PORT}`;
const out = '.check';
let failed = 0;
const ok = (name, pass, more = '') => { if (!pass) failed++; console.log(`${pass ? 'ok  ' : 'FAIL'} ${name}${!pass && more ? `: ${more}` : ''}`); };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (fn, ms = 10000) => { const end = Date.now() + ms; while (Date.now() < end) { if (await fn()) return true; await wait(100); } return false; };

rmSync(out, { recursive: true, force: true });
mkdirSync(out);
// Turning off telemetry keeps the run quiet and offline. TEMP builds never touch src/content.
const env = { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', WRANGLER_SEND_METRICS: 'false', CI: '1' };
const build = (extra = {}) => { rmSync('dist', { recursive: true, force: true }); rmSync('.astro', { recursive: true, force: true }); execFileSync('npm', ['run', 'build'], { env: { ...env, ...extra }, stdio: ['ignore', 'pipe', 'inherit'] }); };

// ---- A stand-in for GitHub ----
const hub = { head: 'c0', trees: { c0: {} }, blobs: {}, log: [], next: null };
const put = (buf) => { const id = createHash('sha1').update(buf).digest('hex'); hub.blobs[id] = buf; return id; };
hub.trees.c0['src/data/reading-now.json'] = put(Buffer.from('null\n'));
const hubServer = createServer(async (req, res) => {
  let raw = '';
  for await (const c of req) raw += c;
  const send = (data, status = 200) => { res.writeHead(status, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': '*' }); res.end(JSON.stringify(data)); };
  if (req.method === 'OPTIONS') return send({});
  const key = req.headers.authorization;
  const repo = '/repos/darpan-chapagain/project-portfolio';
  if (key === 'Bearer stranger' && req.url === repo) return send({ full_name: repo.slice(7), permissions: { push: false } });
  if (key !== 'Bearer owner') return send({}, 401);
  const path = req.url.slice(repo.length);
  const b = raw ? JSON.parse(raw) : {};
  if (path === '') return send({ full_name: repo.slice(7), permissions: { push: true } });
  if (path.startsWith('/git/ref/')) return send({ object: { sha: hub.head } });
  if (path.startsWith('/git/commits/')) return send({ tree: { sha: path.split('/').pop() } });
  if (path.startsWith('/git/trees/')) return send({ tree: Object.entries(hub.trees[path.split('/').pop().split('?')[0]]).map(([p, sha]) => ({ path: p, sha, type: 'blob' })) });
  if (path.startsWith('/git/blobs/')) return send({ content: hub.blobs[path.split('/').pop()].toString('base64') });
  if (path === '/git/blobs') return send({ sha: put(Buffer.from(b.content, 'base64')) });
  if (path === '/git/trees') {
    const t = { ...hub.trees[b.base_tree] };
    for (const e of b.tree) { if (e.sha === null) delete t[e.path]; else t[e.path] = e.sha ?? put(Buffer.from(e.content)); }
    hub.next = t;
    return send({ sha: 'next' });
  }
  if (path === '/git/commits') { const c = `c${hub.log.push(b.message)}`; hub.trees[c] = hub.next; return send({ sha: c }); }
  if (path.startsWith('/git/refs/')) { hub.head = b.sha; return send({}); }
  send({}, 404);
}).listen(HUB);

// ---- The site ----
let server;
async function start() {
  server = spawn('npx', ['wrangler', 'dev', '--port', String(PORT), '--persist-to', `${out}/state`, '--var', `GITHUB_API:http://localhost:${HUB}`, '--show-interactive-dev-session=false'], { env, stdio: ['ignore', 'pipe', 'pipe'], detached: true });
  let log = '';
  server.stdout.on('data', (d) => { log += d; });
  server.stderr.on('data', (d) => { log += d; });
  const up = await until(async () => { try { return (await fetch(site)).ok; } catch { return false; } }, 60000);
  if (!up) { console.log(log); throw new Error('The local server did not start.'); }
}
async function stop() { if (!server) return; const done = new Promise((r) => server.once('exit', r)); try { process.kill(-server.pid, 'SIGTERM'); } catch {} await Promise.race([done, wait(5000)]); server = null; }

const pages = (dir = 'dist', at = '') => readdirSync(dir, { withFileTypes: true }).flatMap((f) =>
  f.isDirectory() ? pages(`${dir}/${f.name}`, `${at}/${f.name}`) : f.name === 'index.html' ? [`${at}/`] : []);

const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
async function open({ width = 1280, height = 720, theme = 'light', ...rest } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, ...rest });
  await ctx.addInitScript((t) => { try { if (!localStorage.getItem('theme')) localStorage.setItem('theme', t); } catch {} }, theme);
  await ctx.route('https://api.github.com/**', async (r) => {
    const q = r.request();
    const res = await fetch(q.url().replace('https://api.github.com', `http://localhost:${HUB}`), { method: q.method(), headers: { authorization: (await q.allHeaders()).authorization ?? '' }, body: q.postData() ?? undefined });
    await r.fulfill({ status: res.status, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': '*' }, contentType: 'application/json', body: await res.text() }).catch(() => {});
  });
  const page = await ctx.newPage();
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
  return page;
}

/** Opens every page in every size and theme. Fails on script errors, sideways scrolling and missing files. */
async function crawl(list, label) {
  for (const [size, view] of Object.entries({ desktop: { width: 1280, height: 720 }, phone: { width: 390, height: 844 }, small: { width: 320, height: 640 } })) {
    for (const theme of ['light', 'dark']) {
      const page = await open({ ...view, theme });
      const missing = [];
      page.on('response', (r) => { if (r.url().startsWith(site) && r.status() >= 400) missing.push(`${r.status()} ${r.url().slice(site.length)}`); });
      const bad = [];
      for (const path of list) {
        page.errors.length = missing.length = 0;
        await page.goto(site + path, { waitUntil: 'load' });
        await page.waitForTimeout(150);
        const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        if (wide > 0) bad.push(`${path} is ${wide}px too wide`);
        if (page.errors.length) bad.push(`${path} ${page.errors[0]}`);
        if (missing.length) bad.push(`${path} ${missing[0]}`);
      }
      ok(`${label}: ${list.length} pages, ${size}, ${theme}`, !bad.length, bad.join('; '));
      await page.context().close();
    }
  }
}

function links() {
  const bad = new Set();
  for (const path of pages()) {
    const html = readFileSync(`dist${path}index.html`, 'utf8');
    if (!path.startsWith('/secret-') && !/og:image" content="[^"]+\/og\/([^"]+)"/.test(html)) bad.add(`${path} has no preview picture`);
    const own = [...html.matchAll(/(?:href|src)="(\/[^"#?]*)/g), ...html.matchAll(/og:image" content="https?:\/\/[^/]+(\/[^"]+)"/g)];
    for (const [, to] of own) {
      if (to.startsWith('//')) continue;
      // Pages made of the preview's placeholders point at files that don't exist, on purpose.
      if (path.includes('/preview/') && to.startsWith('/media/')) continue;
      const file = `dist${decodeURI(to)}`;
      if (!existsSync(file) || (to.endsWith('/') && !existsSync(`${file}index.html`)) ) { if (!existsSync(`${file}/index.html`)) bad.add(`${path} links to ${to}`); }
    }
  }
  ok('links and preview pictures all exist', !bad.size, [...bad].join('; '));
}

async function reviewsAndNotes() {
  ok('drafts stay out of the build', !existsSync('dist/writing/sample-draft') && !readFileSync('dist/rss.xml', 'utf8').includes('Hidden draft'));
  ok('the vault stays out of search', !readFileSync('dist/sitemap-0.xml', 'utf8').includes('secret-vault') && readFileSync('dist/secret-vault-only-i-know/index.html', 'utf8').includes('noindex'));
  const page = await open();
  await page.goto(`${site}/writing/`);
  ok('a spine for every review', (await page.locator('.spine').count()) === 2);
  await page.goto(`${site}/writing/sample-review/`);
  ok('the review shows its own cover', await page.locator('.photo').evaluate((i) => i.naturalWidth > 0));
  await page.goto(`${site}/build-notes/`);
  ok('build notes lists the note', (await page.locator('.nb').count()) === 1);
  await page.context().close();
}

async function talk() {
  const post = `${site}/writing/sample-review/`;
  const page = await open();
  const down = () => page.locator('.talk').scrollIntoViewIfNeeded();
  const say = () => page.locator('.say').innerText();
  await page.goto(post);
  await down();
  await page.waitForTimeout(600);
  await page.click('.like');
  ok('like counts', await until(async () => (await page.locator('.like').innerText()).replace(/\s+/g, ' ').includes('Liked 1')));
  await page.reload();
  await down();
  ok('like is remembered', await until(async () => (await page.locator('.like').getAttribute('aria-pressed')) === 'true'));
  const nasty = '<img src=x onerror="window.bad=1"> Good review';
  await page.fill('.talk [name=name]', 'Visitor');
  await page.fill('.talk [name=text]', nasty);
  await page.waitForTimeout(2600);
  await page.click('.talk form button');
  ok('comment sends', await until(async () => (await say()).startsWith('Got it')), await say());
  await page.reload();
  await down();
  await page.waitForTimeout(600);
  ok('comment waits for approval', (await page.locator('.card').count()) === 0);

  // Straight at the server, the way a bot would.
  const api = (path, body, headers = {}) => fetch(`${site}/api/${path}`, { method: body ? 'POST' : 'GET', headers: { 'Content-Type': 'application/json', Origin: site, ...headers }, body: body && JSON.stringify(body) });
  ok('other sites can\'t post', (await api('talk/sample-review/comments', { name: 'x', text: 'spam', took: 9999 }, { Origin: 'https://evil.example' })).status === 403);
  ok('no comments on pages that don\'t exist', (await api('talk/nope/comments', { name: 'x', text: 'spam', took: 9999 })).status === 404);
  await api('talk/sample-review/comments', { name: 'bot', text: 'spam', took: 9999, website: 'http://x' });
  await api('talk/sample-review/comments', { name: 'bot', text: 'spam', took: 10 });
  ok('no pass, no comment list', (await api('owner/comments')).status === 401);
  ok('a wrong key gets no pass', (await api('owner/session', {}, { Authorization: 'Bearer wrong' })).status === 401);
  ok('a stranger\'s key gets no pass', (await api('owner/session', {}, { Authorization: 'Bearer stranger' })).status === 401);
  const { pass } = await (await api('owner/session', {}, { Authorization: 'Bearer owner' })).json();
  const all = await (await api('owner/comments', null, { Authorization: `Bearer ${pass}` })).json();
  ok('bots are dropped quietly', all.comments.length === 1, JSON.stringify(all.comments));
  let last;
  for (let i = 0; i < 6; i++) last = await api('talk/second-review/comments', { name: 'Busy', text: `number ${i}`, took: 9999 });
  ok('too many comments are refused', last.status === 429);

  const vault = await unlock();
  await vault.locator('.comment', { hasText: 'Good review' }).getByText('Approve').click();
  const mine = vault.locator('.comment', { hasText: 'Good review' });
  await until(async () => (await mine.getByText('Hide').count()) === 1);
  await mine.getByText('Reply', { exact: true }).click();
  await mine.locator('textarea').fill('Thanks for reading.');
  await mine.getByText('Post reply').click();
  await until(async () => (await mine.getByText('You: Thanks').count()) === 1);
  await page.reload();
  await down();
  ok('approved comment and reply show up', await until(async () => (await page.locator('.card .text').allInnerTexts())[0] === nasty && (await page.locator('.notes .back').count()) === 1));
  ok('comments can\'t run code', (await page.evaluate(() => window.bad)) === undefined);
  await mine.getByText('Delete').click();
  await mine.getByText('Delete for good?').click();
  ok('deleting works', await until(async () => (await mine.count()) === 0));
  ok('no script errors', !page.errors.length && !vault.errors.length, [...page.errors, ...vault.errors].join('; '));
  await vault.context().close();
  await page.context().close();
}

async function unlock() {
  const page = await open({ width: 1440, height: 900 });
  await page.goto(`${site}/secret-vault-only-i-know/`);
  await page.fill('#key', 'owner');
  await page.click('#lock .btn');
  await until(async () => (await page.locator('#talk h2').count()) > 0 && !(await page.locator('#talk .status', { hasText: 'Getting' }).count()));
  return page;
}

async function vault() {
  const page = await open({ width: 1440, height: 900 });
  await page.goto(`${site}/secret-vault-only-i-know/`);
  await page.fill('#key', 'wrong');
  await page.click('#lock .btn');
  ok('vault refuses a wrong key', await until(async () => (await page.locator('#lock-error').innerText()).includes('wrong')) && !(await page.isVisible('#desk')));
  await page.context().close();

  const v = await unlock();
  const status = () => v.locator('#edit-status').innerText();
  const saved = () => until(async () => /live in|Draft saved/.test(await status()));
  await v.click('#new');
  await v.click('[data-template=full-review]');
  await v.click('#publish');
  ok('prompts block publishing', (await v.locator('#problems li').count()) >= 4 && !hub.log.length);
  await v.fill('[name=title]', 'It\'s a "test": #1');
  await v.fill('[name=summary]', 'Summary: with a colon.');
  await v.fill('[name="book.title"]', 'Sample Book');
  await v.fill('[name="book.author"]', 'Author Name');
  await v.selectOption('[name="book.rating"]', '4.5');
  const [chooser] = await Promise.all([v.waitForEvent('filechooser'), v.click('[data-pick=cover]')]);
  await chooser.setFiles('scripts/check/fixtures/cover.jpg');
  ok('preview shows the cover', await until(() => v.frameLocator('#frame').locator('#review [data-photo] img').evaluate((i) => i.naturalWidth > 0)));
  await v.click('#save-draft');
  ok('draft saves', await saved(), await status());
  await v.fill('#body', 'Real words.');
  await v.fill('[name=takeaway]', '');
  await v.click('#publish');
  ok('post publishes', await until(async () => (await status()).includes('live')), await status());
  const files = hub.trees[hub.head];
  const md = hub.blobs[files['src/content/writing/its-a-test-1.md']]?.toString() ?? '';
  ok('post and cover are saved', md.includes('draft: false') && Object.keys(files).some((f) => /writing\/cover-\w+\.jpg$/.test(f)), md);
  ok('vault has no script errors', !v.errors.length, v.errors.join('; '));
  await v.context().close();
}

// Plays the side-scroller: a computer player has to finish every level, then the real page runs for a moment.
async function walk() {
  const page = await open();
  await page.goto(`${site}/play/walk/?debug`);
  ok('the side-scroller loads', await until(() => page.evaluate(() => !!window.__run)));
  const runs = await page.evaluate(() => Array.from({ length: window.__run.levels }, (_, n) => window.__run.sim(n)));
  ok(`the side-scroller can be finished, all ${runs.length} levels`, runs.length === 6 && runs.every((r) => r.clear), JSON.stringify(runs));
  await page.click('[data-begin]');
  await page.keyboard.down('ArrowRight');
  await page.waitForTimeout(700);
  await page.keyboard.up('ArrowRight');
  ok('the keys move him', !page.errors.length && (await page.evaluate(() => window.__run.world().p.x)) > 60, page.errors[0] ?? 'he stood still');
  await page.context().close();
}

// Plays every page of the sketchbook by copying its guiding hand. If the hand is wrong, or a page can't be
// finished, this fails.
async function game() {
  const page = await open();
  await page.goto(`${site}/play/sketchbook/?debug`);
  ok('the sketchbook loads', await until(() => page.evaluate(() => !!window.__sketch)));
  const at = () => page.evaluate(() => window.__sketch.at());
  const point = async (p) => { const r = await page.locator('.sketch > .book #stage').boundingBox(); return [r.x + (p.x / 320) * r.width, r.y + (p.y / 180) * r.height]; };
  const began = Date.now(), seen = new Set(), stuck = [];
  let now = await at(), since = Date.now();
  while (Date.now() - began < 420000) {
    const next = await at();
    if (next !== now) { seen.add(now); now = next; since = Date.now(); if (now === '-1:0') break; }
    if (Date.now() - since > 60000) { stuck.push(now); await page.evaluate(() => window.__sketch.skip()); await page.waitForTimeout(300); continue; }
    if (Date.now() - since < 900) { await page.waitForTimeout(100); continue; }
    const path = await page.evaluate(() => window.__sketch.scene().guide?.() ?? null);
    if (!path) { await page.waitForTimeout(60); continue; }
    if (now === '5:0') await page.waitForTimeout(330); // the rice: the hand shows up just before the right moment
    await page.mouse.move(...(await point(path[0])));
    await page.mouse.down();
    if (path.length === 3) await page.waitForTimeout(1800); // press and hold
    else for (const p of path.slice(1)) await page.mouse.move(...(await point(p)));
    await page.mouse.up();
    await page.waitForTimeout(120);
  }
  ok(`the sketchbook plays through all ${seen.size} pages`, !page.errors.length && !stuck.length && seen.size === 27, page.errors[0] ?? `stuck on ${stuck.join(', ') || now}, ${seen.size} pages done`);
  await page.context().close();
}

try {
  console.log('The real site');
  build();
  links();
  await start();
  await crawl(pages().filter((p) => !p.includes('/preview/')), 'real');
  await stop();
  console.log('\nWith sample posts');
  build({ WRITING_DIR: './scripts/check/fixtures' });
  links();
  await start();
  await crawl(['/', ...pages().filter((p) => /^\/(writing|build-notes)\//.test(p))], 'samples');
  await reviewsAndNotes();
  await talk();
  await vault();
  await walk();
  await game();
} catch (e) {
  failed++;
  console.log(`FAIL stopped early: ${e.stack ?? e}`);
} finally {
  await stop();
  await browser.close();
  hubServer.close();
  // Leave no sample posts behind in dist, in case someone deploys by hand next.
  for (const d of ['dist', '.astro', out]) rmSync(d, { recursive: true, force: true });
}
console.log(failed ? `\n${failed} failed` : '\nAll good');
process.exit(failed ? 1 : 0);
