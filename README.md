# Project Portfolio: Darpan Chapagain

This repository documents the professional and academic projects I have worked on across fintech systems, enterprise platforms, distributed applications, machine learning, mobile apps, game systems, computer vision, and high-performance computing.

The focus of this portfolio is on:

- system design and architecture
- workflow and state management
- data validation and correctness
- integration patterns and failure handling
- scale, constraints, and trade-offs

This repository does not contain proprietary code or confidential information. All descriptions are written at a system and architectural level. For projects I built solo (marked "Solo Developer"), the code itself is public in the linked repos; for professional projects, only the architecture is described.

---

## Professional Projects (Industry)

### Digital Account Opening & Compliance Automation System
**Domain:** Digital Banking, Compliance
**Role:** Technical Project Manager

**Problem**
Traditional bank account opening relied on manual paperwork and fragmented verification, leading to long onboarding times, inconsistent compliance enforcement, and poor customer experience.

**Constraints**
- Regulatory requirements (CDD / ECDD)
- Integration with Core Banking Systems
- Multi role approval workflows (maker checker)
- Auditability and traceability
- No partial or duplicate execution allowed

**How It Was Built**
The core of the system is a workflow state machine that models the full account lifecycle: customer registration, document capture, risk scoring, blacklist/PEP screening, multi level maker checker approval, and finally an irreversible commit to the Core Banking System. Each state transition is validated server side so a request can never skip a required approval step or reach the bank's core ledger in a partial state.

Two design decisions did most of the work: idempotency keys on every state-changing request, so retries or duplicate submissions during a slow network or an approver's double click never create duplicate accounts; and a strict separation between "propose" and "commit" phases, so nothing touches the Core Banking System until every compliance check and approval has cleared.

**Key Technical Details**
- Explicit workflow states for account lifecycle management, enforced server side rather than left to client logic
- Rule based validation engine for CDD/ECDD risk scoring and blacklist/PEP checks
- Maker checker approval gate before any irreversible action
- Failure path handling designed around "no partial execution," including automatic rollback of in-flight state on error
- Idempotent request handling so retries and delays never duplicate an account

**Results**
- Reduced onboarding time from 3 days to under 1 hour
- Cut manual document error rate by 60%
- Enabled scalable digital onboarding across multiple banks

**Tech Stack:** PHP, Laravel, SQL, REST APIs, Core Banking Systems

---

### Automated Banking Payroll Processing System
**Domain:** Banking Operations, Payroll
**Role:** Technical Project Manager

**Problem**
Payroll execution for corporate banking customers was manual, error prone, and difficult to audit, creating operational risk and delays for HR teams managing large employee counts.

**Constraints**
- Batch payroll processing at scale (10,000+ employees per run)
- Approval based execution before any funds move
- Core Banking System integration
- High sensitivity to duplicate or partial execution

**How It Was Built**
Payroll runs as a batch pipeline with a validation pass that checks every line item (account numbers, amounts, employer funding balance) before a single transaction is allowed to post. Execution only proceeds after an explicit approval step, and the whole batch is treated as a single unit: if any part of the batch fails validation, the entire run halts rather than posting a partial payroll, which would be far harder to reconcile than not running at all.

Every step, from batch intake to individual transaction posting, writes to an execution log, so any payroll run can be reconstructed end to end for audit or dispute resolution.

**Key Technical Details**
- Batch level validation prior to execution (account validity, balance checks, duplicate detection)
- Approval enforcement gating transaction posting
- Failure handling designed to prevent partial payroll posting through controlled transaction commits
- Execution logs providing a full audit and reconciliation trail per run

**Results**
- Reduced HR processing effort by 40%
- Enabled secure monthly payroll execution for 10,000+ employees
- Improved audit readiness and reconciliation speed

**Tech Stack:** PHP, Laravel, SQL, Oracle, REST APIs

---

### Enterprise Access Control & Role Management Platform
**Domain:** Identity & Access Management
**Role:** Technical Project Manager / Systems Lead

**Problem**
User access provisioning across enterprise banking systems was manual, inconsistent, and difficult to govern, leading to delays and security risk when employees changed roles or left the organization.

