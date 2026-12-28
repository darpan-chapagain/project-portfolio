import { Marked } from 'marked';
import { doodles } from '../lib/doodles';
import { jacketStyle, type Jacket } from '../lib/jacket';
import { coverSize, fmtDate, readingMinutes } from '../lib/text';
import { mediaHtml } from '../lib/post-media.mjs';
import { dressCode, playClips } from '../scripts/post';
import type { Data } from './post-file';

type Message = { data: Data; body: string; files: Record<string, string> };
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

let files: Record<string, string> = {};
const real = (src: string) => files[src] ?? src;
// Clips picked but not saved yet are blob: addresses, which have no file extension to go by.
const media = (m: { src: string; alt?: string; caption?: string }) =>
  mediaHtml({ alt: '', caption: '', ...m }).replace(`src="${esc(m.src)}"`, `src="${esc(real(m.src))}"`);

const md = new Marked({
  gfm: true,
  renderer: {
    html: ({ text }) => esc(text),
    paragraph({ tokens }) {
      const [img, ...rest] = tokens;
      if (img?.type === 'image' && !rest.length && img.href.startsWith('/')) return media({ src: img.href, alt: img.text, caption: img.title ?? '' });
      return `<p>${this.parser.parseInline(tokens)}</p>\n`;
    },
    code({ text, lang }) {
      const title = /title="([^"]+)"/.exec(lang ?? '')?.[1];
      return `<pre class="astro-code"${title ? ` data-title="${esc(title)}"` : ''}><code>${esc(text)}</code></pre>\n`;
    },
  },
});
const marks = (html: string) => html.replace(/\[\[([\s\S]*?)\]\]/g, '<span class="prompt">$1</span>');

const plain = (s = '') => s.replace(/\[\[|\]\]/g, '');
const show = (el: Element | null, on: unknown) => { if (el) (el as HTMLElement).hidden = !on; };
const put = (root: Element, sel: string, text = '') => { const el = root.querySelector(sel); if (el) el.textContent = text; };

function draw({ data, body, files: given }: Message) {
  files = given;
  const isReview = data.kind === 'review';
  const root = document.getElementById(isReview ? 'review' : 'note')!;
  show(document.getElementById('review'), isReview);
  show(document.getElementById('note'), !isReview);

  put(root, 'h1', data.title || 'Title');
  const date = new Date(data.date || Date.now());
  const meta = root.querySelector('.meta')!;
  meta.firstChild!.textContent = Number.isNaN(+date) ? '' : fmtDate(date);
  put(meta, '.gap', `${readingMinutes(body)} min read`);
  show(meta.querySelector('.draft'), data.draft);

  if (isReview) {
    const book = data.book ?? { title: '', author: '' };
    const title = book.title || 'Book title';
    const author = book.author || 'Author';
    put(root, '.facts cite', title);
    root.querySelector('.facts cite')!.nextSibling!.textContent = ` by ${author}`;
    put(root, '.running', title);
    const [drawn, photo] = root.querySelectorAll<HTMLElement>('.cover');
    show(drawn, !book.cover);
    show(photo, book.cover);
    if (book.cover) photo.querySelector('img')!.src = real(book.cover);
    const jacket = drawn.querySelector<HTMLElement>('.book')!;
    jacket.style.cssText = jacketStyle(title, book.jacket as Jacket | undefined);
    put(jacket, '.title', title);
    jacket.querySelector<HTMLElement>('.title')!.style.fontSize = `${coverSize(title)}cqw`;
    put(jacket, '.author', author);
    const a = doodles[data.art ?? 'book'] ?? doodles.book;
    const svg = jacket.querySelector('.doodle')!;
    svg.setAttribute('viewBox', a.vb);
    svg.innerHTML = `<g class="ink">${a.d}</g>`;
    const rating = book.rating ?? 0;
    show(root.querySelector('.score'), rating);
    put(root, '.score > .hand', `${rating} out of 5`);
    root.querySelectorAll<SVGElement>('.stars .on').forEach((s, i) => {
      s.style.clipPath = `inset(0 ${(1 - Math.min(1, Math.max(0, rating - i))) * 100}% 0 0)`;
    });
    show(root.querySelector('.take'), data.takeaway);
    put(root, '.take .postit', plain(data.takeaway));
  } else {
    const p = data.project;
    const note = root.querySelector('header .postit')!;
    show(note, p);
    put(note, 'strong', p?.name || 'Project name');
    const [blurb, stack] = note.querySelectorAll(':scope > span');
    blurb.textContent = p?.blurb ?? '';
    show(blurb, p?.blurb);
    stack.textContent = `Built with ${(p?.stack ?? []).join(', ')}.`;
    show(stack, p?.stack?.length);
    const [live, repo] = note.querySelectorAll('.links a');
    show(live, p?.live);
    show(repo, p?.repo);
    const taped = root.querySelector<HTMLElement>('.taped')!;
    const demo = p?.demo?.src ? media(p.demo) : '';
    show(taped, demo);
    if (taped.dataset.now !== demo) { taped.dataset.now = demo; taped.innerHTML = demo; }
    show(root.querySelector('.scribble'), data.takeaway);
    put(root, '.scribble', plain(data.takeaway));
  }

  root.querySelector('.prose')!.innerHTML = marks(md.parse(body || '[[Your words go here.]]') as string);
  dressCode();
  playClips();
}

// Only listen to the editor this frame sits in, and don't let a stray click leave the preview.
addEventListener('message', (e) => { if (e.origin === location.origin && e.source === parent && e.data?.vault) draw(e.data); });
document.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) e.preventDefault(); }, true);
if (parent !== window) parent.postMessage({ vaultReady: true }, location.origin);
