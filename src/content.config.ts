import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Generated from README.md by `npm run content`. Edit the README, not these files.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    short: z.string(),
    tagline: z.string().optional(),
    kind: z.enum(['professional', 'independent']),
    order: z.number(),
    domain: z.string(),
    role: z.string(),
    summary: z.string(),
    results: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
    company: z.string().optional(),
    client: z.string().optional(),
    art: z.string().default('star'),
    group: z.enum(['fintech', 'platforms', 'ai', 'games']).default('fintech'),
    featured: z.boolean().default(false),
    repo: z.string().url().optional(),
    apps: z
      .array(z.object({ name: z.string(), url: z.string().url(), blurb: z.string(), art: z.string().default('star') }))
      .default([]),
  }),
});

// WRITING_DIR is for the automatic checks, which build once with sample posts (scripts/check).
// Blog posts and book reviews. Files starting with _ are ignored (see _template.md).
const writing = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: process.env.WRITING_DIR ?? './src/content/writing' }),
  schema: ({ image }) => z
    .object({
      title: z.string(),
      date: z.coerce.date(),
      kind: z.enum(['post', 'review']).default('post'),
      summary: z.string(),
      /** One line for the sticky note beside the text. */
      takeaway: z.string().optional(),
      /** A doodle name from Doodle.astro, for the drawn cover or the post's picture. */
      art: z.string().optional(),
      book: z
        .object({
          title: z.string(),
          author: z.string(),
          rating: z.number().min(1).max(5).multipleOf(0.5).optional(),
          /** Your own cover image, saved beside the post: ./my-book.jpg. Without one, a cover is drawn. */
          cover: image().optional(),
          jacket: z.enum(['rust', 'moss', 'indigo', 'plum', 'mustard']).optional(),
        })
        .optional(),
      /** The project card at the top of a post. Clips and GIFs live in public/media/. */
      project: z
        .object({
          name: z.string(),
          blurb: z.string().optional(),
          stack: z.array(z.string()).default([]),
          repo: z.string().url().optional(),
          live: z.string().url().optional(),
          demo: z.object({ src: z.string().startsWith('/media/'), alt: z.string(), caption: z.string().optional() }).optional(),
        })
        .optional(),
      draft: z.boolean().default(false),
    })
    .refine((d) => (d.kind === 'review') === Boolean(d.book), {
      message: 'A review needs a book block, and a post must not have one.',
    }),
});

export const collections = { projects, writing };
