import { getCollection, type CollectionEntry } from 'astro:content';
import { pickJacket, type Jacket } from './jacket';

export type Post = CollectionEntry<'writing'>;

/** Posts and reviews, newest first. Drafts show up in `npm run dev` only, never in a build. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('writing', ({ data }) => import.meta.env.DEV || !data.draft);
  // Oldest first here, so a book keeps its colour when newer ones arrive.
  let last: Jacket | undefined;
  return posts
    .sort((a, b) => a.data.date.valueOf() - b.data.date.valueOf())
    .map((p) => {
      const { book } = p.data;
      if (!book) return p;
      last = book.jacket ?? pickJacket(book.title, last);
      return { ...p, data: { ...p.data, book: { ...book, jacket: last } } };
    })
    .reverse();
}

// Dates in frontmatter are read as UTC midnight, so print them in UTC or they slip back a day.
export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export const minutes = (p: Post) => Math.max(1, Math.round((p.body ?? '').split(/\s+/).filter(Boolean).length / 220));
