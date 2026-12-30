// What search engines see. Page titles stay near 60 characters and descriptions near 155, or they get cut off.

/** Search titles and descriptions for the project pages. The page's own heading doesn't change. */
export const projectSeo: Record<string, { title: string; description: string }> = {
  'digital-account-opening-and-compliance-automation-system': { title: 'Digital Bank Account Opening and KYC Compliance', description: 'How we cut bank account opening from 3 days to under 1 hour with automated CDD and ECDD checks. A case study by Darpan Chapagain.' },
  'automated-banking-payroll-processing-system': { title: 'Banking Payroll Automation Case Study', description: 'A payroll system for corporate banking customers. It pays 10,000+ employees a month with 40% less HR effort.' },
  'enterprise-access-control-and-role-management-platform': { title: 'Bank Access Control and Role Management', description: 'Giving and removing staff access across banking systems, with one approval path and a full audit trail.' },
  'multi-channel-banking-notification-system': { title: 'SMS and Viber Notifications for Banks', description: 'Bank alerts over SMS and Viber. If one provider fails, the next one takes over. Delivery rate above 99.5%.' },
  'banking-microsite-and-content-management-platform': { title: 'Nabil Bank Microsite and CMS', description: "Nabil Bank's microsite got 70% faster and kept visitors 2.3x longer, and the marketing team can edit it without engineers." },
  'learning-management-and-job-matching-platform': { title: 'Hivelaya: Learning and Job Matching Platform', description: 'Courses, skill checks, a resume builder and job matches in one platform, used by thousands of learners across Nepal.' },
  'e-commerce-marketplace-integration-and-synchronization-platform': { title: 'Shopify Sync Apps for Etsy, eBay and Faire', description: 'Five live Shopify apps that keep listings, stock and orders in sync. Rating up from 4.5 to 4.8, support tickets down 30%.' },
  'large-scale-banking-data-migration-and-validation': { title: 'Banking Data Migration: 100,000+ Records', description: 'How we moved 100,000+ customer records to a new banking system with zero data loss and zero rollbacks.' },
  fittracker: { title: 'FitTracker: On-Device AI Fitness App', description: 'An Android fitness tracker that keeps your data on your phone. Food logging with Gemma, running on the device, is in development.' },
  'himal-ash': { title: 'Himal Ash: 2D Action Game in Unity 6', description: 'A 2D action platformer in Unity 6 and C#. Three connected levels and a boss arena, built in about two weeks.' },
  'real-time-pose-analysis-and-exercise-quality-tracking-system': { title: 'Exercise Rep Counter with MediaPipe', description: 'A Python rep counter and form checker built with MediaPipe and OpenCV. It uses joint angles, so camera distance matters less.' },
  'high-performance-route-optimization': { title: 'Traveling Salesman on HPC and AWS', description: 'One route search run on an HPC cluster and on AWS, then compared on speed and cost. Built with Python and SLURM.' },
};

export type Focus = {
  slug: string;
  /** Name in the footer and on the other pages. */
  label: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  art: string;
  proof: { n: string; text: string }[];
  work: { title: string; text: string; project?: string; href?: string; link?: string }[];
  tools: string;
  questions: { q: string; a: string }[];
};