**Constraints**
- Role based access control (RBAC) across multiple internal systems
- Multi step approval workflows for access grants and revocations
- Auditability and safe, immediate revocation

**How It Was Built**
Access requests flow through a hierarchical RBAC model rather than being granted ad hoc: each role maps to a defined set of permissions, and requests to change a user's role trigger an asynchronous approval queue (backed by RabbitMQ) so approvers aren't blocking the requester in real time. Approved changes are applied atomically, and every grant or revocation is written to an immutable audit log.

Revocation was treated as a first class path, not an afterthought: because access changes are queued and applied through the same state machine as grants, revoking access follows the identical, auditable code path rather than a separate, less tested one.

**Key Technical Details**
- Hierarchical RBAC model with clearly scoped role to permission mappings
- Asynchronous approval queues via RabbitMQ, decoupling approval latency from request submission
- Safe rollback and revocation handling using the same state machine as access grants
- Complete audit trail for every access change

**Results**
- Reduced manual access provisioning overhead
- Improved operational turnaround time for access requests
- Increased consistency and security across banking systems

**Tech Stack:** .NET, SQL, PostgreSQL, MySQL, Redis, RabbitMQ, Workflow Engines

---

### Multi Channel Banking Notification System (SMS & Viber)
**Domain:** Messaging & Notifications
**Role:** Technical Project Manager

**Problem**
Banks required reliable customer notifications with delivery guarantees, provider fallback, and visibility into message success or failure across multiple channels.

**How It Was Built**
The system sits behind a single internal interface that abstracts away which underlying provider (SMS or Viber) actually sends a given message. If the primary provider fails or times out, the router automatically falls back to a secondary provider without the calling service needing to know a failure occurred. Delivery confirmations arrive via secure, verified callbacks, and every attempt (success, retry, or final failure) is logged for analytics and troubleshooting.

**Key Technical Details**
- Provider agnostic message routing behind a unified interface
- Automatic retry and fallback strategy for failed delivery attempts
- Secure callback verification for delivery confirmation
- Delivery analytics and logging for full visibility into message outcomes

**Results**
- Delivery rate above 99.5%
- Reduced operational overhead for message handling

**Tech Stack:** PHP, REST APIs, Messaging Queues

---

### Banking Microsite & Content Management Platform
**Domain:** Web Platforms, Banking Marketing
**Role:** Project Manager

**Problem**
Banks required a flexible platform to manage marketing content, product information, and financial calculators without needing engineering involvement for routine updates.

**How It Was Built**
The platform is built around a modular page and component architecture: marketing and product teams compose pages from reusable components (text blocks, product cards, calculators) through the CMS rather than requesting new templates from engineering. The EMI calculator was built as a self contained, embeddable component so it could be dropped into any page without custom development. Page configuration also drives SEO metadata directly, keeping search optimization in the hands of the content team.

**Key Technical Details**
- CMS based content architecture with modular page and component structure
- Interactive, embeddable financial calculators (e.g., EMI)
- SEO focused page configuration exposed to non-technical users

**Results**
- Site speed improved by 70%
- Page retention increased 2.3x
- Eliminated engineering dependency for routine content updates

**Tech Stack:** PHP, CMS Architecture, SQL

---

### Learning Management & Job Matching Platform (Hivelaya)
**Domain:** EdTech, Recruitment Platforms
**Role:** Project Manager / Systems Coordinator

**Problem**
Job seekers lacked a unified platform to build skills, prove competency, and get matched to relevant openings, forcing them to piece together separate learning and job search tools.

**How It Was Built**
The platform combines a course and enrollment engine with a skills assessment layer: completing a course or quiz produces a certification record that feeds directly into a skills profile, which in turn drives job recommendations. A resume builder pulls from the same skills profile so a learner's proven competencies (not just self reported skills) shape both their resume and the jobs they're matched to.

**Key Technical Details**
- Course publishing and enrollment flows
- Skill assessment, quiz, and certification logic feeding a shared skills profile
- Resume builder integrated with the skills profile
- Skills based job recommendation logic connecting learners to relevant postings
- Analytics for user progress and engagement tracking

