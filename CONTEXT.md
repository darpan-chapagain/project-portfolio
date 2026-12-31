# Context: darpan-chapagain.com.np

Read this first. It's everything an AI assistant (or a person) needs to pick up work on this site without the old chat history. Last updated 2026-12-31.

Then read, in this order:

1. [`docs/PLAN.md`](docs/PLAN.md): what the owner asked for and decided, page by page. Treat it as the brief.
2. [`docs/CODEBASE.md`](docs/CODEBASE.md): how the code is laid out and how each part works.
3. [`docs/ROADMAP.md`](docs/ROADMAP.md): what's next, in order, with what "done" means.
4. [`README-SITE.md`](README-SITE.md): the short how-to for everyday edits.

## The site in one paragraph

Personal portfolio for **Darpan Chapagain**, a technical product manager (4 years in fintech and SaaS, Nepal) now doing an M.S. in Computer Science at Wright State University in Fairborn, Ohio. He wants product management roles, ideally in fintech. The site is a sketchbook-style portfolio: paper and ink colours, hand-drawn SVG doodles, torn paper, sticky notes, ticket stubs. It has a home page that works as a short trailer, a resume-style Work page, a How I build page, a professional Journey storyboard, a Writing section (built, no posts yet) and a pixel sketchbook game at `/play` that tells his story chapter by chapter.

## Where things live

| | |
| --- | --- |
| Live site | https://darpan-chapagain.com.np (and `www.`) |
| Repo | https://github.com/darpan-chapagain/project-portfolio |
| Branch that deploys | **`website`**. Every push to it goes live in about a minute. |
| `main` | Only the original README. Leave it alone unless the owner asks. |
| Hosting | Cloudflare Workers with static assets, plus a small worker for likes and comments (`worker/index.ts`, `/api/*` only). Worker name `darpan-chapagain-site` (must match `wrangler.jsonc`). Build `npm run build`, deploy `npx wrangler deploy`, production branch `website`, preview builds off. |
| Node | 22.23.4 or newer (pinned in `.node-version`; Astro 7 needs it). |
| Stack | Astro 7 (static), TypeScript, plain CSS, Lenis for smooth scroll, canvas for the game. No UI framework, no CSS framework, no image files except one photo. |

## Working on it

```bash
npm ci
npm run dev        # http://localhost:4321
npm run build      # writes ./dist; check it says "Complete!"
```

Ship: commit to `website` and push. Cloudflare builds and deploys on its own. A clean build prints one expected warning: the `writing` collection is empty.

Before you push, run `npm run check` (add `CHROME=/path/to/chrome` if Playwright has no browser of its own). Then check your change in a real browser at desktop (1280×720) and phone (390×844) sizes, in **both light and dark themes**. Most regressions on this site have been layout overlaps on phones and things that only broke in one theme. For the game, use `/play/?debug` (see CODEBASE).

## Rules the owner has set (don't break these)

**Content and facts**
- Use only facts from his resume. Never invent numbers, dates, clients or awards. Key facts that were corrected before: app rating went **4.5 to 4.8**; the IBM certificate is **IBM Product Manager** Professional Certificate (not "AI Product Manager"); Hivelaya was **AMNIL** work, not a side project.
- FitTracker's AI food logging is **in development**. Don't write it as finished.
- The site **never says that AI wrote its code**.
- His pitch on the Journey page is product management first, open to other work too. **No credit scoring** there.
- **No phone number** anywhere on the site. Email, LinkedIn and GitHub are fine.
- **No song lyrics**, not even a line. (The word history in the hero names a song and its credits, which is fine.)
- The **Journey page stays professional**. Only the game is allowed to be personal (family, leaving home, emotions).

**Writing style for any copy on the site**
- Short, punchy sentences with uneven rhythm. Plain words.
- No em dashes. No AI filler, no corporate buzzwords, no formulaic three-item lists.
- When you add or change visible copy, list the new lines in your reply so he can approve them. He likes to confirm copy.