/** One page for each kind of role. Every page needs its own proof, or search engines treat it as spam. Resume facts only. */
export const focus: Focus[] = [
  {
    slug: 'product-manager', label: 'Product manager', art: 'kanban',
    title: 'Fintech Product Manager | Darpan Chapagain',
    description: 'Darpan Chapagain has shipped banking products for 16+ financial institutions: account opening, payroll, alerts and data migration. Based in Ohio.',
    h1: 'Fintech product manager',
    lead: "I've taken banking products from backlog to launch for 16+ institutions. I start with where people get stuck, work out what to build first, and stay until it's live.",
    proof: [
      { n: '16+', text: 'banks and financial institutions shipped for' },
      { n: '3 days to 1 hour', text: 'or less, to open a bank account' },
      { n: '20%', text: 'faster delivery with Large Scale Scrum' },
    ],
    work: [
      { title: 'Opening a bank account in under an hour', text: 'It used to take 3 days of paperwork. We automated the compliance checks, and manual document errors dropped by 60%.', project: 'digital-account-opening-and-compliance-automation-system' },
      { title: 'Mobile banking for 16 banks at once', text: 'Each bank had its own rules, branding and core system. I put every team on one backlog. New features brought in $11,000 of new revenue.', href: '/journey/#level-3', link: 'See the F1Soft chapter' },
      { title: 'Payroll for 10,000+ people a month', text: 'A run posts in full or it stops. HR teams spend 40% less effort on it.', project: 'automated-banking-payroll-processing-system' },
      { title: 'A migration with nothing lost', text: 'We moved 100,000+ customer records in checked batches. No data loss, no rollback.', project: 'large-scale-banking-data-migration-and-validation' },
    ],
    tools: 'User stories, backlogs, sprint planning, BRDs and SRS docs, Scrum and LeSS, Jira, Confluence, ClickUp, Figma, Mixpanel, SQL',
    questions: [
      { q: 'Was your title product manager?', a: 'My titles were Technical Project Manager and Project Manager. The work covered both sides: requirements, backlog, priorities, wireframes and delivery. I also hold the IBM Product Manager Professional Certificate.' },
      { q: 'Can you work closely with engineers?', a: "Yes. I started as a PHP developer, and I'm doing a master's in computer science. I can read the code, question an estimate and write an API spec." },
    ],
  },
  {
    slug: 'ai-product-manager', label: 'AI product manager', art: 'dumbbell',
    title: 'AI Product Manager | Darpan Chapagain',
    description: 'Darpan Chapagain has shipped banking products, and builds with on-device AI and machine learning. M.S. Computer Science student in Ohio.',
    h1: 'AI product manager',
    lead: "I've shipped products for banks, and I build AI projects myself. I want to put the two together: AI products that people can trust with things that matter, like money.",
    proof: [
      { n: '4 years', text: 'in software: Shopify apps first, then banking' },
      { n: 'On the phone', text: 'where I run AI, so personal data stays put' },
      { n: '4.0 GPA', text: 'so far, in an M.S. in Computer Science' },
    ],
    work: [
      { title: 'Knowing what not to give the AI', text: "In FitTracker, the model's only job is to read what you typed. Every calorie comes from a checked food database, because models make numbers up. The Gemma logging is still in development.", project: 'fittracker' },
      { title: 'Compliance work, where mistakes cost', text: 'I led bank onboarding with customer checks, approvals and audit trails. AI in finance has to live inside the same rules.', project: 'digital-account-opening-and-compliance-automation-system' },
      { title: 'Where I want to go', text: 'Fair credit for people with no credit history, using other signs that they pay their way. That is the problem I want to work on long term.', href: '/how-i-build/', link: 'See how I build' },
    ],
    tools: 'User stories, KPIs, BRDs, Figma, Mixpanel, SQL, Python, PyTorch, scikit-learn, MediaPipe, Gemma on Android',
    questions: [
      { q: 'Have you been an AI product manager before?', a: "Not as a job title. I've managed banking products and built AI projects on my own and at university. This is the role I'm working toward." },
      { q: 'What training do you have?', a: "An M.S. in Computer Science in progress at Wright State, the IBM Product Manager Professional Certificate, and Google AI Essentials." },
    ],
  },
  {
    slug: 'ai-developer', label: 'AI developer', art: 'pose',
    title: 'AI Developer: On-Device AI, ML and Vision | Darpan Chapagain',
    description: 'AI projects by Darpan Chapagain: an on-device LLM on Android, a MediaPipe rep counter, and football models built on 99,746 shots.',
    h1: 'AI developer',
    lead: 'I build AI that does a real job and can be checked. So far that means language models on a phone, computer vision for exercise, and prediction models in PyTorch.',
    proof: [
      { n: '99,746', text: 'football shots in the data behind my goal predictor' },
      { n: '0.89 AUC', text: 'on test data, predicting if a pass succeeds' },
      { n: '0 servers', text: "behind FitTracker's AI. It runs on the phone" },
    ],
    work: [
      { title: 'A language model on an Android phone', text: 'FitTracker runs Gemma 2B through MediaPipe to turn "chicken and rice for lunch" into a food log. Nothing is sent to a server. This part is still in development.', project: 'fittracker' },
      { title: 'Counting reps with a camera', text: 'Python, MediaPipe and OpenCV track your joints and measure the angles. A rep only counts when you finish the full movement.', project: 'real-time-pose-analysis-and-exercise-quality-tracking-system' },
      { title: 'Predicting goals and passes', text: 'I led a team of three on this one. We split the data by match so the test was fair. The models reached a test AUC of 0.80 for goals and 0.89 for passes.' },
      { title: 'Big searches on a cluster', text: 'The same route problem, run on an HPC cluster and on AWS, compared on speed and cost.', project: 'high-performance-route-optimization' },
    ],
    tools: 'Python, PyTorch, scikit-learn, XGBoost, SHAP, pandas, NumPy, MediaPipe, OpenCV, Kotlin, TypeScript, SLURM, AWS',
    questions: [
      { q: 'Why run AI on the phone?', a: 'Your data stays with you, it works without internet, and there is no server bill. The catch is a smaller model, so you have to give it a small, clear job.' },
      { q: 'Do you write production software too?', a: 'Yes. I fixed bugs and shipped updates in PHP and Laravel on Shopify apps that are still live.' },
    ],
  },
  {
    slug: 'shopify-developer', label: 'Shopify developer and support', art: 'sync',
    title: 'Shopify App Developer and Support | Darpan Chapagain',
    description: 'Darpan Chapagain worked on five live Shopify apps for Etsy, eBay, Faire and more, as a PHP developer and support team lead. Rating: 4.5 to 4.8.',
    h1: 'Shopify developer and support lead',
    lead: 'I worked on five Shopify apps for two and a half years. I answered the tickets, fixed the bugs, and then led the support team.',
    proof: [
      { n: '4.5 to 4.8', text: 'app store rating' },
      { n: '45 minutes', text: 'to reply to a customer, down from 12 hours' },
      { n: '30%', text: 'fewer support tickets on the Etsy sync' },
    ],
    work: [
      { title: 'Keeping stock right everywhere', text: 'The apps sync listings, stock and orders between Shopify and Etsy, eBay, Amazon and Faire. I fixed bugs and shipped updates in PHP and Laravel. Sellers did about 25% less manual work.', project: 'e-commerce-marketplace-integration-and-synchronization-platform' },
      { title: 'Support that sellers liked', text: 'I led a team of 6 and rebuilt our HelpScout setup. Customer satisfaction went from 75% to 90% in a year.', href: '/journey/#level-2', link: 'See the Proshore chapter' },
      { title: '14 days to end an outage', text: 'When syncing broke for everyone, I worked 14 days in a row with the team to bring it back. It earned me the Key Contributor Award in 2022.', href: '/journey/#level-2', link: 'See the outage' },
    ],
    tools: 'PHP, Laravel, React, MySQL, webhooks, background jobs, rate limits, HelpScout, and the Shopify, Etsy, eBay, Amazon, Faire and WooCommerce APIs',
    questions: [
      { q: 'Which Shopify apps did you work on?', a: 'DPL Etsy Integration, DPL eBay Integration, Faire: Import, Export, Fulfill, the Awin and CJ product feed, and License Keys & Codes. Digital Product Labs makes them, and I was on the team.' },
      { q: 'Why does stock go out of sync between Shopify and Etsy?', a: 'Common causes are SKUs that don\'t match, stock counted at the wrong location, and updates that fail when a marketplace limits how many requests you can send. Check the SKUs first.' },
    ],
  },
  {
    slug: 'ml-engineer', label: 'ML engineer', art: 'database',
    title: 'ML Engineer: PyTorch, Fair Tests, Clear Results | Darpan Chapagain',
    description: 'Machine learning projects by Darpan Chapagain: goal and pass prediction in PyTorch on 99,746 shots, with data split by match and tested fairly.',
    h1: 'Machine learning engineer',
    lead: 'I care about everything around the model: clean data, a fair test, and a simple baseline to beat. If a score looks too good, I go looking for the mistake.',
    proof: [
      { n: '99,746', text: 'football shots in the data' },
      { n: '0.80 and 0.89', text: 'test AUC, for goals and for passes' },
      { n: '3 people', text: 'on the team I led to build it' },
    ],
    work: [
      { title: 'The whole path, not just the model', text: 'For the football project I built the data loading, the split by match, the evaluation and the models: an MLP and Deep Sets.' },
      { title: 'A split that keeps the test fair', text: "Shots from one match look alike. If a match lands in both training and test, the score lies. So each match goes to one side only." },
      { title: 'From scratch, to know how it works', text: 'I wrote logistic regression by hand on a survey of 410 students. It scored 82.9%, against 79.3% for always guessing the common answer.' },
      { title: 'Making models fit on a phone', text: 'FitTracker is getting a small Gemma model that runs on the device. It is still in development.', project: 'fittracker' },
    ],
    tools: 'Python, PyTorch, scikit-learn, XGBoost, SHAP, pandas, NumPy, SLURM, Singularity, MediaPipe, SQL',
    questions: [
      { q: 'Have you worked as an ML engineer?', a: "Not as a job title. This is project work from my master's. My job experience is in software delivery, PHP development and support, which is where I learned to ship." },
      { q: 'Why does the baseline matter?', a: "Without one, a number means nothing. 82.9% sounds great until you learn that guessing gets you 79.3%." },
    ],
  },
  {
    slug: 'data-scientist', label: 'Data scientist', art: 'card',
    title: 'Data Scientist: Statistics and Python | Darpan Chapagain',
    description: 'Data projects by Darpan Chapagain: newborn birthweight, a flu survey, art clustering and football. Statistics, Python, SQL, SPSS and Power BI.',
    h1: 'Data scientist',
    lead: 'I like questions with a decision at the end. I pick the simplest method that answers it, then explain the result so anyone in the room can use it.',
    proof: [
      { n: '598', text: 'newborn records in a birthweight study' },
      { n: '410', text: 'students in a flu survey model' },
      { n: '100', text: 'paintings grouped by how they look' },
    ],
    work: [
      { title: 'What goes with birthweight', text: 'I analysed 598 newborn records in SPSS for a statistics project.' },
      { title: 'Sorting paintings without labels', text: 'I grouped 100 WikiArt images. Features from a trained network gave cleaner groups than the simpler ones: a silhouette score of 0.124 against 0.061. Both are low, and I said so.' },
      { title: 'A dashboard people can read', text: 'I built a credit union dashboard in Power BI, using simulated data.' },
      { title: 'Numbers that changed a product', text: 'At Digital Product Labs I turned support tickets into fixes. Tickets on the Shopify and Etsy sync fell 30%.', project: 'e-commerce-marketplace-integration-and-synchronization-platform' },
    ],
    tools: 'Python, pandas, NumPy, scikit-learn, SQL, SPSS, Power BI, SHAP, XGBoost, Mixpanel',
    questions: [
      { q: 'Have you worked as a data scientist?', a: "Not as a job title. The studies here are from my master's. In my jobs I used data to decide what to fix and to show that it worked." },
      { q: 'What do you do when a result is weak?', a: "I say it's weak. A clear no saves more time than a stretched maybe." },
    ],
  },
  {
    slug: 'cloud-engineer', label: 'Cloud engineer', art: 'route',
    title: 'Cloud and HPC Projects: AWS, SLURM | Darpan Chapagain',
    description: 'Cloud projects by Darpan Chapagain: one search run on AWS and two clusters at once, and a Django app on AWS that controls cluster jobs.',
    h1: 'Cloud engineer',
    lead: 'I run heavy work where it makes sense, on a cloud server or on a cluster, and I check what it costs before I make it bigger.',
    proof: [
      { n: '3 places', text: 'at once: AWS and two clusters, on one problem' },
      { n: 'Speed and cost', text: 'compared before scaling up' },
      { n: '1 web app', text: 'on AWS, in charge of jobs on a supercomputer' },
    ],
    work: [
      { title: 'One search, three sets of machines', text: "I split a traveling salesman search across Wright State's cluster, the Ohio Supercomputer Center and AWS EC2, then compared speed and cost.", project: 'high-performance-route-optimization' },
      { title: 'Cluster jobs from a browser', text: 'I built a Django app on AWS that manages jobs on the Ohio Supercomputer Center, so you can skip the command line.' },
      { title: 'This website', text: 'It runs on Cloudflare. Every push goes live, and automatic checks test every page.', href: '/work/', link: 'See my work' },
      { title: 'Systems that expect failure', text: 'I managed a bank alert system over SMS and Viber. When one provider drops, the next takes over. More than 99.5% of messages arrive.', project: 'multi-channel-banking-notification-system' },
    ],
    tools: 'AWS EC2, Cloudflare Workers, SLURM, Singularity, Bash, Python, Django, Redis, RabbitMQ, GitHub Actions',
    questions: [
      { q: 'Have you worked as a cloud engineer?', a: "Not as a job title, and I don't hold a cloud certification yet. The cluster and AWS work is from my master's." },
      { q: 'Cloud or cluster?', a: "A cluster is hard to beat for big batch jobs if you have access. The cloud wins when you need it now, or need it always on." },
    ],
  },
  {
    slug: 'project-manager', label: 'Project manager and Scrum Master', art: 'ticket',
    title: 'Technical Project Manager, Scrum Master | Darpan Chapagain',
    description: 'Darpan Chapagain has managed software delivery at AMNIL and F1Soft, for 16 banks at once, and worked as a Scrum Master for a US client.',
    h1: 'Technical project manager',
    lead: 'This was my job at AMNIL and F1Soft, and I was a Scrum Master before that. I keep the plan honest, the team unblocked and the client told early, even when the news is bad.',
    proof: [
      { n: '16 banks', text: 'delivered to at the same time' },
      { n: '5 projects', text: 'shipped in two quarters, two of them large' },
      { n: '60%', text: 'better client satisfaction at F1Soft' },
    ],
    work: [
      { title: 'Five banking products, one mixed team', text: 'At AMNIL I led backend, frontend, QA, design and DevOps, from the first backlog to going live.', href: '/work/#amnil-technologies', link: 'See the AMNIL work' },
      { title: 'Large Scale Scrum across departments', text: 'At F1Soft, 16 clients pulled in 16 directions. I put the teams on one backlog, and delivery got 20% faster.', href: '/journey/#level-3', link: 'See the F1Soft chapter' },
      { title: 'A risky cutover, done once', text: 'We moved 100,000+ customer records with every batch checked. No data loss, no rollback.', project: 'large-scale-banking-data-migration-and-validation' },
      { title: 'Teaching the next ones', text: 'I designed and ran the PM internship at AMNIL: Agile, user stories, sprints and Jira.', href: '/journey/#level-4', link: 'See the AMNIL chapter' },
    ],
    tools: 'Scrum, LeSS, Jira, ClickUp, Confluence, sprint planning, risk and scope, BRDs, SRS docs, Lucidchart, Figma',
    questions: [
      { q: 'Which certificates do you hold?', a: 'Google Agile Project Management, and Scrum Master training from Proshore. I also hold the IBM Product Manager Professional Certificate.' },
      { q: 'What do you do when a deadline is slipping?', a: "Say it early, then cut scope before quality. A smaller thing that works beats a full one that breaks on day one." },
    ],
  },
  {
    slug: 'business-analyst', label: 'Business analyst', art: 'compass',
    title: 'Business Analyst, Banking and Software | Darpan Chapagain',
    description: 'Darpan Chapagain wrote BRDs, SRS documents, wireframes and API rules for banking products at AMNIL. Business analysis, with a technical background.',
    h1: 'Business analyst',
    lead: "My title at AMNIL was Technical Project Manager, but a big part of the work was business analysis. I found out what the bank needed, wrote it down so nobody could misread it, and checked that we built it.",
    proof: [
      { n: '3 days to 1 hour', text: 'or less, after we redrew the account opening process' },
      { n: '60%', text: 'fewer manual document errors' },
      { n: '40%', text: 'less HR effort on payroll' },
    ],
    work: [
      { title: 'Requirements people can build from', text: 'I wrote the BRDs and SRS documents, drew the wireframes in Figma and Balsamiq, and mapped the workflows in Lucidchart.' },
      { title: 'Rules for the core banking APIs', text: 'I defined and checked the API workflows, the data rules and the approvals, where one person makes a change and another confirms it.', project: 'enterprise-access-control-and-role-management-platform' },
      { title: 'A process, before and after', text: 'Account opening meant paper, waiting and repeat checks. We mapped it, took out the waiting and automated the compliance checks.', project: 'digital-account-opening-and-compliance-automation-system' },
      { title: 'Listening at the support desk', text: 'At Digital Product Labs I turned the same complaints, seen again and again, into clear backlog items.', project: 'e-commerce-marketplace-integration-and-synchronization-platform' },
    ],
    tools: 'BRDs, SRS docs, user stories, process maps, Figma, Balsamiq, Lucidchart, SQL, Jira, Confluence, Power BI',
    questions: [
      { q: 'Was your title business analyst?', a: 'No. I did this work as a Technical Project Manager. The documents, workflows and rules were mine.' },
      { q: 'What makes a good requirement?', a: 'Someone can test it. "Fast" is a wish. "Under an hour" is a requirement.' },
    ],
  },
  {
    slug: 'software-engineer', label: 'Software engineer', art: 'laptop',
    title: 'Software Engineer: Laravel, Python, TypeScript | Darpan Chapagain',
    description: 'Darpan Chapagain fixed and shipped PHP and Laravel code on live Shopify apps, and builds with Python, TypeScript, NestJS and Kotlin.',
    h1: 'Software engineer',
    lead: "I started as a PHP developer on apps that real shops depend on. Now I'm doing a master's in computer science and building in Python, TypeScript and Kotlin.",
    proof: [
      { n: '5 apps', text: 'live on the Shopify App Store that I worked on' },
      { n: '30%', text: 'fewer tickets after better error handling' },
      { n: '4.0 GPA', text: 'so far, in an M.S. in Computer Science' },
    ],
    work: [
      { title: 'Code that shops rely on', text: 'I fixed bugs and shipped updates in PHP and Laravel, on apps that sync stock and orders between Shopify, Etsy and more.', project: 'e-commerce-marketplace-integration-and-synchronization-platform' },
      { title: 'A web platform with a team', text: 'For CanCook, a cooking platform, I built API features and database tables in NestJS, Next.js and PostgreSQL.' },
      { title: 'An Android app on my own', text: 'FitTracker keeps all your data on your phone. I use it myself, and I am still building it.', project: 'fittracker' },
      { title: 'A web app to manage a cluster', text: 'A Django app on AWS that controls jobs on the Ohio Supercomputer Center.' },
    ],
    tools: 'PHP, Laravel, Python, Django, TypeScript, NestJS, Next.js, React, Kotlin, C#, REST APIs, MySQL, PostgreSQL, Redis, RabbitMQ, Git',
    questions: [
      { q: 'Frontend or backend?', a: 'Backend first. That is where my paid work was. I can build the frontend too, and this site is an example.' },
      { q: 'Why did you move into managing, and back?', a: "I didn't leave the code. I led teams because I could talk to both sides. The master's is me going deeper on the technical one." },
    ],
  },
  {
    slug: 'game-developer', label: 'Game developer', art: 'controller',
    title: 'Game Developer: Unity, C# and Browser Games | Darpan Chapagain',
    description: 'Darpan Chapagain wrote the code for Himal Ash, a 2D action game in Unity 6, and made two games you can play in the browser right now.',
    h1: 'Game developer',
    lead: 'I make small games that feel good to play. One is in Unity. Two of them are on this site, and you can play them right now.',
    proof: [
      { n: '2 games', text: 'on this site, free to play' },
      { n: '3 levels', text: 'and a boss, in about two weeks' },
      { n: '5 bosses', text: 'to beat in the side-scroller' },
    ],
    work: [
      { title: 'Himal Ash, in Unity 6', text: 'A 2D action game from a Wright State game jam. I wrote all the code, and a teammate made the art. The design builds on an open-source project.', project: 'himal-ash' },
      { title: 'A platform game in the browser', text: 'Run, jump, throw paper planes and beat bosses, from Kathmandu to Ohio. I directed it and AI wrote most of the code.', href: '/play/walk/', link: 'Play the side-scroller' },
      { title: 'A sketchbook you can play', text: 'The same story, told by tapping, dragging and drawing. Made the same way.', href: '/play/sketchbook/', link: 'Play the sketchbook' },
    ],
    tools: 'Unity 6, C#, Cinemachine, Unity Input System, TypeScript, HTML canvas, Git',
    questions: [
      { q: 'Have you worked at a game studio?', a: 'No. These are my own projects and a game jam.' },
      { q: 'How do you know if a game is fun?', a: 'I watch someone else play it and say nothing. Where they stop smiling is what I fix next.' },
    ],
  },
];

