# The plan: what Darpan asked for

This is the owner's brief, rebuilt from the chats where the site was designed and built (November to December 2026). When a request conflicts with this file, ask him. When he changes his mind, update this file.

## Goal

A personal site that gets him interviews for **product management roles, ideally in fintech**. It should show four years of real delivery, read like a resume where it matters, and still feel like him. Recruiters skim, so the home page has to work in one pass.

## Direction

- Inspired by [grit.pictures](https://grit.pictures), but **professional and resume-like**.
- A **sketchbook** look: paper and ink, hand-drawn doodles, torn paper, sticky notes, ticket stubs, prayer flags. The game is **pixel art in the same sketchbook style**.
- **Light and dark themes**, everything working in both. Light is the default for everyone. Dark only through the toggle.
- **Fast.** He said plainly he doesn't want the site to be heavy or crash. Every new feature gets checked for speed.
- **Minimal home page.** It shows a little of everything and links out for more.

## Hosting and setup (done)

- Domain `darpan-chapagain.com.np`, approved by the Nepal registry, DNS on Cloudflare.
- Hosted on Cloudflare (chosen over Vercel), Workers with static assets, deploying from the `website` branch.
- Code on his GitHub: `darpan-chapagain/project-portfolio`.
- Footer reads "© Darpan Chapagain". No "built with" credits.

## Page by page

### Home
Order, top to bottom:
1. **Hero.** Name, pronunciation, a short bio and a "word history" of his name. The reel of torn snapshots **opens on his photo**. On phones the photo comes first, above the name. The mountain doodle is hidden on phones because it covered text.
2. **Experience.** One line per company: years, company, role, one headline number. Then a line of credentials and a link to the full resume.
3. **Shipped for.** Scrolling bank names.
4. **How I build.** Just one card from each column, linking to the full page.
5. **Selected work.** Three of his most impressive projects: Marketplace sync (live Shopify apps, sellers on four continents, rating 4.5 to 4.8), the banking data migration (100,000+ records, zero loss, zero rollbacks) and FitTracker (an LLM running offline on the phone).
6. **Along the way.** Award, talk, mentoring and community stubs. He asked for this to stay on home.
7. **Play my journey** ring, smaller, near the end.
8. **Press start** contact, with his photo pinned as an instant photo beside the sticky note.
- The Reading pile only appears once there's a post.

### Work
- **Resume style**, with doodles tied to his work history.
- Hivelaya is AMNIL work, never a side project.
- Each company shows its summary, wins and role steps (Proshore: support and PHP developer, Scrum Master, team lead).
- Filters by area, plus **jump links to Education and Certifications** in the same row.
- Certifications have **verify links**: IBM Product Manager Professional Certificate (2026), Google Agile Project Management (Coursera), Google AI Essentials (2024). The Proshore trainings have no public link.
- Skills, education and certifications at the end of the sheet. Award stubs below it.

### How I build
- His own page, with all the context. The home page only shows a slice.
- Designed as a **product board** (Listen, Decide, Build, Ship) because he's aiming at product roles and wants customer focus visible.
- It must cover his **DPL/Proshore** work (most of his public products came from there) and **all the banking work**, and **link every project**. Marketplace sync is featured.

### Journey
- A **professional** storyboard of the same chapters as the game. Nothing personal here.
- **Pictures first** (his ask, 2026-12-30): cut-paper scenes, one big one per chapter, captions on paper notes. He chose this over a pixel art version. He tried a character drawn from his photo and went back to the simple one that matches the games. No game words like boss fight.

### Writing
- He plans to **read books and post book reviews** and general posts.
- He wants to **add his own cover image** to a review, shown on the same drawn book (2026-12-28).
- **Build notes** is the project blog: its own page of notebooks, each post written in an open spiral notebook (design A).
- He wants an **admin at `/secret-vault-only-i-know`** to manage posts, with templates to start from (2026-12-28).
- What he writes in a review sits on a **book page**, set in book type (2026-12-28).
- Posts should have room for **code, projects, GIFs and small videos** of his apps (2026-12-28).
- He wants **likes and comments** from visitors (built 2026-12-28), and a **newsletter** (on hold).

### Play (the game)
The first version was a side-scroller. He found it too long with too little to do, and on 2026-12-29 chose a **sketchbook**: no walking, every page is something you do with your hands, with film scenes in between.
- **Keyboard, mouse and touch** all work.
- **Both games stay.** `/play` lets visitors choose the sketchbook or the side-scroller (his ask, 2026-12-29).
- **The side-scroller is an actual game** (rebuilt and live 2026-12-30): Mario-style, short, original art and names. Clothes change per level, bosses fall to stomps or paper planes, a cutscene comes before the family, there's a sprint button, everyone has a name, and it ends with a call home.
- A **guiding hand** acts out what to do on every page.
- **All text inside the scene**: bubbles above heads, captions, instructions. Nobody reads a strip below the game.
- **Page turn** when the chapter changes, with a TURN PAGE sign at the end of each one.
- **Level up** after each chapter.
- He **dresses for the scene** (hoodie, gown, pyjamas, shirt and tie, blazer, apron and so on).
- Leaving home: the questions on the terrace come first, then sunrise, packing, and the goodbye where the family cries.
- **Keep pages short.** He cut the outage from 14 lines to 5.
- **Easy to change** lines and add chapters later.

The story, level by level (this is personal by design):
1. **Islington College.** COVID, working remotely, time management was hard, but he made it through with a great grade (First Class Honours) while still doing great work. Promoted to team lead.
2. **Proshore.** A Shopify client with sellers almost everywhere (US, Europe, Asia, Australia), so show global reach. Show him building the app. Customers ask for features, he takes them to the team and builds them, and the rating climbs **4.5 to 4.7 to 4.8**. A big outage: customers asking for help, him working hard for 14 days to beat it.
3. **F1Soft.** A big company and a new experience: juggling teams and executives, delivering mobile banking to banks. A manager demanding the **revenue target**, him helping the team hit it, with a **chart** (+$11,000). Clear, distinct sprites for the bank and the mobile banking app. Before the 100,000-record transfer, a bank asks for help and he leads a teammate: "Team, let's do this."
4. **AMNIL.** His supervisor asks him to lead and expects more. He grows as a senior, leads interns and juniors, and shares his experience.
5. **The flight.** He questions whether he can achieve more and wants to learn more, so he leaves home. It should be emotional. He goes inside and up to the terrace; his family (mom, dad, little brother, grandparents) comes out only after his thoughts. They cry, root for him and hug him. Then **cinematic cutscenes**: the camera behind him looking at the sky, letterbox bars, a flight over the **Himalayas** and the **ocean**, a USA title card reading **"Land of opportunities"**, landing in Ohio.
6. **Wright State.** Working on himself, studying with professors and friends, living alone and figuring things out (burnt rice, laundry, with clear background art). He finds himself and is ready for the next level: **the sequel**.

### Role pages and search
- He wants to be found as a **product manager, AI product manager, AI developer, Shopify developer or support, ML engineer, data scientist, cloud engineer, project manager, business analyst, software engineer, game developer, and as many other roles as possible** (2026-12-30). One page each, with its own proof, and a page that ties them together: "Jack of all trades. Master of all, with AI." (his line).
- A role can go past his resume titles if he has done part of the work (his example: business analysis at AMNIL). Say where. Roles with little proof get a line on the Jack page, not their own page, because thin pages hurt the whole site in search.
- He has not held the titles AI product manager, ML engineer, data scientist or cloud engineer. Those pages say so.
- Empty sections (Writing, Build notes) stay out of search until they have posts.

## His photo

- One photo (Chicago River). In the hero reel as a torn print, and at Press start as a taped instant photo.
- **Colour on light, black and white on dark.**
- He may send a higher-resolution original later.

## Writing style for anything on the site

- Short, punchy sentences with uneven rhythm. Plain, specific words.
- No em dashes, no AI filler, no corporate buzzwords, no formulaic three-item lists.
- He reviews copy. New or changed lines get listed for his approval.

## Hard rules

- Only facts from his resume. Never invent numbers.
- No phone number on the site.
- No song lyrics.
- Journey stays professional; the game can be personal.

## Tried and decided against

- Following the device's dark mode. He wanted light for everyone by default.
- A halftone version of the photo (his face got lost in the dots).
- "IBM AI Product Manager" (wrong name; it's IBM Product Manager).
- "4.6 to 4.8" for the rating (it's 4.5 to 4.8).
- Showing Education and Certifications at the top of the Work sheet. He wanted jump links instead.
