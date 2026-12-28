import { getCollection, type CollectionEntry } from 'astro:content';
import { readingMinutes } from './text';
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

export { fmtDate } from './text';
export const minutes = (p: Post) => readingMinutes(p.body ?? '');
