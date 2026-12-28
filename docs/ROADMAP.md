# Roadmap: what's next

The rollout plan after launch, in the order it should happen. Each item says why, what "done" means, and what needs Darpan's decision first. Items marked **Ask first** must not be started until he has answered.

Status key: `todo`, `waiting on Darpan`, `done`.

## Phase 0: housekeeping (small, do any time)

| Item | Status | Done when |
| --- | --- | --- |
| Swap in a higher-resolution photo | waiting on Darpan | He sends the original. Re-crop to 4:5 head and shoulders, export `public/me/chicago.webp` at 480×600 or larger (WebP, about 40 to 80KB). Check the hero reel and the Press start photo in both themes. |
| Check the three Coursera verify links | waiting on Darpan | He clicks each on the Work page and confirms it opens the right certificate. Agents can't fetch Coursera. |
| Update the Google Drive master resume certifications | waiting on Darpan | The "00_Master_Resume.md" Google Doc lists all five certifications with links (see Work page). Needs the Google Docs connector turned on. Not a repo change. |
| Add automated checks | todo | A `scripts/check/` Playwright smoke test (build, serve `dist`, load every page at desktop and phone sizes in both themes, fail on page errors or sideways overflow, start the game and teleport through the levels with `?debug`), plus a GitHub Action that runs it on every push to `website`. Cloudflare still deploys on push; the Action is the safety net. |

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

**Ask first, with these options:**

- **Option A (recommended): build it on Cloudflare.** Add a Worker script next to the static assets, with a D1 database for likes, comments and subscribers. Turnstile (Cloudflare's invisible captcha) stops spam. Comments wait for approval. It's free at this size, everything stays in one account, and no visitor needs an account.
- **Option B: Giscus.** Comments and reactions stored in GitHub Discussions on the repo. No backend to run, but visitors must sign in with GitHub, which most recruiters won't have.
- **Newsletter:** Buttondown (simplest, RSS-to-email) or Resend plus the D1 subscriber list from option A. Double opt-in either way.

Decisions for Darpan: A or B, how he wants to approve comments (email link or a small admin page), and the newsletter provider.

| Item | Status | Done when |
| --- | --- | --- |
| Decide the approach | waiting on Darpan | He picks A or B and a newsletter provider. |
| Likes | todo | A like button on each post, one per visitor (cookie or local storage), count shown, works with JavaScript off (just hidden). |
| Comments | todo | Name and comment, Turnstile check, held for approval, shown under the post once approved. No email addresses shown publicly. |
| Newsletter signup | todo | A small signup on Writing and at the end of each post. Double opt-in. Unsubscribe link in every email. |
| Deploy change | todo | `wrangler.jsonc` gains a `main` script and D1 binding. `npm run build` and `npx wrangler deploy` still work as the Cloudflare build steps. Docs updated. |

## Phase 3: help recruiters act

| Item | Status | Done when |
| --- | --- | --- |
| Resume PDF button | **Ask first** | Either he supplies a PDF (simplest: `public/resume.pdf` plus a button on Work and in the Experience section), or a print stylesheet on `/work/` makes "Save as PDF" produce a clean one-page resume. He chooses which, or both. |
| Better link previews | todo | One designed Open Graph image in the site's style, plus a title and description for every page, so links look right on LinkedIn. JSON-LD `Person` data on the home page. |
| Analytics | **Ask first** | If he wants it: Cloudflare Web Analytics (no cookies, one small script). Nothing else. |

## Phase 4: game extras

| Item | Status | Done when |
| --- | --- | --- |
| The sequel level | waiting on Darpan | When he lands his next role. Add a level to `levels` in `site.ts` and its script in `game.ts`, replace the "Coming soon" poster. The game already supports new levels in between. |
| Remember progress | todo | The game saves the furthest level in local storage and offers "Continue" or "Start over" on the start screen. |
| Level select | todo | After finishing once, the start screen lists the levels to jump to. |
| Sound | **Ask first** | Small sound effects, off by default, with a mute toggle in the HUD. Only if he wants it, because it adds weight. |

## Done

- Launch on `darpan-chapagain.com.np` with Cloudflare (2026-11-18).
- Performance pass: lighter fonts, paused animations, lite mode, game loop that sleeps.
- Minimal home page, How I build page, two-level navbar.
- Photo in the hero and at Press start, colour on light, black and white on dark.
- Game: global Proshore story, F1Soft revenue and banks, AMNIL leadership, level ups, attack, sprites for every skill, controls strip.
- Work page jump links and certification verify links.
- Handoff docs: `CONTEXT.md` and `docs/` (2026-12-19).
