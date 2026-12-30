# darpan-chapagain.com.np

> Picking this up fresh, or handing it to another AI? Start with [`CONTEXT.md`](CONTEXT.md).

Source for my personal site. Built with [Astro](https://astro.build), hosted on Cloudflare Workers (static assets).

## Everyday edits

| What | Where |
| --- | --- |
| Name, links, roles, education, toolkit, How I build board, journey levels | `src/data/site.ts` |
| Project write-ups | `README.md`, then run `npm run content` |
| Posts, reviews and "reading now", in the browser | `/secret-vault-only-i-know/` on the site (needs a GitHub key) |
| Blog posts and book reviews, by hand | `src/content/writing/` (copy `_template.md` for a review, `_template-post.md` for a post) |
| The book you're reading now | `src/data/reading-now.json` |
| The sketchbook game: pages, lines, outfits | `src/sketch/` (one file per chapter, outfits in `wardrobe.ts`) |
| The side-scroller: levels, lines, names, bosses | `src/run/levels.ts` |
| Role pages, and search titles for projects | `src/data/seo.ts` |
| The network on the Jack of all trades page | `src/data/web.ts` |
| The shorter pages for the other jobs | `src/data/roles.ts` |
| The storyboard: captions | `levels` in `src/data/site.ts` |
| The storyboard's pictures | `src/journey/scenes.js`, then run `npm run journey` |
| The page where visitors pick a game | `src/pages/play/index.astro` |

## Commands

```bash
npm install
npm run dev       # local preview at http://localhost:4321
npm run build     # static site in ./dist
npx wrangler deploy   # upload ./dist to Cloudflare
```

## Deploying on Cloudflare

Workers & Pages → Create → Import a repository → pick this repo.
Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
Then add the custom domain `darpan-chapagain.com.np` under the Worker's Settings → Domains & Routes.

## The games

`/play` lets visitors pick one of two games. The side-scroller's card is the real game, playing itself.

`/play/walk` is a platform game: run, jump, stomp and throw paper planes through six levels. Its layouts and lines are in `src/run/levels.ts`. Add `?debug` for a `__run` helper.

`/play/sketchbook` is a sketchbook you play with your hands: six chapters, a few pages each, drawn on a canvas with no image files. There is no walking.

- Change a line or a page: open that chapter's file in `src/sketch/` (`ch1-islington.ts` to `ch6-wright-state.ts`). `say(...)` is what people say, `hint(...)` is the instruction.
- Add a page: write a function that returns a scene, and add it to the `export default [...]` list at the end of the file.
- Add a chapter: make a new file, then add it to `book` in `main.ts`.
- Outfits are one line each in `wardrobe.ts`.
- Add `?debug` to the URL for a `__sketch` helper in the console (`go(chapter)`, `skip()`, `at()`).