/** /jack-of-all-trades/: the page that ties the roles together. `done` is resume fact. `ai` is how he works now. `mine` is what he never hands over. */
export const jack = {
  slug: 'jack-of-all-trades',
  label: 'Jack of all trades',
  title: 'Product, Software, AI and Data in One | Darpan Chapagain',
  description: 'Project and product management, software, AI, data and cloud. See what Darpan Chapagain has done in each, and how AI makes him better at it.',
  h1: ['Jack of all trades.', 'Master of all, with AI.'],
  lead: "The old saying ends with \"master of none\". That was fair when every trade took its own career to learn. I've done real work in every one of these areas. AI now covers the slow parts, and I bring the judgement.",
  roles: [
    { slug: 'project-manager', group: 'Product and delivery', title: 'Project manager', done: 'My job title at AMNIL and F1Soft. Delivered for 16 banks at once, 20% faster with one shared backlog.', ai: 'Writes up meetings, chases status and spots the task that is about to be late.', mine: 'The hard conversation with a client, and keeping the team sane.' },
    { slug: 'product-manager', group: 'Product and delivery', title: 'Product manager', done: 'Shipped banking products for 16+ institutions. Cut account opening from 3 days to under an hour.', ai: 'Groups hundreds of support tickets by problem. Drafts user stories and test cases. Turns an idea into something people can click the same day.', mine: 'Talking to people, choosing what to build first, and saying no.' },
    { slug: 'business-analyst', group: 'Product and delivery', title: 'Business analyst', done: 'At AMNIL I wrote the requirements, drew the workflows and set the rules for the banking APIs.', ai: 'Turns interview notes into a first draft, then points out gaps and contradictions.', mine: 'Asking the question nobody wants to ask, and getting a yes in writing.' },
    { slug: 'ai-product-manager', group: 'Product and delivery', title: 'AI product manager', done: 'Ran bank compliance work, and built AI projects of my own. This is where all the others meet.', ai: 'Tests a model on real examples early, before a team spends months on it.', mine: 'Deciding where AI should not be used. In banking, that matters most.' },
    { slug: 'software-engineer', group: 'Building', title: 'Software engineer', done: 'Shipped PHP and Laravel fixes on live Shopify apps. Builds in Python, TypeScript and Kotlin.', ai: 'Writes the first version and the tests, and reads code I have never seen before.', mine: 'How the parts fit together, reading every change, and owning it when it breaks.' },
    { slug: 'shopify-developer', group: 'Building', title: 'Shopify developer and support', done: 'Fixed and shipped updates on five live Shopify apps. Cut replies from 12 hours to 45 minutes.', ai: 'Finds the likely cause in the logs and drafts a reply before I open the ticket.', mine: 'Checking the fix on a real store, and answering an upset seller like a person.' },
    { slug: 'cloud-engineer', group: 'Building', title: 'Cloud engineer', done: 'Ran one search on AWS and two clusters at once. Built a web app on AWS that controls cluster jobs.', ai: 'Drafts setup scripts, reads long error logs and explains settings I have not used yet.', mine: 'Who gets access, what it costs, and testing before it goes live.' },
    { slug: 'game-developer', group: 'Building', title: 'Game developer', done: 'Wrote the code for a Unity action game, and directed the two games on this site.', ai: 'Builds a new level or boss in minutes, so I can throw away the boring ones.', mine: 'Deciding what is fun.' },
    { slug: 'ai-developer', group: 'Data and AI', title: 'AI developer', done: 'Built an exercise rep counter, and football models that reach 0.89 AUC on passes. FitTracker, with AI on the phone, is in progress.', ai: 'Writes the repetitive code, explains papers and suggests tests, so I can try more ideas in a week.', mine: 'Fair test data, knowing when a good score is a fluke, and keeping personal data safe.' },
    { slug: 'ml-engineer', group: 'Data and AI', title: 'Machine learning engineer', done: 'Led a team of three on football models: data, fair split, training and testing, on 99,746 shots.', ai: 'Writes the plumbing around a model, and helps find why training went wrong.', mine: 'A baseline first, then proof that the model beats it.' },
    { slug: 'data-scientist', group: 'Data and AI', title: 'Data scientist', done: 'Studied newborn birthweight, a flu survey and art images. Used support data to cut tickets by 30%.', ai: 'Cleans messy columns, writes the queries and draws the first charts in minutes.', mine: 'Asking the right question, and saying so when the answer is weak.' },
  ],
  more: {
    title: 'Close to what I do already',
    text: 'I have done part of each of these jobs, usually under another title. Each line says where.',
    list: [
      { name: 'Scrum Master', where: 'June 2021 to February 2023 at Digital Product Labs. This one was my title.', href: '/project-manager/' },
      { name: 'Data analyst', where: 'SQL, SPSS and Power BI, on projects from my master\'s.', href: '/data-scientist/' },
      { name: 'Backend or PHP developer', where: 'Laravel bug fixes and updates at Digital Product Labs.', href: '/software-engineer/' },
      { name: 'Full-stack developer', where: 'CanCook, in NestJS and Next.js.', href: '/software-engineer/' },
      { name: 'Mobile developer', where: 'FitTracker, my own Android app.', href: '/work/fittracker/' },
      { name: 'Computer vision engineer', where: 'The exercise rep counter.', href: '/ai-developer/' },
      { name: 'Customer support lead', where: 'Led a team of 6. Satisfaction went from 75% to 90%.', href: '/shopify-developer/' },
      { name: 'Technical writer', where: 'BRDs, SRS documents and support FAQs at work.', href: '/business-analyst/' },
      { name: 'UX designer', where: 'Wireframes for banking products, in Figma and Balsamiq.', href: '/business-analyst/' },
      { name: 'Compliance analyst', where: 'Customer checks and audit trails for bank onboarding.', href: '/work/digital-account-opening-and-compliance-automation-system/' },
      { name: 'Social media manager', where: 'Part-time for Shangrila Hotel Training Center in 2024.' },
      { name: 'Trainer or mentor', where: 'Built and ran an internship program at AMNIL.', href: '/project-manager/' },
    ],
    fresh: { title: 'Not on the list?', text: "DevOps, QA, security, SEO, sales, something I haven't heard of. Ask me. With AI I can learn a new area quickly and have something to show you soon. I'll also tell you on day one what I don't know yet." },
  },
  proof: { title: "Don't take my word for it", text: 'I made this website and its two games with AI. I set the direction, played every version, and sent plenty of it back to be redone.', links: [{ href: '/play/', text: 'Play the games' }, { href: '/journey/', text: 'See the storyboard' }] },
  limits: { title: 'Where I still need people', text: "AI doesn't make me a whole team. A designer, a security reviewer or a senior engineer will see things that AI and I both miss. I'd rather ask them early." },
};