**Design**
- Keep the sketchbook look: `--ink` and `--paper` colour tokens, League Gothic for display, Literata for text, Kalam for handwriting. Reuse the existing pieces (torn frames, sticky notes, stubs, doodles) before inventing new ones.
- **Light theme is the default for every visitor.** Dark only when they press the toggle (saved in `localStorage.theme`). The site deliberately ignores the device's dark mode setting.
- Everything must work in both themes. His photo shows **in colour on light** and **black and white on dark** (a CSS filter, one file).
- **The signals on the networks never stop**, whatever a visitor picks (he asked for this twice). They only rest off screen, for reduced motion, and on a device that can't draw 15 frames a second.
- A **guiding hand** shows one example, leaves, and comes back later with another. It stops for good at the visitor's first click.
- The **home page stays minimal**. It shows a little and links out. Details belong on Work, How I build, Journey or Play.
- Keep it fast. He asked specifically that the site never feel heavy. See "Performance" in CODEBASE before adding scripts, fonts or images.

**Process**
- Push only to `website`. Don't touch `main`.
- Don't commit secrets. There are none today and the site needs none.
- Don't add tracking or third-party scripts without asking.

## Current state (2026-12-31)

Live and working:
- Home: hero with his photo (reel opens on it), one-line-per-company career line, scrolling "Shipped for" bank names, the living network ("Hire me as a..."), a 4-card slice of the How I build board, 3 selected projects, Along the way stubs, game ring, Press start contact with a pinned instant photo.
- Jack of all trades (`/jack-of-all-trades/`): a map of 24 things he did, 12 habits and 62 jobs, with a page for every job. Everything on it looks like a key, and a guiding hand shows an example now and then until the visitor clicks. Linked from the home page, the Work menu ("All my trades") and the footer ("Everything I do").
- Work: resume sheet with filters (Fintech, Platforms, AI and data, Games and systems), 20 projects with an "Open project" button each, other jobs (Quest, social media), jump links to Education and Certifications, role summaries and wins, skills, education, certifications with Coursera verify links, award stubs.
- How I build: the full Listen / Decide / Build / Ship board (13 cards, each linking a project) and the toolkit sticky notes.
- Journey: professional storyboard, six cut-paper scenes with captions on paper notes (redrawn 2026-12-30), and a seventh, "Next level", with a signpost and his three strongest results.
- Play: a page to pick one of two games. The sketchbook game, 6 chapters you tap, drag and draw on, with a guiding hand, outfits per scene and a page turn between chapters. And a platform game at `/play/walk/`, 6 levels with bosses, cutscenes, hidden postcards and a saved place (rebuilt 2026-12-30).
- Navbar: Work and Journey open small menus (Work: Projects and resume, How I build. Journey: The storyboard, Play the game).

- Admin: `/secret-vault-only-i-know/`, for writing and editing posts. Unlocked with a GitHub key only he holds. Not linked anywhere, `noindex`, not in the sitemap.
- Likes and comments under every post. Comments wait for his approval in the vault, where he can also reply.
- Every page has its own link preview picture, drawn at build time.
- Automatic checks run on GitHub on every push (`npm run check`).
- Build notes: `/build-notes/`, project posts in a lab notebook. Joins the Writing menu once a post is published.

Known open items (details in ROADMAP):
- The Writing section is built (reviews, build notes, RSS, likes and comments) but has no posts yet. He has put the newsletter and the resume PDF on hold (2026-12-28).
- The only photo is 400×400. Swap in a higher-resolution original when he sends one.
- His master resume in Google Drive ("00_Master_Resume.md") still has the old certifications list. It needs the Google Docs connector to edit.
- Coursera verify links were taken from his own resume and haven't been opened by an agent (Coursera blocks automated readers).

## Owner

Darpan Chapagain. Email darpanchapagain8@gmail.com, LinkedIn https://www.linkedin.com/in/darpan-chapagain-8h28, GitHub https://github.com/darpan-chapagain. Based in Fairborn, Ohio, from Kathmandu, Nepal. Name: "Dar-pun Chap-ah-gah-ing" (Darpan rhymes with sun, not pan).
