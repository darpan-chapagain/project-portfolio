import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { person } from '../data/site';
import { getPosts } from '../lib/writing';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: `${person.name}: Reading pile`,
    description: 'Book reviews and notes on building software.',
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.summary,
      pubDate: p.data.date,
      link: `/writing/${p.id}/`,
    })),
  });
}
