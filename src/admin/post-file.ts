// Turns a post into its Markdown file and back, and checks it the way the site's build does (content.config.ts).
import { parse } from 'yaml';

export type Data = {
  title: string;
  date: string;
  kind: 'review' | 'post';
  summary: string;
  takeaway?: string;
  art?: string;
  book?: { title: string; author: string; rating?: number; cover?: string; jacket?: string };
  project?: { name: string; blurb?: string; stack?: string[]; repo?: string; live?: string; demo?: { src: string; alt: string; caption?: string } };
  draft: boolean;
  [other: string]: unknown;
};

export const DIR = 'src/content/writing';
export const slugify = (s: string) =>
  s.normalize('NFKD').toLowerCase().replace(/['\u2019\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70).replace(/-+$/, '');

export function read(text: string): { data: Data; body: string } {
  const m = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)([\s\S]*)$/.exec(text);
  if (!m) throw new Error('no frontmatter');
  const data = parse(m[1]) as Data;
  return {
    data: { ...data, title: String(data.title ?? ''), summary: String(data.summary ?? ''), date: String(data.date ?? '').slice(0, 10), kind: data.kind ?? 'post', draft: data.draft === true },
    body: m[2].replace(/^\s*\n/, ''),
  };
}

const empty = (v: unknown) => v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0);
/** Drops blank fields all the way down. */
function tidy<T>(v: T): T {
  if (Array.isArray(v) || typeof v !== 'object' || v === null) return v;
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, tidy(x)]).filter(([, x]) => !empty(x) && !(typeof x === 'object' && !Array.isArray(x) && Object.keys(x as object).length === 0))) as T;
}
// JSON is valid YAML, so values are written as JSON and never need escaping rules of their own.
export function write(data: Data, body: string) {
  // Drafts may have no summary yet, but the site's build needs the line to be there.
  const lines = Object.entries({ ...tidy(data), summary: data.summary }).map(([k, v]) => `${k}: ${k === 'date' ? v : JSON.stringify(v)}`);
  return `---\n${lines.join('\n')}\n---\n\n${body.trim()}\n`;
}

const isUrl = (s: string) => { try { return /^https?:$/.test(new URL(s).protocol); } catch { return false; } };
export const promptsLeft = (d: Data, body: string) => (JSON.stringify(d) + body).match(/\[\[[\s\S]*?\]\]/g)?.length ?? 0;

/** What's wrong, in plain words. Drafts need enough to build. Published posts need everything. */
export function problems(d: Data, body: string, publishing: boolean): string[] {
  const out: string[] = [];
  if (!d.title.trim()) out.push('Add a title.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date) || Number.isNaN(Date.parse(d.date))) out.push('Pick a date.');
  if (d.kind === 'review') {
    if (!d.book?.title?.trim()) out.push('Add the book title.');
    if (!d.book?.author?.trim()) out.push('Add the author.');
  }
  if (d.project) {
    if (!d.project.name?.trim()) out.push('Name the project, or switch the project card off.');
    for (const [k, label] of [['repo', 'code link'], ['live', '"Try it" link']] as const) {
      const v = d.project[k];
      if (v && !isUrl(v)) out.push(`The ${label} should start with https://`);
    }
    if (d.project.demo?.src && !d.project.demo.alt?.trim()) out.push('Say what the demo shows, for people who can\'t see it.');
  }
  if (publishing) {
    if (!d.summary.trim()) out.push('Add a summary. It shows on the list page.');
    if (!body.trim()) out.push('Write something first.');
    const left = promptsLeft(d, body);
    if (left) out.push(`${left} ${left === 1 ? 'prompt is' : 'prompts are'} still in [[brackets]]. Replace or delete ${left === 1 ? 'it' : 'them'}.`);
  }
  return out;
}
