import { fmtDate } from '../lib/text';

type Comment = { id: number; name: string; text: string; at: number; reply: string | null };
type Data = { likes: number; liked: boolean; comments: Comment[] };

const root = document.querySelector<HTMLElement>('[data-talk]');
if (root) {
  const api = `/api/talk/${root.dataset.talk}`;
  const like = root.querySelector<HTMLButtonElement>('.like')!;
  const list = root.querySelector('.notes')!;
  const form = root.querySelector('form')!;
  const say = root.querySelector('.say')!;
  let likes = 0;
  let started = 0;

  // A random number for this browser, so one visitor counts once. It says nothing about who they are.
  const visitor = (() => {
    const made = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
    try {
      const had = localStorage.getItem('visitor');
      if (had && /^[a-f0-9]{32}$/.test(had)) return had;
      localStorage.setItem('visitor', made);
    } catch {}
    return made;
  })();

  async function call<T>(path: string, body?: unknown): Promise<T> {
    const res = await fetch(api + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : undefined);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Something broke. Try again in a minute.');
    return data;
  }
  const el = (tag: string, cls = '', text = '') => { const e = document.createElement(tag); if (cls) e.className = cls; e.textContent = text; return e; };
  function drawLike(on: boolean) {
    like.setAttribute('aria-pressed', String(on));
    like.querySelector('.like-word')!.textContent = on ? 'Liked' : 'Like';
    like.querySelector('.n')!.textContent = likes ? String(likes) : '';
  }
  function card(c: Comment) {
    const li = el('li');
    const box = el('div', 'card');
    const by = el('p', 'by');
    by.append(el('b', '', c.name), el('span', '', fmtDate(new Date(c.at))));
    box.append(by, el('p', 'text', c.text));
    li.append(box);
    if (c.reply) { const back = el('p', 'back', c.reply); back.prepend(el('span', 'sr-only', 'Reply from Darpan: ')); li.append(back); }
    return li;
  }

  // Wait until someone scrolls down here before asking the server.
  new IntersectionObserver(async (es, io) => {
    if (!es.some((e) => e.isIntersecting)) return;
    io.disconnect();
    started = Date.now();
    try {
      const d = await call<Data>(`?visitor=${visitor}`);
      likes = d.likes;
      drawLike(d.liked);
      list.replaceChildren(...d.comments.map(card));
    } catch { say.textContent = "Comments aren't loading right now. Email works."; }
  }, { rootMargin: '300px' }).observe(root);

  like.addEventListener('click', async () => {
    const on = like.getAttribute('aria-pressed') !== 'true';
    const before = likes;
    likes = Math.max(0, likes + (on ? 1 : -1));
    drawLike(on);
    like.disabled = true;
    try { likes = (await call<{ likes: number }>('/like', { visitor, on })).likes; drawLike(on); }
    catch (e) { likes = before; drawLike(!on); say.textContent = (e as Error).message; }
    like.disabled = false;
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button')!;
    btn.disabled = true;
    say.textContent = 'Sending...';
    try {
      const f = new FormData(form);
      await call('/comments', { name: f.get('name'), text: f.get('text'), website: f.get('website'), took: started ? Date.now() - started : 0 });
      form.querySelector('textarea')!.value = '';
      say.textContent = "Got it, thanks. It'll show up here once I've read it.";
    } catch (err) { say.textContent = err instanceof TypeError ? "Couldn't send it. Check your connection." : (err as Error).message; }
    btn.disabled = false;
  });
}
