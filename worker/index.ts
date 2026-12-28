// The small server behind likes and comments. Everything else on the site is still static files.
// One Durable Object ("Talk") holds it all in its own SQLite database, so there is nothing to set up in Cloudflare.
import { DurableObject } from 'cloudflare:workers';

const REPO = 'darpan-chapagain/project-portfolio';
const HOUR = 3600_000;
const LIMITS = { name: 40, text: 2000, body: 16_000, waiting: 300 };

interface Env {
  ASSETS: { fetch(req: Request | string): Promise<Response> };
  TALK: DurableObjectNamespace<Talk>;
  /** Only set by the automatic checks, to stand in for GitHub. */
  GITHUB_API?: string;
}
type Row = { id: number; post: string; name: string; text: string; at: number; status: 'waiting' | 'shown'; reply: string | null };

const hex = (b: ArrayBuffer | Uint8Array) => [...new Uint8Array(b as ArrayBuffer)].map((x) => x.toString(16).padStart(2, '0')).join('');
const sha = async (s: string) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));

export class Talk extends DurableObject<Env> {
  sql: SqlStorage;
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS likes (post TEXT, visitor TEXT, PRIMARY KEY (post, visitor)) WITHOUT ROWID;
      CREATE TABLE IF NOT EXISTS comments (id INTEGER PRIMARY KEY AUTOINCREMENT, post TEXT NOT NULL, name TEXT NOT NULL, text TEXT NOT NULL, at INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'waiting', reply TEXT);
      CREATE INDEX IF NOT EXISTS comments_post ON comments (post, status);
      CREATE TABLE IF NOT EXISTS hits (who TEXT, what TEXT, at INTEGER);
      CREATE INDEX IF NOT EXISTS hits_who ON hits (who, what, at);
      CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, until INTEGER);
      CREATE TABLE IF NOT EXISTS salt (day TEXT PRIMARY KEY, value TEXT);
    `);
  }

  /** True when this address may still do this. Addresses are stored scrambled with a salt that is thrown away daily. */
  async allow(ip: string, what: string, max: number, windowMs: number) {
    const now = Date.now();
    const day = new Date(now).toISOString().slice(0, 10);
    this.sql.exec('DELETE FROM salt WHERE day <> ?', day);
    this.sql.exec('INSERT OR IGNORE INTO salt VALUES (?, ?)', day, hex(crypto.getRandomValues(new Uint8Array(16))));
    const { value } = this.sql.exec<{ value: string }>('SELECT value FROM salt WHERE day = ?', day).one();
    const who = await sha(value + ip);
    this.sql.exec('DELETE FROM hits WHERE at < ?', now - 24 * HOUR);
    const { n } = this.sql.exec<{ n: number }>('SELECT count(*) AS n FROM hits WHERE who = ? AND what = ? AND at > ?', who, what, now - windowMs).one();
    if (n >= max) return false;
    this.sql.exec('INSERT INTO hits VALUES (?, ?, ?)', who, what, now);
    return true;
  }

  read(post: string, visitor: string) {
    const { n } = this.sql.exec<{ n: number }>('SELECT count(*) AS n FROM likes WHERE post = ?', post).one();
    const liked = this.sql.exec('SELECT 1 FROM likes WHERE post = ? AND visitor = ?', post, visitor).toArray().length > 0;
    const comments = this.sql.exec<Pick<Row, 'id' | 'name' | 'text' | 'at' | 'reply'>>("SELECT id, name, text, at, reply FROM comments WHERE post = ? AND status = 'shown' ORDER BY id LIMIT 500", post).toArray();
    return { likes: n, liked, comments };
  }
  like(post: string, visitor: string, on: boolean) {
    if (on) this.sql.exec('INSERT OR IGNORE INTO likes VALUES (?, ?)', post, visitor);
    else this.sql.exec('DELETE FROM likes WHERE post = ? AND visitor = ?', post, visitor);
    return this.sql.exec<{ n: number }>('SELECT count(*) AS n FROM likes WHERE post = ?', post).one().n;
  }
  comment(post: string, name: string, text: string) {
    const { n } = this.sql.exec<{ n: number }>("SELECT count(*) AS n FROM comments WHERE status = 'waiting'").one();
    if (n >= LIMITS.waiting) return false;
    // A double press shouldn't leave two copies.
    const twin = this.sql.exec('SELECT 1 FROM comments WHERE post = ? AND name = ? AND text = ?', post, name, text).toArray();
    if (!twin.length) this.sql.exec('INSERT INTO comments (post, name, text, at) VALUES (?, ?, ?, ?)', post, name, text, Date.now());
    return true;
  }

  async openSession() {
    const token = hex(crypto.getRandomValues(new Uint8Array(32)));
    this.sql.exec('DELETE FROM sessions WHERE until < ?', Date.now());
    this.sql.exec('INSERT INTO sessions VALUES (?, ?)', await sha(token), Date.now() + 12 * HOUR);
    return token;
  }
  async isOwner(token: string) {
    return this.sql.exec('SELECT 1 FROM sessions WHERE token = ? AND until > ?', await sha(token), Date.now()).toArray().length > 0;
  }
  async closeSession(token: string) { this.sql.exec('DELETE FROM sessions WHERE token = ?', await sha(token)); }

  all() {
    const likes = this.sql.exec<{ post: string; n: number }>('SELECT post, count(*) AS n FROM likes GROUP BY post').toArray();
    return { comments: this.sql.exec<Row>("SELECT * FROM comments ORDER BY status = 'waiting' DESC, id DESC LIMIT 1000").toArray(), likes };
  }
  change(id: number, action: string, reply?: string) {
    if (action === 'delete') this.sql.exec('DELETE FROM comments WHERE id = ?', id);
    else if (action === 'show') this.sql.exec("UPDATE comments SET status = 'shown' WHERE id = ?", id);
    else if (action === 'hide') this.sql.exec("UPDATE comments SET status = 'waiting' WHERE id = ?", id);
    // Replying to a comment also shows it.
    else if (action === 'reply') this.sql.exec("UPDATE comments SET reply = ?, status = CASE WHEN ? IS NULL THEN status ELSE 'shown' END WHERE id = ?", reply || null, reply || null, id);
    else return false;
    return true;
  }
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
const no = (status: number, error: string) => json({ error }, status);

async function body(req: Request): Promise<Record<string, unknown> | null> {
  if (!req.headers.get('Content-Type')?.startsWith('application/json')) return null;
  const text = await req.text();
  if (text.length > LIMITS.body) return null;
  try { const v = JSON.parse(text); return v && typeof v === 'object' && !Array.isArray(v) ? v : null; } catch { return null; }
}
/** Trims, drops invisible control characters and squeezes piles of blank lines. */
const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').replace(/\n{3,}/g, '\n\n').trim().slice(0, max) : '';

/** The vault trades its GitHub key for a 12 hour pass. The key is checked with GitHub once and never stored. */
async function ownsRepo(key: string, env: Env) {
  const res = await fetch(`${env.GITHUB_API ?? 'https://api.github.com'}/repos/${REPO}`, { headers: { Authorization: `Bearer ${key}`, Accept: 'application/vnd.github+json', 'User-Agent': 'darpan-chapagain-site' } });
  if (!res.ok) return false;
  const repo = await res.json<{ full_name?: string; permissions?: { push?: boolean } }>();
  return repo.full_name === REPO && repo.permissions?.push === true;
}

async function api(req: Request, env: Env, url: URL): Promise<Response> {
  const talk = env.TALK.get(env.TALK.idFromName('talk'));
  const ip = req.headers.get('CF-Connecting-IP') ?? 'local';
  // Browsers always say where a write comes from. Only take writes from the site itself.
  if (req.method !== 'GET' && req.headers.get('Origin') !== url.origin) return no(403, 'Not from here.');
  const bearer = /^Bearer ([\w-]{1,300})$/.exec(req.headers.get('Authorization') ?? '')?.[1] ?? '';

  if (url.pathname === '/api/owner/session') {
    if (req.method === 'DELETE') { await talk.closeSession(bearer); return json({ ok: true }); }
    if (req.method !== 'POST') return no(405, 'No.');
    if (!(await talk.allow(ip, 'unlock', 20, HOUR))) return no(429, 'Too many tries. Wait an hour.');
    if (!bearer || !(await ownsRepo(bearer, env))) return no(401, 'That key doesn\'t open this.');
    return json({ pass: await talk.openSession() });
  }
  if (url.pathname.startsWith('/api/owner/')) {
    if (!bearer || !(await talk.isOwner(bearer))) return no(401, 'Unlock the vault again.');
    if (url.pathname === '/api/owner/comments' && req.method === 'GET') return json(await talk.all());
    const id = /^\/api\/owner\/comments\/(\d{1,12})$/.exec(url.pathname)?.[1];
    if (id && req.method === 'POST') {
      const b = await body(req);
      if (!b || !(await talk.change(Number(id), String(b.action), clean(b.reply, LIMITS.text)))) return no(400, 'Something was missing.');
      return json(await talk.all());
    }
    return no(404, 'Not found.');
  }

  const m = /^\/api\/talk\/([a-z0-9][a-z0-9-]{0,99})(\/like|\/comments)?$/.exec(url.pathname);
  if (!m) return no(404, 'Not found.');
  const [, post, part] = m;
  const isVisitor = (v: unknown): v is string => typeof v === 'string' && /^[a-f0-9]{32}$/.test(v);

  if (!part) {
    if (req.method !== 'GET') return no(405, 'No.');
    const visitor = url.searchParams.get('visitor');
    return json(await talk.read(post, isVisitor(visitor) ? visitor : ''));
  }
  if (req.method !== 'POST') return no(405, 'No.');
  const b = await body(req);
  if (!b) return no(400, 'Something was missing.');
  // Only posts that are really on the site.
  if (!(await env.ASSETS.fetch(new Request(`${url.origin}/writing/${post}/`))).ok) return no(404, 'Not found.');

  if (part === '/like') {
    if (!isVisitor(b.visitor)) return no(400, 'Something was missing.');
    if (!(await talk.allow(ip, 'like', 60, HOUR))) return no(429, 'That\'s a lot of likes. Try again later.');
    return json({ likes: await talk.like(post, b.visitor, b.on === true) });
  }

  const name = clean(b.name, LIMITS.name).replace(/\n/g, ' ');
  const text = clean(b.text, LIMITS.text);
  if (!name || text.length < 2) return no(400, 'Add your name and a comment.');
  // Bots fill the hidden box or send the form the moment it loads. Let them think it worked.
  if (b.website || !(typeof b.took === 'number' && b.took > 2500)) return json({ ok: true }, 202);
  if (!(await talk.allow(ip, 'comment', 5, HOUR))) return no(429, 'You\'ve sent a few already. Try again in an hour.');
  if (!(await talk.comment(post, name, text))) return no(503, 'Comments are full right now. Try email instead.');
  return json({ ok: true }, 202);
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    try { return await api(req, env, url); } catch (e) { console.error(e instanceof Error ? e.message : 'failed'); return no(500, 'Something broke. Try again in a minute.'); }
  },
};