**Results**
- Served thousands of learners across Nepal
- Centralized learning, certification, and job matching into one workflow

**Tech Stack:** Python, .NET, REST APIs, PostgreSQL

---

### E-commerce Marketplace Integration & Synchronization Platform
**Domain:** SaaS, E-commerce Integrations
**Role:** Tech Support Team Lead & Scrum Master

**Problem**
Merchants selling on several channels at once (Shopify, Etsy, eBay, Amazon, Faire, WooCommerce) had to keep listings, stock, and orders in step by hand. One missed update meant overselling an item that had already sold elsewhere, and hours of manual reconciliation.

**Context**
Digital Product Labs builds a family of Shopify apps that connect a store to other sales channels: DPL Etsy Integration, DPL eBay Integration, Faire: Import, Export, Fulfill, an Awin and CJ product feed for affiliate networks, and License Keys & Codes for selling digital keys. I worked across these apps for two and a half years, first in customer technical support and PHP development, then as Scrum Master, then leading the support team.

**How It Was Built**
Synchronization is webhook driven: marketplace events (a sale, a stock change) trigger background jobs rather than blocking the request that generated them. Each job is built to handle partial failure gracefully, since a downstream marketplace API returning an error or timing out shouldn't leave inventory counts inconsistent across platforms; failed jobs are retried with rate-limit awareness so retries don't trip the marketplace's own throttling.

Inventory is matched by SKU and location, so a sale on one channel reduces stock everywhere else. Orders flow back into Shopify with their tracking details, and merchants choose which fields (price, title, description) sync, so a channel-specific listing isn't overwritten by accident.

**My Part**
- Fixed bugs and shipped feature updates in PHP and Laravel across the Shopify, Etsy, and WooCommerce sync apps, and kept their data consistent
- Ran Scrum ceremonies (planning, standups, reviews, retros) and kept the backlog clean
- Led a 6-person customer support team serving merchants worldwide
- Turned support tickets into product work: recurring issues went straight into the backlog as fixes and improvements
- Reworked the HelpScout setup with automated tagging and better FAQ flows

**Key Technical Details**
- Webhook driven updates across Shopify, Etsy, eBay, Amazon, Faire, and WooCommerce
- Background job processing decoupled from the triggering request
- Rate limit aware retry logic and partial failure handling
- SKU and location based inventory matching to prevent overselling
- Data consistency enforcement across marketplaces after partial failures

**Results**
- Reduced manual merchant errors by approximately 25%
- App store rating improved from 4.5 to 4.8
- Support tickets down 30% after better backend error handling in the Shopify and Etsy sync
- Listing-to-sale time for WooCommerce sellers on Amazon and eBay down 15%
- Average customer response time cut from 12 hours to 45 minutes
- Customer satisfaction up from 75% to 90% in a year

**Tech Stack:** PHP, Laravel, React, MySQL, Shopify, Etsy, eBay, Amazon, Faire, and WooCommerce APIs

---

### Large Scale Banking Data Migration & Validation
**Domain:** Data Engineering
**Role:** Project Manager

**Problem**
Migrating over 100,000 legacy customer records to a new system carried high risk of data loss, duplication, or service disruption during cutover.

**How It Was Built**
Migration ran in controlled phases rather than as a single cutover event: a validation pass checked source data integrity before migration, a staged cutover moved data in verifiable batches, and a post migration verification pass reconciled record counts and checksums against the source system before the legacy system was retired. Rollback readiness was maintained at every stage, so any phase could be reversed without touching data that had already been verified.

**Key Technical Details**
- Pre migration data integrity validation
- Staged, verifiable cutover execution
- Post migration verification and reconciliation
- Rollback readiness maintained at every phase

**Results**
- Migrated 100,000+ customer records with zero data loss
- Zero rollback required
- Minimal service disruption during cutover

**Tech Stack:** SQL, Oracle DB

---

## Independent & Academic Projects

### FitTracker: A Fitness App That Keeps Your Data on Your Phone
**Domain:** Mobile, Health and Fitness
**Role:** Solo Developer (personal project)

