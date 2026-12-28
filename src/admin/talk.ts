// Comments and likes in the vault. Uses a short-lived pass from worker/index.ts, never the key itself.
import { currentKey } from './github';

type Comment = { id: number; post: string; name: string; text: string; at: number; status: 'waiting' | 'shown'; reply: string | null };
type All = { comments: Comment[]; likes: { post: string; n: number }[] };

let pass = '';
const box = document.getElementById('talk')!;
const make = (tag: string, text = '', cls = '') => { const el = document.createElement(tag); el.textContent = text; if (cls) el.className = cls; return el; };

async function call<T>(path: string, method = 'GET', body?: unknown, bearer = pass): Promise<T> {
  const res = await fetch(`/api/owner/${path}`, {
    method, cache: 'no-store',
    headers: { Authorization: `Bearer ${bearer}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Comments aren't answering right now.");
  return data;
}

export let likesFor: (post: string) => number = () => 0;
export async function openTalk(titleOf: (post: string) => string) {
  box.replaceChildren(make('h2', 'Comments'), make('p', 'Getting comments...', 'status'));
  try {
    pass = (await call<{ pass: string }>('session', 'POST', undefined, currentKey())).pass;
    draw(await call<All>('comments'), titleOf);
  } catch (e) { box.replaceChildren(make('h2', 'Comments'), make('p', e instanceof Error ? e.message : 'Something went wrong.', 'error')); }
}
export function closeTalk() {
  if (pass) call('session', 'DELETE').catch(() => {});
  pass = '';
  box.replaceChildren();
}

function draw(all: All, titleOf: (post: string) => string) {
  const count = new Map(all.likes.map((l) => [l.post, l.n]));
  likesFor = (post) => count.get(post) ?? 0;
  document.querySelectorAll<HTMLElement>('[data-likes]').forEach((el) => {
    const n = likesFor(el.dataset.likes!);
    el.textContent = n ? `${n} ${n === 1 ? 'like' : 'likes'}` : '';
  });
  const waiting = all.comments.filter((c) => c.status === 'waiting').length;
  const h = make('h2', 'Comments');
  if (waiting) { h.append(' '); h.append(make('span', `${waiting} waiting`, 'tag')); }
  box.replaceChildren(h);
  if (!all.comments.length) { box.append(make('p', 'None yet.', 'status')); return; }
  const status = make('p', '', 'error');
  status.setAttribute('role', 'alert');
  const act = async (id: number, body: unknown) => {
    status.textContent = '';
    try { draw(await call<All>(`comments/${id}`, 'POST', body), titleOf); } catch (e) { status.textContent = e instanceof Error ? e.message : 'Something went wrong.'; }
  };
  const ul = make('ul');
  for (const c of all.comments) {
    const li = make('li', '', 'comment');
    const by = make('p', '', 'by');
    by.append(make('strong', c.name), make('span', ` on ${titleOf(c.post)}, ${new Date(c.at).toLocaleDateString()}`, 'when'));
    if (c.status === 'waiting') by.append(' ', make('span', 'Waiting', 'tag'));
    li.append(by, make('p', c.text, 'text'));
    if (c.reply) li.append(make('p', `You: ${c.reply}`, 'text mine'));
    const row = make('div', '', 'acts');
    const btn = (label: string, fn: () => void, cls = 'quiet') => { const b = make('button', label, cls) as HTMLButtonElement; b.type = 'button'; b.addEventListener('click', fn); row.append(b); return b; };
    btn(c.status === 'waiting' ? 'Approve' : 'Hide', () => act(c.id, { action: c.status === 'waiting' ? 'show' : 'hide' }), c.status === 'waiting' ? 'btn' : 'quiet');
    btn(c.reply ? 'Edit reply' : 'Reply', () => {
      const form = make('form', '', 'reply-form') as HTMLFormElement;
      const area = make('textarea') as HTMLTextAreaElement;
      area.value = c.reply ?? '';
      area.maxLength = 2000;
      area.setAttribute('aria-label', `Reply to ${c.name}`);
      const send = make('button', 'Post reply', 'btn main') as HTMLButtonElement;
      form.append(area, send);
      form.addEventListener('submit', (e) => { e.preventDefault(); act(c.id, { action: 'reply', reply: area.value }); });
      li.querySelector('.reply-form')?.remove();
      li.append(form);
      area.focus();
    });
    let sure = false;
    const del = btn('Delete', () => { if (sure) act(c.id, { action: 'delete' }); else { sure = true; del.textContent = 'Delete for good?'; } }, 'quiet danger');
    li.append(row);
    ul.append(li);
  }
  box.append(status, ul);
}
