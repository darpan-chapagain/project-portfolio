import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { existsSync } from 'node:fs';
import { drawCard, type Card } from '../../lib/og';
import { jacketColours, pickJacket } from '../../lib/jacket';
import { getPosts } from '../../lib/writing';
import { focus, jack } from '../../data/seo';
import { roles } from '../../data/roles';

// The name is the page's path with dashes: /work/fittracker/ is work-fittracker.png. Base.astro links to it.
export async function getStaticPaths() {
  const me = 'Darpan Chapagain';
  const paper = (over: string, title: string, sub: string, doodle: string): Card => ({ over, title, sub, art: { type: 'paper', doodle } });
  const cards: Record<string, Card> = {
    home: { over: 'Technical product manager', title: me, sub: 'Four years of shipping software, most recently banking products for 16+ financial institutions.', art: { type: 'photo' } },
    work: paper(me, 'Projects and resume', "What I've shipped and built, with how each one works.", 'vault'),
    'how-i-build': paper(me, 'How I build', 'My working board: Listen, Decide, Build, Ship.', 'kanban'),
    journey: paper(me, 'My journey so far', 'From a classroom in Kathmandu to Wright State University in Ohio.', 'stupa'),
    play: paper(me, 'Play my journey', 'A small pixel game, from Kathmandu to Fairborn, Ohio.', 'controller'),
    'play-sketchbook': paper(me, 'Play my journey', 'A sketchbook you tap, drag and draw on.', 'controller'),
    'play-walk': paper(me, 'Play my journey', 'A platform game. Run, jump and fight bosses.', 'controller'),
    writing: paper(me, 'Reading pile', 'Book reviews, written slowly.', 'book'),
    'build-notes': paper(me, 'Build notes', "Notes on projects I'm building, with code and clips.", 'laptop'),
  };
  cards[jack.slug] = paper(me, jack.h1.join(' '), 'Product, code, data, sales and marketing, with proof for each.', 'compass');
  for (const f of focus) cards[f.slug] = paper(me, f.h1, `${f.proof[0].n} ${f.proof[0].text}`, f.art);
  for (const [id, m] of Object.entries(roles)) cards[id] = paper(me, m.title, m.story.title, m.art);
  for (const p of await getCollection('projects')) cards[`work-${p.id}`] = paper(p.data.domain, p.data.short, p.data.results[0]?.replace(/<[^>]+>/g, '') ?? p.data.summary, p.data.art);
  for (const p of await getPosts()) {
    const { title, summary, book, art } = p.data;
    const [bg, ink] = jacketColours(book?.jacket ?? pickJacket(title));
    // The cover's file on disk, when the review has one.
    const file = (book?.cover as { fsPath?: string } | undefined)?.fsPath;
    cards[`writing-${p.id}`] = book
      ? { over: `${me} on ${book.title.split(":")[0]}`, title, sub: book.rating ? undefined : summary, rating: book.rating, art: { type: 'book', title: book.title.split(':')[0], author: book.author, doodle: art ?? 'book', bg, ink, cover: file && existsSync(file) ? file : undefined } }
      : { over: `${me}, build notes`, title, sub: summary, art: { type: 'notebook', title: p.data.project?.name ?? title, doodle: art ?? 'laptop', bg, ink } };
  }
  return Object.entries(cards).map(([card, data]) => ({ params: { card }, props: { data } }));
}

export async function GET({ props }: APIContext) {
  return new Response((await drawCard(props.data as Card)) as BodyInit, { headers: { 'Content-Type': 'image/png' } });
}