**Problem**
Most fitness apps send what you eat and how you train to a server. That means a monthly bill for whoever runs it, a privacy question for you, and an app that stops working when the signal does.

**Constraints**
- No server and no hosting bill
- Everything you log stays on the phone
- Nutrition numbers have to be right, so no model is allowed to make them up

**How It Was Built**
The first version was a native Android app in Kotlin and Jetpack Compose. I rebuilt it in TypeScript and React. Dexie keeps everything in a database on the phone, and Capacitor turns it into an Android app, with some Kotlin where the phone needs it.

Every calorie comes from Open Food Facts, a food database that the app checks and keeps a local copy of. Daily targets use the Müller formula, which looks at lean and fat mass instead of only height and weight, and they change with your goal.

**Still in Development**
- Logging a meal in plain words, like "chicken and rice for lunch", with a small Gemma model that runs on the phone. It will only read the sentence. The numbers will still come from the database.
- The workout progression engine and the weekly meal planner
- Reminders and a paid tier

**Results**
- I use it myself, on my own phone
- No server, so no hosting bill
- What you log stays on your phone

**Tech Stack:** TypeScript, React, Capacitor, Dexie, Kotlin

---

### Football Goal and Pass Prediction: How Good Was That Chance?
**Domain:** Machine Learning, Sports Data
**Role:** Team Lead, team of three

**Problem**
Some shots are far better chances than others, and a scoreline shows none of that. We wanted a model that puts a number on every shot and every pass.

**How It Was Built**
The data comes from StatsBomb, with 99,746 shots in it. We trained two kinds of neural network. An MLP takes a fixed list of facts. Deep Sets is made for things that have no fixed order, like a group of players.

The part I care about most is the test. Shots from one match look alike. If a match lands in both training and testing, the score lies. So every match sits on one side only, and the models never saw a game they were tested on.

**My Part**
- Led the team of three
- Built the data loading, the split by match and the evaluation
- Built the MLP and the Deep Sets model

**Results**
- Test AUC of 0.80 for goals and 0.89 for passes, where 0.5 is a coin flip
- 99,746 shots, with whole matches held back for the test

**Tech Stack:** Python, PyTorch

---

### Himal Ash: 2D Action Platformer
**Domain:** Game Development, Systems Engineering
**Role:** Solo Developer (primary)

**Problem**
Building responsive, bug free combat and movement in an action game requires state logic that can grow (new moves, new enemies, new spells) without each addition risking side effects across the whole system.

**How It Was Built**
Player movement and combat run on an 11 state finite state machine (idle, walk, sprint, jump, fall, wall jump, 3 hit melee combo, spellcast, block, damaged, death), with each state's transitions isolated so a change to, say, the combo timing window doesn't risk breaking wall jump behavior. Enemies run on a separate state machine (idle, patrol, chase, melee attack, damaged, death) driven by per enemy ScriptableObject configs (detection range, speed, damage, cooldowns), so a new enemy type is a matter of authoring a new config asset rather than writing new code.

Player and enemy combat both route through a shared, event driven health/damage system, decoupling damage sources from health consumers so a new weapon or spell doesn't need to know anything about what it's hitting. Spells follow the same pattern: a generic spell inventory and cooldown manager plugs into ScriptableObject defined spells (a projectile spell and an AoE spell shipped), so adding a new spell doesn't touch the core pipeline. Player state persists across sessions via a local SQLite save/load system, and three levels (forest, mid level, boss arena) connect through a scene transition system using triggerable doors and spawn points.

Debugging highlights included tracking down a scene transition trigger loop caused by overlapping colliders, invisible sprites traced to a render pipeline configuration gap, and erratic enemy behavior caused by a physics collider sizing mismatch during combat.

**Key Technical Details**
- 11 state finite state machine for player movement and combat, with isolated transition logic
- Separate, ScriptableObject configured enemy AI state machine supporting new enemy types without code changes
- Event driven shared health/damage system decoupling damage sources from consumers
- ScriptableObject based spell system (projectile and AoE spells) plugging into a generic inventory/cooldown manager
- Local SQLite save/load system for persistent player state
- Scene transition system connecting three playable levels via triggerable doors and spawn points

