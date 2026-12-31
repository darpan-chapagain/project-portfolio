# Codebase guide

How the site is built, file by file, and how to change each part safely. Read [`CONTEXT.md`](../CONTEXT.md) first for the rules.

## Big picture

- **Astro 7, fully static.** Every page is an `.astro` file that renders to HTML at build time. The one exception is `/api/*`, see "Likes and comments". `npm run build` writes `./dist`, and Cloudflare serves it as static assets (`wrangler.jsonc`, 404s go to `404.html`).
- **Content lives in data files**, not in page markup. Almost every word on the site comes from `src/data/site.ts` (the resume, board, levels), `src/sketch/` (the game's chapters) or Markdown collections in `src/content/`.
- **One client script for the whole site**, `src/scripts/motion.ts`, bundled by Vite. Pages add small inline scripts only where they need them (hero reel, work filters, the game).
- **No images except one photo** (`public/me/chicago.webp`). Everything else is inline SVG doodles (`Doodle.astro`) or pixel art drawn in code (the game).

## Folder map

```
astro.config.mjs        site URL, sitemap, directory-style URLs
wrangler.jsonc          Cloudflare Worker config (static assets from ./dist)
.node-version           22.23.4, for Cloudflare's build
README.md               project write-ups; the source for src/content/projects
README-SITE.md          short how-to for everyday edits
public/                 favicon, robots.txt, me/chicago.webp
scripts/
  readme-to-projects.mjs   README.md -> src/content/projects/*.md  (npm run content)
  sprites/heroes.py        player and family pixel sprites -> src/game/heroes.ts
  sprites/icons.py         11x11 skill and reward icons     -> src/game/icons.ts
  sprites/preview.py       shared renderer for the two above (needs Pillow)
src/
  layouts/Base.astro       <head>, theme boot script, navbar, footer, loads motion.ts
  pages/                   one file per route (see below)
  components/              reusable sections (see below)
  data/site.ts             nearly all site content
  sketch/                  the sketchbook game: one file per chapter
  run/                     the side-scroller: levels, rules, pictures, page
  content.config.ts        schemas for the two Markdown collections
  content/projects/        generated, one .md per project (don't hand-edit)
  content/writing/         blog posts and book reviews (_template.md to copy)
  scripts/motion.ts        smooth scroll, theme toggle, reveals, parallax, cursor lines
  styles/global.css        tokens, fonts, shared pieces (torn paper, post-its, frames)
  fonts/                   two tiny IPA subsets of Charis SIL for the pronunciation line
  game/                    pixel art the game draws with (people, scenery, film shots)
```

## Pages

| Route | File | What it is |
| --- | --- | --- |
| `/` | `pages/index.astro` | The trailer. Hero, Experience as one line per company, "Shipped for" marquee, `Living` (the network with "Hire me as a..."), `ProductBoard limit={1}`, 3 selected projects, Along the way stubs, `PlayRing compact`, Press start contact with the pinned photo. A Reading pile section appears only once a post exists. |
| `/work/` | `pages/work/index.astro` | Resume-style sheet. Filter chips (by project `group`), jump links to Education and Certifications, each company with summary, role steps and wins, then every project, then Skills, Education, Certifications. Award stubs sit under the sheet. |
| `/work/<id>/` | `pages/work/[slug].astro` | One project case study, from `src/content/projects`. |
| `/how-i-build/` | `pages/how-i-build.astro` | Column notes, the full board, the toolkit sticky notes. |
| `/jack-of-all-trades/` and one page per role (`/product-manager/`, `/ai-product-manager/`, `/ai-developer/`, `/shopify-developer/`, and fourteen more) | `pages/jack-of-all-trades.astro`, `pages/[focus].astro` | What he does, with proof, for people who search by role. All words, plus the search titles of the project pages, are in `src/data/seo.ts`. The network and the short case for each job are in `src/data/web.ts`. The other 44 jobs get a shorter page from `src/data/roles.ts`: a true story, a plan for the first weeks (marked as a plan) and one question. The build stops if a job has no page. The Jack page is linked from the footer and the Work menu, and links to the rest. |
| `/journey/` | `pages/journey.astro` | Professional storyboard: one cut-paper scene per chapter, with its captions on torn notes. Words are `levels` in `site.ts`. The scenes are drawn in `src/journey/scenes.js` and saved to `public/journey/` in three sizes by `npm run journey`. One set works in both themes. The last card, "Next level", is `nextLevel` in `site.ts` with the scene `next`. |
| `/play/` | `pages/play/index.astro` | Pick a game. Two small moving previews drawn with the games' own art. |
| `/play/sketchbook/` | `pages/play/sketchbook.astro` | The sketchbook game (main one): a notebook with chapter tabs, a canvas, speech bubbles and hints. |
| `/play/walk/` | `pages/play/walk.astro` | The side-scroller, a platform game since 2026-12-30. |
| `/writing/`, `/writing/<id>/` | `pages/writing/` | Blog and book reviews. Empty today. The list shows reviews only; project posts are on Build notes. |
| `/build-notes/` | `pages/build-notes.astro` | Project posts as notebooks, newest one large. |
| `/secret-vault-only-i-know/` | `pages/secret-vault-only-i-know/` | The admin and its preview frame (see "The admin"). |
| `/rss.xml` | `pages/rss.xml.ts` | RSS feed of published posts, linked in every `<head>`. |
| 404 | `pages/404.astro` | Not found page. |

## Components

| Component | Used on | Notes |
| --- | --- | --- |
| `Hero.astro` | home | Name that flips between English and Nepali, pronunciation and IPA, "word history" toggle, and the **reel**: torn frames from `heroFrames` in `site.ts`. Frame 0 is the photo. The reel plays through once and comes back to rest on frame 0. With reduced motion it just shows frame 0. On phones the reel sits above the name and the mountain doodle is hidden. |
| `ProductBoard.astro` | home, How I build | The Listen / Decide / Build / Ship board from `board` in `site.ts`. `limit` shows only the first N cards per column with a "+N more" link. |
| `ContactSheet.astro` | home, work | Film-frame project tiles. `lines` overrides each tile's lead line (home uses `selectedWork`). |
| `PlayRing.astro` | home | Circular text ring linking to `/play`. `compact` makes it smaller. |
| `Stubs.astro` | home, work | Ticket stubs from `recognition`. |
| `Toolkit.astro` | How I build | Sticky notes from `toolkit`. |
| `Doodle.astro` | everywhere | Inline SVG drawings by name (`stupa`, `laptop`, `vault`, `peaks`, `arrow`, `kanban`, ...). The art is in `src/lib/doodles.ts`; add new ones there. |
| `Sky.astro` | sections with doodles | Places doodles and stars absolutely inside a section. Marks the section with `data-sky` so the cursor lines connect its doodles. |
| `Flags.astro` | hero | Prayer flags. |
| `BookCover.astro` | writing | The book on a review. Shows `book.cover` (an image he adds beside the post), else a drawn jacket from the title, author, `art` doodle and `jacket` colour. |
| `Article.astro` | writing, admin preview | A whole post or review, minus the text (slot). |
| `Notebook.astro`, `NotebookCover.astro` | build notes | The open notebook a post sits in, and the closed one on the list. |
| `Web.astro` | jack-of-all-trades | The network: what I did, the habits it left, the jobs they make. The lines, the picks and the "Add AI" switch are in `scripts/web.ts`. All the words and links are in `src/data/web.ts`, where every link carries the sentence that proves it. All 62 jobs show at once, sorted into families, in two columns half a step apart so lines can pass between them. Under 700px wide it is a different picture: `scripts/web-phone.ts` draws one job at a time (job, three habits, a card for each piece of work, with a coloured thread for each habit) and a full-height list to pick from. The build stops if a job needs a habit that none of its work shows, if two jobs use the same three habits, or if a job has no page. `/jack-of-all-trades/#business-analyst` opens with that job picked. The guiding hand is `scripts/web-guide.ts`: it presses real buttons, rests 5.5 seconds between examples, and ends at the first click, tap or key. The signals in `web.ts` keep running when something is picked, and the ones off the path only fade. |
| `Living.astro` | home | The living network: 24 pieces of work drifting on a canvas around one big job name, drawn by `scripts/living.ts`. Which jobs come up (`spotlight`) and the short line for each piece of work (`facts`) are in `src/data/web.ts`, and the build stops if a line is missing. `--top`, `--low` and `--x` in the CSS place the four lit dots and their words together. It stands still for reduced motion, and on a low-end device that can't keep up (`scripts/pace.ts`, shared with the map). Then only a click changes the job. |
| `Shelf.astro` | writing | Bookshelf beside the title. One spine per review (newest 7, 4 on phones), linking to it. `src/data/reading-now.json` adds the book lying flat and the line under the shelf. Colours come from `src/lib/jacket.ts`. |
| `Stars.astro` | writing | Rating out of 5, halves allowed. |

## Content: where to edit what

- **Name, links, roles, education, certifications, toolkit, board, hero frames, journey levels:** `src/data/site.ts`. Each export has a comment saying where it shows up.
- **Projects:** edit the write-up in `README.md`, then run `npm run content`. That script deletes and regenerates every file in `src/content/projects/`, so never hand-edit those files. (Checked 2026-12-19: regenerating gives identical files, so README and site are in sync.) Facts the README doesn't hold (`company`, `client`, `art`, `group`, `featured`, `apps`, and the short names on the contact sheet) live in lookup tables at the top of `scripts/readme-to-projects.mjs`. Edit them there, then rerun the script.
- **Home page picks:** `selectedWork` (3 project ids plus a lead line each) in `site.ts`.
- **Blog posts and reviews:** copy `src/content/writing/_template.md` (review) or `_template-post.md` (post) to a new file. `draft: true` shows it in `npm run dev` with a Draft tag and keeps it out of the build. Always load posts through `getPosts()` in `src/lib/writing.ts`, which handles drafts and order. Files starting with `_` are ignored.
- **Game words:** the chapter files in `src/sketch/` (see below).

### Clips and code in posts

`src/lib/post-media.mjs` is wired up in `astro.config.mjs`. An image on its own line whose path starts with `/media/` becomes a framed figure, and an `.mp4` or `.webm` becomes a muted loop that plays only on screen (never by itself with reduced motion). The files live in `public/media/`. Keep clips under about 2MB. A code fence takes a file name: ```` ```ts title="shelf.ts" ````. Review text sits on `.leaf` in `Article.astro`, a book page (running header, drop cap, indented paragraphs) that stays paper in both themes, so code uses one light palette.

## The admin

`/secret-vault-only-i-know/` has no server. The page (code in `src/admin/`) talks to GitHub's API from the browser and commits to `website`, which deploys as usual.

- **The lock is the GitHub key**, not the address. The repo is public, so the address is too. Never add a shared password or put a token in the repo.
- `github.ts` makes one commit per save (post plus files) and refuses to overwrite a post that changed since it was opened.
- `post-file.ts` reads and writes the Markdown file and checks it. **Keep `problems()` in step with `content.config.ts`**, or a save could stop the site from building.
- `templates.ts` holds the starting points. `[[Brackets]]` are prompts, and a post can't be published while any are left.
- `preview.ts` runs inside the frame and fills the real `Article` component. If you change that component's markup, check the preview. Code isn't coloured there, only on the site.
- Photos are shrunk in the browser, which also strips location data. GIFs and videos go up as they are, 20MB at most.
- The page's security policy allows connections to the site and `api.github.com` only.

## Likes and comments

`worker/index.ts` answers `/api/*`. Everything else is served straight from `dist`.

- Data lives in one Durable Object, `Talk`, with its own SQLite database. **Never rename or delete the class or its migration in `wrangler.jsonc`.** That deletes every comment.
- The page side is `Talk.astro` and `scripts/talk.ts`. The vault side is `admin/talk.ts`.
- Comments are plain text everywhere (`textContent`), and wait until he approves them.
- Against spam: a hidden box, a minimum time on the page, limits per address, writes only from our own pages. Addresses are stored scrambled, with a salt that changes daily.
- The vault sends his GitHub key to the worker once per unlock. The worker checks it with GitHub, never stores it, and returns a pass that lasts 12 hours.
- Try it locally with `npm run build && npx wrangler dev`. `npm run dev` has no comments.

## Link previews

`pages/og/[card].png.ts` draws a 1200×630 picture for every page at build time, using `lib/og.ts` (satori, then sharp). New projects and posts get one on their own. A new page needs an entry in that file, named after its path with dashes, or the checks fail. `@fontsource/literata` stays on version 5: version 6 has no `.woff`, and satori can't read `.woff2`.

## Styling and theme

- `styles/global.css` holds the tokens. Naming is from the chalkboard origin: `--ink` is the **page background**, `--paper` is the **text colour**. Light: `--ink: #ece5d5`, `--paper: #1c1915`. Dark: `--ink: #15130f`, `--paper: #e8e1d1`. Cards always use `--card` and `--card-ink`. Other tokens: `--chalk`, `--paper-dim`, `--postit`, `--shadow-soft`, `--measure`, the `--s-*` type scale, `--ease`.
- Fonts (self-hosted through Fontsource): `--display` League Gothic, `--text` Literata, `--hand` Kalam, plus Charis IPA subsets for the phonetic line.
- **Theme boot** is an inline script in `Base.astro` that runs before paint: saved choice (`localStorage.theme`, or `window.name` when storage is blocked) or else **light**. The device's dark mode is ignored on purpose. The toggle calls `setTheme` in `motion.ts`, which also updates `<meta name="theme-color">` and tells the game to re-read colours.
- Theme-specific rules use `:global([data-theme='dark'])` inside component styles (for example the photo's black and white filter).
- Shared visual pieces in `global.css`: `.torn` (torn paper edge, animated with a clip-path "boil"), `.postit`, `.frame`, `.section`, `.section-head`, `.wrap`, `.hand`, `.display`, `.echo` (headline reveal).

## Motion (`src/scripts/motion.ts`)

- **Lenis** smooth scrolling (anchors work through it).
- **Reveals:** elements with `[data-reveal]`, `.echo` or `.echo-ring` get `.is-in` when their top edge is 12% onto the screen (`threshold: 0`). Hidden state is CSS like `.js .thing:not(.is-in) { opacity: 0 }`. Always add a `prefers-reduced-motion` fallback that shows the content.
- **Parallax:** `data-depth` (0 to 1) drifts with the mouse, `data-speed` drifts with scroll.
- **Cursor lines ("hubs"):** a canvas in each `[data-sky]` section draws faint lines between its doodles (`.d`) and the cursor. 30 fps, device pixel ratio 1, drawn only for the visible rows, paused off screen. Doodles hidden with `display: none` are skipped.
- **Wobble pause:** `.torn`, `.doodle` and `.frame` animations pause off screen (`.off`) and while scrolling (`html.scrolling`).
- **Lite mode:** `Base.astro` adds `html.lite` on 2-core or 2GB devices and with Save-Data on. Lite drops the wobble. The cursor lines stay on.

## Navbar

In `Base.astro`. `nav` is a list where Work and Journey have `items`: the label is still a link, and a small caret button opens a menu. Hover opens it on mouse devices. The caret toggles it (`aria-expanded`). Escape, focus leaving and an outside click close it. There are size tweaks at 520px and 360px wide so it fits on small phones.

## The games (`/play`)

Two games tell the same story. They share the art in `src/game/`, so a change to `art.ts`, `scenery.ts`, `shots.ts`, `heroes.ts` or `icons.ts` shows up in both: check both.

### The side-scroller (`/play/walk/`)

A platform game: run, jump, stomp, bump blocks, throw paper planes, beat a boss at the end of each level. All in `src/run/`:

- `levels.ts`: the six level layouts, every line, the characters' names (`CAST`) and the skills. Positions are in 16px tiles. Start here to change words or add a level.
- `world.ts`: the rules, with no page code, stepped 120 times a second. It holds the bosses, the cutscenes (`play()` and `beat()`) and `bot()`, a computer player.
- `draw.ts`: the pictures. `main.ts`: keys, mouse, touch, controller, speech bubbles, the end sheet, and the saved place (`run-save`, `run-best` in local storage).

`?debug` exposes `window.__run` (`begin(n)`, `auto(true)` to watch the computer player, `world()`, `sim(n)`). `npm run check` fails if the computer player can't finish a level. The `/play/` page shows the same player live on its card. All characters and art are original.

### The sketchbook (`/play/sketchbook/`)

A pop-up sketchbook, the main game since 2026-12-29. Each chapter is a list of **scenes**: a page the player taps, drags or draws on, then a level up page with a corner to pull.

**Files** (`src/sketch/`):
- `main.ts`: the cover, the chapter list (`book`), the tabs, and the page turn between chapters (CSS 3D, sheets cloned from the page).
- `core.ts`: the canvas (320x180, scaled up crisp), pencil helpers, `run()` for scenes, input, the guiding hand, bubbles and captions, and `levelUp()`.
- `ch1-islington.ts` to `ch6-wright-state.ts`: the scenes.
- `wardrobe.ts`: the main character's outfits.
- The art comes from `src/game/`: `art.ts` (palette from CSS variables, pixel font, people), `scenery.ts`, `shots.ts` (terrace, Himalaya, ocean, USA), and the generated `heroes.ts` and `icons.ts`.

**A scene** is a function that gets `done` and returns `{ hint, draw(dt), down, move, up, key, guide, where, cap, hintAt }`.
- `guide()` returns the path the hand should act out: one point is a tap, three equal points are press and hold, more is a drag. Return `null` when there is nothing to do. **Every page needs one.**
- `where` maps a speaker to the spot above their head. Anyone not listed speaks as a caption.
- Every scene must also work with `key()` (arrows and Space).

**Rules:** all words sit on the drawing, never under it. Nobody can lose. Every page can be skipped.

**Debug:** `/play/sketchbook/?debug` exposes `window.__sketch`: `go(chapter)`, `skip()`, `at()` (as `chapter:page`), `scene()`. `npm run check` plays every page by copying the hand, so it takes about three minutes.

## Performance

The owner asked that the site never feel heavy. Measured 2026-11: home page about 350KB transferred, roughly 60 fps scrolling on a throttled phone, and the game at 60 fps with about 3MB of memory. Keep it that way:
- No new web fonts or large libraries without a reason. Fonts are subset where possible.
- Images: WebP, sized for 2× screens, `loading="lazy"` below the fold, `width` and `height` set.
- Animations: use `transform`, `opacity` or `clip-path`. Pause them off screen like the existing ones.
- Canvas work: keep device pixel ratio 1 and throttle like the hubs and the game.

## Testing before you push

`npm run check` (`scripts/check/run.mjs`, about 90 seconds) runs in a real browser against Cloudflare's local runtime:
- the real site: every page at 1280, 390 and 320 wide, light and dark, for script errors, sideways scrolling, missing files and dead links
- the site again with the sample posts in `scripts/check/fixtures`: reviews, notes, likes, comments, the vault (with a stand-in for GitHub) and every section of the game

GitHub runs it on every push to `website` and emails him if it fails. Cloudflare deploys at the same time either way. It doesn't judge looks, so still open what you changed in both themes.

For the game, `/play/?debug` lets you teleport forward and screenshot each level. For reveals, scroll in small steps and confirm every `[data-reveal]` gets `.is-in`.

## Gotchas

- `src/content/projects/*.md` is generated. Edit `README.md` and run `npm run content`.
- The Worker name in Cloudflare must be `darpan-chapagain-site` to match `wrangler.jsonc`.
- Cloudflare builds only the `website` branch. A push to `main` does nothing (and `main` has no site).
- `--ink` is the background and `--paper` is the text. It reads backwards at first.
- Full-page screenshots can make parallax elements look misplaced. Check at the real scroll position.
- Coursera pages block automated readers, so certificate links can't be verified by fetching them.
