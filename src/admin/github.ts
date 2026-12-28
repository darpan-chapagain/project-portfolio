// The admin's only backend: the site's own GitHub repo. Every save is one commit to the branch Cloudflare deploys.
// The key (a fine-grained token) stays in this browser. It goes to api.github.com, and once per unlock
// to the site's own worker, which checks it with GitHub and hands back a 12 hour pass for the comments (talk.ts).
export const REPO = 'darpan-chapagain/project-portfolio';
export const BRANCH = 'website';
const API = `https://api.github.com/repos/${REPO}`;
const KEY = 'vault:key';

export type Change = { path: string; text?: string; bytes?: Uint8Array; remove?: boolean };
export type FileRef = { path: string; sha: string };

let key = '';
export function savedKey() {
  try { return sessionStorage.getItem(KEY) ?? localStorage.getItem(KEY) ?? ''; } catch { return ''; }
}
export function useKey(value: string, remember: boolean) {
  key = value;
  try { (remember ? localStorage : sessionStorage).setItem(KEY, value); } catch {}
}
export const currentKey = () => key;
export function forgetKey() {
  key = '';
  try { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); } catch {}
}

export class GitHubError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

async function call<T>(path: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(API + path, {
      method: init.method ?? 'GET',
      cache: 'no-store',
      headers: { Authorization: `Bearer ${key}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
    });
  } catch {
    throw new GitHubError(0, "Can't reach GitHub. Check your connection and try again.");
  }
  if (res.ok) return res.json();
  if (res.status === 401) throw new GitHubError(401, 'GitHub says this key is wrong or has expired.');
  if (res.status === 403 || res.status === 404) throw new GitHubError(res.status, "This key can't write to the site's repo. It needs Contents set to Read and write.");
  if (res.status === 409 || res.status === 422) throw new GitHubError(res.status, 'The site changed while you were saving. Press save again.');
  throw new GitHubError(res.status, `GitHub had a problem (${res.status}). Try again in a minute.`);
}

/** Throws unless the key can write to the repo. */
export async function checkKey(value: string) {
  key = value;
  const repo = await call<{ permissions?: { push?: boolean } }>('');
  if (!repo.permissions?.push) throw new GitHubError(403, "This key can't write to the site's repo.");
}

type Head = { commit: string; tree: string; files: FileRef[] };
async function head(): Promise<Head> {
  const ref = await call<{ object: { sha: string } }>(`/git/ref/heads/${BRANCH}`);
  const commit = await call<{ tree: { sha: string } }>(`/git/commits/${ref.object.sha}`);
  const tree = await call<{ tree: { path: string; sha: string; type: string }[] }>(`/git/trees/${commit.tree.sha}?recursive=1`);
  return { commit: ref.object.sha, tree: commit.tree.sha, files: tree.tree.filter((t) => t.type === 'blob') };
}
export const listFiles = async () => (await head()).files;

const toBytes = (b64: string) => Uint8Array.from(atob(b64.replace(/\s/g, '')), (c) => c.charCodeAt(0));
function toBase64(bytes: Uint8Array) {
  let out = '';
  for (let i = 0; i < bytes.length; i += 0x8000) out += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(out);
}
export async function readBytes(sha: string) {
  return toBytes((await call<{ content: string }>(`/git/blobs/${sha}`)).content);
}
export const readText = async (sha: string) => new TextDecoder().decode(await readBytes(sha));

/**
 * One commit with every change in it, so the site deploys once.
 * `expect` maps a path to the version you opened (null for "must not exist yet"). Refuses if someone changed it since.
 */
export async function commit(message: string, changes: Change[], expect: Record<string, string | null> = {}) {
  const now = await head();
  const shas = new Map(now.files.map((f) => [f.path, f.sha]));
  for (const [path, sha] of Object.entries(expect)) {
    if ((shas.get(path) ?? null) !== sha) {
      throw new GitHubError(409, sha === null
        ? 'There is already a post at this address. Change the address and save again.'
        : 'This post was changed somewhere else since you opened it. Copy your text, go back and open it again.');
    }
  }
  const tree = [];
  for (const c of changes) {
    if (c.remove) { if (shas.has(c.path)) tree.push({ path: c.path, mode: '100644', type: 'blob', sha: null }); continue; }
    if (c.bytes) {
      const blob = await call<{ sha: string }>('/git/blobs', { method: 'POST', body: { content: toBase64(c.bytes), encoding: 'base64' } });
      tree.push({ path: c.path, mode: '100644', type: 'blob', sha: blob.sha });
    } else tree.push({ path: c.path, mode: '100644', type: 'blob', content: c.text });
  }
  const made = await call<{ sha: string }>('/git/trees', { method: 'POST', body: { base_tree: now.tree, tree } });
  const done = await call<{ sha: string }>('/git/commits', { method: 'POST', body: { message, tree: made.sha, parents: [now.commit] } });
  await call(`/git/refs/heads/${BRANCH}`, { method: 'PATCH', body: { sha: done.sha, force: false } });
  return listFiles();
}