**Results**
- Delivered three connected, playable levels with functioning enemy encounters and a boss arena in approximately two weeks

**Tech Stack:** Unity 6, C#, Universal Render Pipeline (2D), Cinemachine, Unity Input System, SQLite

---

### CanCook: A Cooking Platform That Checks Your Pantry First
**Domain:** Web Platforms, Full Stack
**Role:** Full Stack Developer, team of three

**Problem**
You find a recipe, start cooking, and then notice you're missing half of it. CanCook checks your pantry before you start.

**How It Was Built**
There are four kinds of people on it: guests, registered cooks, grocery admins and system admins. Cooks keep a pantry, write recipes and follow them step by step with timers. Grocery admins run a store, with products, stock and a list of what's running low.

The pages are Next.js and React. Behind them is a NestJS API, with TypeORM and PostgreSQL. Every route checks your role before it answers.

**My Part**
- Built the grocery side: the store page, and adding, editing and restocking products
- Built API features and database tables
- Gathered the requirements and wrote the first version of the spec
- Drew the use case, class and sequence diagrams

**Key Technical Details**
- Role guards on the API, so a cook can't open an admin route
- A pantry check before cooking starts
- If one step of a stock change fails, all of it is undone
- Sign-in with JWT, password reset by one-time code, and a lock after too many wrong tries

**Tech Stack:** TypeScript, NestJS, Next.js, React, PostgreSQL, TypeORM

---

### Real Time Pose Analysis & Exercise Quality Tracking System
**Domain:** Computer Vision
**Role:** Developer, team of two

**Problem**
Fitness tracking systems often lack real time feedback on exercise form and quality, leaving users to guess whether they're performing a movement correctly.

**How It Was Built**
The system tracks body landmarks per frame and computes joint angles from their geometric relationships (e.g., the angle at the elbow or knee) rather than relying on raw pixel positions, which makes the tracking robust to camera distance and angle. A state machine tracks each repetition through its phases (starting position, contraction, extension) using angle thresholds, so a rep only counts once it passes through the full expected range of motion, and the live feedback loop flags form issues (e.g., incomplete range of motion) in real time. It was built around bicep curls, and it reads an AprilTag on the dumbbell to tell a 5 lb weight from a 10 lb one.

**Key Technical Details**
- Joint angle computation using geometric relationships between tracked landmarks
- State based repetition counting driven by angle thresholds across the full movement range
- Real time feedback loop for exercise form quality
- AprilTag on the dumbbell, so the app knows the weight

**Tech Stack:** Python, MediaPipe, OpenCV

---

### High Performance Route Optimization (Traveling Salesman Problem)
**Domain:** Algorithms, High Performance Computing
**Role:** Developer

**Problem**
Solving the Traveling Salesman Problem for large, real world location datasets is computationally expensive on a single machine, since the search space grows factorially with the number of points.

**How It Was Built**
The distance matrix between all location pairs is generated using the Haversine formula (great circle distance), then the optimization search is parallelized across an HPC cluster using SLURM for job scheduling, splitting the search space across compute nodes. It ran in three places at once: a Wright State cluster, the Pitzer cluster at the Ohio Supercomputer Center, and AWS EC2. That made it possible to compare speed and cost between a cluster and the cloud on the same problem.

**Key Technical Details**
- Haversine formula based distance matrix generation for geographic coordinates
- Parallel search execution across an HPC cluster via SLURM job scheduling
- One search on two clusters and AWS EC2 at the same time
- Speed and cost compared between the clusters and the cloud

**Tech Stack:** Python, SLURM, AWS EC2, HPC

---

### Web App for Managing Cluster Jobs
**Domain:** Cloud, High Performance Computing
**Role:** Developer

**Problem**
Running work on a supercomputer usually means a terminal, a job script and the right commands. That keeps a lot of people out.

**How It Was Built**
A Django app on AWS talks to Pitzer, a cluster at the Ohio Supercomputer Center. You look after your jobs from a web page, and the app deals with the cluster for you.

**Key Technical Details**
- Django web app, hosted on AWS
- Controls jobs on the Pitzer cluster at the Ohio Supercomputer Center
- No command line needed

