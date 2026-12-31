# Roadmap: what's next

The rollout plan after launch, in the order it should happen. Each item says why, what "done" means, and what needs Darpan's decision first. Items marked **Ask first** must not be started until he has answered.

Status key: `todo`, `waiting on Darpan`, `done`.

## Phase 0: housekeeping (small, do any time)

| Item | Status | Done when |
| --- | --- | --- |
| Swap in a higher-resolution photo | waiting on Darpan | He sends the original. Re-crop to 4:5 head and shoulders, export `public/me/chicago.webp` at 480×600 or larger (WebP, about 40 to 80KB). Check the hero reel and the Press start photo in both themes. |
| Check the three Coursera verify links | waiting on Darpan | He clicks each on the Work page and confirms it opens the right certificate. Agents can't fetch Coursera. |
| Update the Google Drive master resume certifications | waiting on Darpan | The "00_Master_Resume.md" Google Doc lists all five certifications with links (see Work page). Needs the Google Docs connector turned on. Not a repo change. |
| Add automated checks | done (2026-12-28) | A `scripts/check/` Playwright smoke test (build, serve `dist`, load every page at desktop and phone sizes in both themes, fail on page errors or sideways overflow, start the game and teleport through the levels with `?debug`), plus a GitHub Action that runs it on every push to `website`. Cloudflare still deploys on push; the Action is the safety net. |
| Sync the site with the December 2026 master resume | done (2026-12-31) | Eight projects added (20 in total), FitTracker, the rep counter and the route search corrected, thesis, skills, certificate dates, Quest and the social media job added. Work On Lancing is a line under Education, because there are no details to write a page from. An older version of this work from 2026-12-29 sits unpushed in another chat. Don't push that one. |
| Role pages and the network of 62 jobs | done (2026-12-31) | Live at `/jack-of-all-trades/`, with a page for every job. After a few weeks, look at Search Console and hide the pages that get nothing. |
| Neural link on the home page, clickable look, Next level card | done (2026-12-31) | Home has the living network with a link to the map. Map cards look like keys, with a guiding hand that comes and goes. Every project on Work has an "Open project" button. Next level shows a signpost and three results, and the credit scoring line is gone. |
| Google Search Console, Bing and the `www` rule | waiting on Darpan | He adds the site to both and sends `www` to the main address in Cloudflare. Then submit `sitemap-index.xml`. This is the next piece of work he asked for. |

## Phase 1: Writing goes live

Why: he wants to post book reviews and posts. The section exists but is empty, and home hides the Reading pile until there's a post.

| Item | Status | Done when |
| --- | --- | --- |
| First posts | waiting on Darpan | He writes 2 or 3 (a book review and a general post). An agent formats them from `src/content/writing/_template.md` (review) or `_template-post.md` (post) and lists any copy edits for approval. The home Reading pile appears on its own. |
| Book review layout | done (2026-12-28) | Reviews show the book title, author and a star rating from the frontmatter, with his own cover image or a drawn cover when there isn't one. Works in both themes and on phones. |
| Bookshelf, project card, clips and code blocks | done (2026-12-28) | The shelf fills from reviews. Posts can carry a project card, looping clips or GIFs, and code with a copy button. |
| Build notes page | done (2026-12-28) | `/build-notes/` lists project posts as notebooks. Built from design A, which was the agent's pick. Darpan still has to confirm it. |
| Admin | done (2026-12-28) | `/secret-vault-only-i-know/`: templates, covers, clips, live preview, drafts, publish, delete. He needs to make a GitHub key to use it. |
| RSS feed | done (2026-12-28) | `/rss.xml` via `@astrojs/rss`, linked in `<head>`. Needed later for the newsletter. |
| Remove the "Reviews coming soon" lines | todo | Once the first review is up, update the hero reel caption and the home line that say reviews are coming. |

## Phase 2: likes, comments and a newsletter

Why: he asked for visitors to like and comment, and for a newsletter. This is the first feature that needs a backend, so it changes how the site deploys.

Built on Cloudflare (option A), with a Durable Object instead of D1 because it needs no setup in the dashboard. No Turnstile: nothing shows without approval, so spam never reaches the site. Add it if the vault fills up with junk.

| Item | Status | Done when |
| --- | --- | --- |
| Likes | done (2026-12-28) | One per browser, count shown, hidden without JavaScript. |
| Comments | done (2026-12-28) | Name and comment, no email asked. Held for approval in the vault, where he can reply, hide or delete. |
| Tell him about new comments | todo | Today he only sees them when he opens the vault. An email needs a mail service, so ask first. |
| Newsletter | on hold | He said not now (2026-12-28). Options then: Buttondown, or Resend with our own list. |

## Phase 3: help recruiters act

| Item | Status | Done when |
| --- | --- | --- |
| Resume PDF button | on hold (2026-12-28) | Either he supplies a PDF (simplest: `public/resume.pdf` plus a button on Work and in the Experience section), or a print stylesheet on `/work/` makes "Save as PDF" produce a clean one-page resume. He chooses which, or both. |
| Better link previews | done (2026-12-28) | One designed Open Graph image in the site's style, plus a title and description for every page, so links look right on LinkedIn. JSON-LD `Person` data on the home page. |
| Analytics | **Ask first** | If he wants it: Cloudflare Web Analytics (no cookies, one small script). Nothing else. |

## Phase 4: game extras

The sketchbook is the main game since 2026-12-29. The side-scroller at `/play/walk/` was rebuilt as a platform game (2026-12-30). `/play/` lets visitors pick.

| Item | Status | Done when |
| --- | --- | --- |
| The sequel chapter | waiting on Darpan | When he lands his next role. Add a chapter file in `src/sketch/` and put it in `book` in `main.ts`. |
| Remember progress | side-scroller done (2026-12-30) | It saves the level reached and offers Continue. The sketchbook doesn't yet. |
| Level select | done (2026-12-29) | The chapter tabs open any chapter from the start. The side-scroller has level buttons. |
| Sound | **Ask first** | Small sound effects, off by default, with a mute toggle in the HUD. Only if he wants it, because it adds weight. |

## Done

- Launch on `darpan-chapagain.com.np` with Cloudflare (2026-11-18).
- Performance pass: lighter fonts, paused animations, lite mode, game loop that sleeps.
- Minimal home page, How I build page, two-level navbar.
- Photo in the hero and at Press start, colour on light, black and white on dark.
- Game: global Proshore story, F1Soft revenue and banks, AMNIL leadership, level ups, attack, sprites for every skill, controls strip.
- Work page jump links and certification verify links.
- Handoff docs: `CONTEXT.md` and `docs/` (2026-12-19).
- Storyboard redrawn as cut-paper scenes (2026-12-30).