**Tech Stack:** Python, Django, AWS, SLURM

---

### Flu Survey Model: Logistic Regression From Scratch
**Domain:** Machine Learning, Health Data
**Role:** Class project, Wright State

**Problem**
A library can fit this model in one line. I wanted to know what happens inside that line.

**How It Was Built**
I wrote logistic regression by hand in Python, without a machine learning library doing the work. Then I trained and tested it on a flu survey of 410 students.

A score needs something to beat. So I also scored the lazy answer, where everyone gets the most common result.

**Results**
- 82.9% accuracy
- 79.3% for giving everyone the same answer, so the real gain is 3.6 points

**Tech Stack:** Python

---

### Newborn Birthweight Analysis: What Goes With a Smaller Baby
**Domain:** Statistics, Health Data
**Role:** Class project, Wright State

**Problem**
Which things about a pregnancy go along with a lower birthweight?

**How It Was Built**
I worked through 598 birth records in SPSS. First came the shape of the data. A few very small babies pull the average down, so it isn't a neat bell curve, and the tests agreed.

Then I compared groups, each with a 95% confidence interval: mothers who smoked and mothers who didn't, then single babies, twins and triplets.

**Results**
- Babies of mothers who smoked were about 221 g lighter on average, a small to moderate difference
- Twins averaged 2,209 g, against 3,293 g for single babies
- There were only 4 triplets, too few to say anything about them

**What It Doesn't Say**
This shows what goes together in one set of records. It doesn't prove that one thing caused the other.

**Tech Stack:** SPSS

---

### Artwork Image Clustering: Sorting Paintings Without Labels
**Domain:** Data Science, Computer Vision
**Role:** Class project, Wright State

**Problem**
Can a computer group paintings by how they look, if nobody tells it what's in them?

**How It Was Built**
I took 100 images from WikiArt, turned each one into numbers with a pretrained network, and grouped them with K-means. I did it with two networks. VGG-16 is a general one. The other, Painters, is made for art.

You'd expect the art one to win. It didn't. The best split was also the simplest, with only two groups. One of them held a harbour full of ships and a portrait of someone with a violin. To us they have nothing in common. To the computer, both were warm and brown.

**Results**
- VGG-16 scored 0.124 and the art network 0.061, on a scale where 1 is a perfect split
- Both scores are low. The groups overlap, and I said so in the report

**Tech Stack:** Python, Orange, VGG-16, K-means

---

### Credit Union Analytics Dashboard
**Domain:** Business Intelligence
**Role:** Personal project

**Problem**
Member data is only useful if someone can read it between two meetings.

**How It Was Built**
A Power BI dashboard that splits a credit union's members into groups and puts the numbers on a page. The data is simulated, so no real member is in it.

**Key Technical Details**
- Members split into groups that can be compared
- Built on simulated data

**Tech Stack:** Power BI

---

### Portfolio Website and Games
**Domain:** Web, Games
**Role:** Personal project

**Problem**
A resume is a list. I wanted something that shows how I think, and that people remember the next day.

**How It Was Built**
My career is told a few ways here: a resume page, a cut-paper storyboard and two browser games. In one you tap, drag and draw through a sketchbook. In the other you run, jump and throw paper planes. The Jack of all trades page maps the things I've done to the jobs they add up to, with a sentence of proof on every line.

The site is static, so it loads fast. It runs on Cloudflare.

**Key Technical Details**
- Two games on canvas, for keyboard, mouse and touch
- An automatic test that opens every page in light and dark, then plays both games to the end
- Works on small and slow phones, and turns the extras off when a device can't keep up

**Results**
- The platform game went from an idea to live in two days

**Tech Stack:** Astro, TypeScript, CSS, Canvas, Cloudflare Workers

---

## Contact

**Darpan Chapagain**
Email: darpanchapagain8@gmail.com
LinkedIn: [www.linkedin.com/in/darpan-chapagain-8h28](https://www.linkedin.com/in/darpan-chapagain-8h28)
GitHub: [github.com/darpan-chapagain](https://github.com/darpan-chapagain)
