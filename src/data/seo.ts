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
  fittracker: { title: 'FitTracker: Private Android Fitness App', description: 'An Android fitness tracker that keeps your data on your phone. Food logging with Gemma, running on the device, is in development.' },
  'himal-ash': { title: 'Himal Ash: 2D Action Game in Unity 6', description: 'A 2D action platformer in Unity 6 and C#. Three connected levels and a boss arena, built in about two weeks.' },
  'real-time-pose-analysis-and-exercise-quality-tracking-system': { title: 'Exercise Rep Counter with MediaPipe', description: 'A Python rep counter and form checker built with MediaPipe and OpenCV. It uses joint angles, so camera distance matters less.' },
  'high-performance-route-optimization': { title: 'Traveling Salesman on HPC and AWS', description: 'One route search run on two clusters and AWS at the same time, then compared on speed and cost. Built with Python and SLURM.' },
  'football-goal-and-pass-prediction': { title: 'Football Goal and Pass Prediction', description: 'Neural networks that say how likely a shot is to go in. Built on 99,746 StatsBomb shots, with a test AUC of 0.80 for goals and 0.89 for passes.' },
  cancook: { title: 'CanCook: NestJS and Next.js Cooking App', description: 'A cooking platform that checks your pantry before you start. A team project in NestJS, Next.js and PostgreSQL by Darpan Chapagain and two others.' },
  'web-app-for-managing-cluster-jobs': { title: 'Django App for Supercomputer Jobs', description: 'A Django web app on AWS that controls jobs on the Pitzer cluster at the Ohio Supercomputer Center, with no command line needed.' },
  'flu-survey-model': { title: 'Logistic Regression From Scratch', description: 'Logistic regression written by hand in Python and tested on a flu survey of 410 students. It scored 82.9%, against 79.3% for the lazy answer.' },
  'newborn-birthweight-analysis': { title: 'Birthweight Analysis in SPSS', description: 'What goes with a lower birthweight? An SPSS study of 598 birth records, looking at smoking, twins and triplets, with confidence intervals.' },
  'artwork-image-clustering': { title: 'Clustering Paintings with VGG-16', description: 'Grouping 100 WikiArt paintings with K-means. A general network, VGG-16, did better than one made for art, and both scores were low.' },
  'credit-union-analytics-dashboard': { title: 'Credit Union Dashboard in Power BI', description: 'A Power BI dashboard that splits credit union members into groups and puts the numbers on a page. Built on simulated data.' },
  'portfolio-website-and-games': { title: 'This Website and Its Two Games', description: 'How this portfolio works: a resume, a cut-paper storyboard, two browser games and a map of jobs, on a fast static site.' },
};

export type Focus = {
  slug: string;
  /** Name in the footer and on the other pages. */
  label: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** What he wants from this kind of role. */
  looking?: string;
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
      { n: '3 days to 1 hour', text: 'or less, to open a bank account' },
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
    title: 'AI Developer: Machine Learning and Vision | Darpan Chapagain',
    description: 'AI projects by Darpan Chapagain: football models built on 99,746 shots, a MediaPipe rep counter, and an on-phone food log in development.',
    h1: 'AI developer',
    lead: 'I build AI that does a real job and can be checked. So far that means prediction models in PyTorch and computer vision for exercise. A language model that runs on the phone is in the works.',
    proof: [
      { n: '99,746', text: 'football shots in the data behind my goal predictor' },
      { n: '0.89 AUC', text: 'on test data, predicting if a pass succeeds' },
      { n: 'Full reps only', text: 'My rep counter measures joints, so half a curl never counts' },
    ],
    work: [
      { title: 'A language model on an Android phone', text: 'FitTracker is getting a small Gemma model that turns "chicken and rice for lunch" into a food log, right on the phone. This part is still in development.', project: 'fittracker' },
      { title: 'Counting reps with a camera', text: 'Python, MediaPipe and OpenCV track your joints and measure the angles. A rep only counts when you finish the full movement.', project: 'real-time-pose-analysis-and-exercise-quality-tracking-system' },
      { title: 'Predicting goals and passes', text: 'I led a team of three on this one. We split the data by match so the test was fair. The models reached a test AUC of 0.80 for goals and 0.89 for passes.', project: 'football-goal-and-pass-prediction' },
      { title: 'Big searches on a cluster', text: 'One route search, run on two clusters and AWS at the same time, then compared on speed and cost.', project: 'high-performance-route-optimization' },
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
    looking: 'Looking for an internship',
    proof: [
      { n: '99,746', text: 'football shots in the data' },
      { n: '0.80 and 0.89', text: 'test AUC, for goals and for passes' },
      { n: '3 people', text: 'on the team I led to build it' },
    ],
    work: [
      { title: 'The whole path, not just the model', text: 'For the football project I built the data loading, the split by match, the evaluation and the models: an MLP and Deep Sets.', project: 'football-goal-and-pass-prediction' },
      { title: 'A split that keeps the test fair', text: "Shots from one match look alike. If a match lands in both training and test, the score lies. So each match goes to one side only." },
      { title: 'From scratch, to know how it works', text: 'I wrote logistic regression by hand on a survey of 410 students. It scored 82.9%, against 79.3% for always guessing the common answer.', project: 'flu-survey-model' },
      { title: 'Making models fit on a phone', text: 'FitTracker is getting a small Gemma model that runs on the device. It is still in development.', project: 'fittracker' },
    ],
    tools: 'Python, PyTorch, scikit-learn, XGBoost, SHAP, pandas, NumPy, SLURM, Singularity, MediaPipe, SQL',
    questions: [
      { q: 'Have you worked as an ML engineer?', a: "Not as a job title. This is project work from my master's. My job experience is in software delivery, PHP development and support, which is where I learned to ship." },
      { q: 'Why does the baseline matter?', a: "Without one, a number means nothing. 82.9% sounds great until you learn that guessing gets you 79.3%." },
    ],
  },
  {
    slug: 'data-scientist', label: 'Data scientist and analyst', art: 'card',
    title: 'Data Scientist and Data Analyst | Darpan Chapagain',
    description: 'Data projects by Darpan Chapagain: newborn birthweight, a flu survey, art clustering and football. Statistics, Python, SQL, SPSS and Power BI.',
    h1: 'Data scientist and analyst',
    lead: 'I like questions with a decision at the end. I pick the simplest method that answers it, then explain the result so anyone in the room can use it.',
    looking: 'Looking for an internship',
    proof: [
      { n: '598', text: 'newborn records in a birthweight study' },
      { n: '410', text: 'students in a flu survey model' },
      { n: '100', text: 'paintings grouped by how they look' },
    ],
    work: [
      { title: 'What goes with birthweight', text: 'I analysed 598 birth records in SPSS. Babies of mothers who smoked were about 221 g lighter on average. That is a link, and I was careful not to call it a cause.', project: 'newborn-birthweight-analysis' },
      { title: 'Sorting paintings without labels', text: 'I grouped 100 WikiArt images. A general network, VGG-16, grouped them better than one made for art: a silhouette score of 0.124 against 0.061. Both are low, and I said so.', project: 'artwork-image-clustering' },
      { title: 'A dashboard people can read', text: 'I built a credit union dashboard in Power BI, using simulated data.', project: 'credit-union-analytics-dashboard' },
      { title: 'Numbers that changed a product', text: 'At Digital Product Labs I turned support tickets into fixes. Tickets on the Shopify and Etsy sync fell 30%.', project: 'e-commerce-marketplace-integration-and-synchronization-platform' },
    ],
    tools: 'Python, pandas, NumPy, scikit-learn, SQL, SPSS, Power BI, SHAP, XGBoost, Mixpanel',
    questions: [
      { q: 'Have you worked as a data scientist or analyst?', a: "Not as a job title. The studies here are from my master's. In my jobs I used data to decide what to fix and to show that it worked." },
      { q: 'What do you do when a result is weak?', a: "I say it's weak. A clear no saves more time than a stretched maybe." },
    ],
  },
  {
    slug: 'cloud-engineer', label: 'Cloud engineer', art: 'route',
    title: 'Cloud and HPC Projects: AWS, SLURM | Darpan Chapagain',
    description: 'Cloud projects by Darpan Chapagain: one search run on AWS and two clusters at once, and a Django app on AWS that controls cluster jobs.',
    h1: 'Cloud engineer',
    lead: 'I run heavy work where it makes sense, on a cloud server or on a cluster, and I check what it costs before I make it bigger.',
    looking: 'Looking for an internship',
    proof: [
      { n: '3 places', text: 'at once: AWS and two clusters, on one problem' },
      { n: 'Speed and cost', text: 'compared before scaling up' },
      { n: '1 web app', text: 'on AWS, in charge of jobs on a supercomputer' },
    ],
    work: [
      { title: 'One search, three sets of machines', text: "I split a traveling salesman search across Wright State's cluster, the Ohio Supercomputer Center and AWS EC2, then compared speed and cost.", project: 'high-performance-route-optimization' },
      { title: 'Cluster jobs from a browser', text: 'I built a Django app on AWS that manages jobs at the Ohio Supercomputer Center, so you can skip the command line.', project: 'web-app-for-managing-cluster-jobs' },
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
    slug: 'project-manager', label: 'Project manager', art: 'ticket',
    title: 'Technical Project Manager, Fintech | Darpan Chapagain',
    description: 'Darpan Chapagain has managed software delivery at AMNIL and F1Soft, for 16 banks at once, and worked as a Scrum Master for a US client.',
    h1: 'Technical project manager',
    lead: 'This was my job at AMNIL and F1Soft, and I was a Scrum Master before that. I keep the plan honest, the team unblocked and the client told early, even when the news is bad.',
    proof: [
      { n: '16 banks', text: 'delivered to at the same time' },
      { n: '5 projects', text: 'shipped in two quarters, two of them large' },
      { n: '60%', text: 'higher client satisfaction at F1Soft, from our own surveys' },
    ],
    work: [
      { title: 'Five banking products, one mixed team', text: 'At AMNIL I led backend, frontend, QA, design and DevOps, from the first backlog to going live.', href: '/work/#amnil-technologies', link: 'See the AMNIL work' },
      { title: 'Large Scale Scrum across departments', text: 'At F1Soft, 16 clients pulled in 16 directions. I put the teams on one backlog, and delivery got 20% faster.', href: '/journey/#level-3', link: 'See the F1Soft chapter' },
      { title: 'A risky cutover, done once', text: 'We moved 100,000+ customer records with every batch checked. No data loss, no rollback.', project: 'large-scale-banking-data-migration-and-validation' },
      { title: 'Teaching the next ones', text: 'I designed the PM internship at AMNIL and mentored the interns in Agile, user stories, sprints and Jira.', href: '/journey/#level-4', link: 'See the AMNIL chapter' },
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
      { q: 'Was your title business analyst?', a: 'No. I did this work as a Technical Project Manager. I wrote the documents and drew the workflows, and the bank and the developers shaped them with me.' },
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
      { title: 'A web platform with a team', text: 'For CanCook, a cooking platform, I built API features and database tables in NestJS, Next.js and PostgreSQL.', project: 'cancook' },
      { title: 'An Android app on my own', text: 'FitTracker keeps all your data on your phone. I use it myself, and I am still building it.', project: 'fittracker' },
      { title: 'A web app to manage a cluster', text: 'A Django app on AWS that controls jobs at the Ohio Supercomputer Center.', project: 'web-app-for-managing-cluster-jobs' },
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
      { title: 'A platform game in the browser', text: 'Run, jump, throw paper planes and beat bosses, from Kathmandu to Ohio. It went from an idea to live in two days.', href: '/play/walk/', link: 'Play the side-scroller' },
      { title: 'A sketchbook you can play', text: 'The same story, told by tapping, dragging and drawing. Made the same way.', href: '/play/sketchbook/', link: 'Play the sketchbook' },
    ],
    tools: 'Unity 6, C#, Cinemachine, Unity Input System, TypeScript, HTML canvas, Git',
    questions: [
      { q: 'Have you worked at a game studio?', a: 'No. These are my own projects and a game jam.' },
      { q: 'How do you know if a game is fun?', a: 'I watch someone else play it and say nothing. Where they stop smiling is what I fix next.' },
    ],
  },
  {
    slug: 'scrum-master', label: 'Scrum Master', art: 'kanban',
    title: 'Scrum Master, Scrum and LeSS | Darpan Chapagain',
    description: 'Darpan Chapagain was a Scrum Master for a US software client for 20 months, then ran Large Scale Scrum for 16 banks. Delivery got 20% faster.',
    h1: 'Scrum Master',
    lead: "This was my title from June 2021 to February 2023. I ran the meetings, and I tried to make sure each one was worth having.",
    proof: [
      { n: '20 months', text: 'as a Scrum Master for a US client' },
      { n: '20%', text: 'faster delivery at F1Soft with LeSS' },
      { n: '16 banks', text: 'on one shared backlog' },
    ],
    work: [
      { title: 'Scrum for a team that ships apps', text: 'Planning, standups, reviews and retros at Digital Product Labs. I had been answering the support tickets, so I knew which backlog items hurt customers most.', project: 'e-commerce-marketplace-integration-and-synchronization-platform' },
      { title: 'One backlog for whole departments', text: 'F1Soft had many teams and 16 clients. We used Large Scale Scrum so everyone pulled from the same list.', href: '/journey/#level-3', link: 'See the F1Soft chapter' },
      { title: 'Passing it on', text: 'At AMNIL I taught Agile, sprints and user stories to interns and junior project managers.', href: '/journey/#level-4', link: 'See the AMNIL chapter' },
    ],
    tools: 'Scrum, LeSS, Jira, ClickUp, Trello, Confluence, user stories, sprint planning, retros',
    questions: [
      { q: 'Which Scrum certificates do you have?', a: "Scrum Master training from Proshore, done in-house, and Google's Agile Project Management certificate." },
      { q: 'What is LeSS?', a: 'Large Scale Scrum. Several teams share one backlog and build one product, instead of each team running its own plan.' },
    ],
  },
  {
    slug: 'customer-success-manager', label: 'Customer success manager', art: 'tea',
    title: 'Customer Success Manager, SaaS and Fintech | Darpan Chapagain',
    description: 'Darpan Chapagain raised customer satisfaction from 75% to 90% for a Shopify app company, and by 60% across 16 banks. Based in Ohio.',
    h1: 'Customer success manager',
    lead: "I've looked after online sellers and banks. They want the same thing. Tell me what's going on, fix what I reported, and don't make me ask twice.",
    proof: [
      { n: '75% to 90%', text: 'customer satisfaction, in a year' },
      { n: '16 banks', text: 'looked after at once' },
      { n: '4.5 to 4.8', text: 'app store rating' },
    ],
    work: [
      { title: 'Complaints that became features', text: 'The same tickets kept coming back, so we put them in the backlog and fixed the cause. The app rating followed.', project: 'e-commerce-marketplace-integration-and-synchronization-platform' },
      { title: 'We asked, every quarter', text: 'At F1Soft we surveyed the banks after launch and again each quarter. Satisfaction rose 60%.', href: '/journey/#level-3', link: 'See the F1Soft chapter' },
      { title: 'A team that answers fast', text: 'I led and trained 6 people. Replies went from 12 hours to 45 minutes.', href: '/journey/#level-2', link: 'See the Proshore chapter' },
    ],
    tools: 'HelpScout, Mixpanel, Jira, Confluence, surveys, onboarding, SQL, Power BI, Slack',
    questions: [
      { q: 'Was your title customer success?', a: 'No. I led customer support at Digital Product Labs and managed 16 bank clients at F1Soft as a project manager. Keeping customers was a big part of both.' },
      { q: 'What do you do with an unhappy customer?', a: "Say what happened and when it will be fixed. Then write back when I said I would, even if there's no news yet." },
    ],
  },
  {
    slug: 'solutions-engineer', label: 'Solutions and sales engineer', art: 'route',
    title: 'Solutions Engineer and Sales Engineer | Darpan Chapagain',
    description: 'Darpan Chapagain learned sales in customer service and code by fixing the bugs customers reported. Shopify apps, banking APIs, 16 bank clients.',
    h1: 'Solutions and sales engineer',
    lead: 'I learned sales in customer service. You hear what someone needs, show them what works, and stay honest about what doesn\'t. I can also open the code and check.',
    proof: [
      { n: '$11,000', text: 'of new revenue from features we launched at F1Soft' },
      { n: '16 banks', text: 'each with its own rules and core system' },
      { n: '95%+', text: 'ticket satisfaction' },
    ],
    work: [
      { title: 'Two and a half years of talking to sellers', text: 'I supported Shopify, Etsy and WooCommerce sellers. I also fixed bugs in the apps they were asking about.', project: 'e-commerce-marketplace-integration-and-synchronization-platform' },
      { title: 'APIs both sides could agree on', text: 'At AMNIL I defined and checked the core banking API workflows, and wrote them up for the bank and the developers.', project: 'digital-account-opening-and-compliance-automation-system' },
      { title: 'Explaining tools to a room', text: 'I gave a talk at Proshore on using Hotjar to improve a website. The audience was international.', href: 'https://proshore.eu/kss-level-up-website-with-hotjar/', link: 'See the talk' },
    ],
    tools: 'REST APIs, webhooks, SQL, PHP, Python, Shopify, core banking systems, Figma, Lucidchart, BRDs',
    questions: [
      { q: 'Have you worked in sales?', a: 'Not with that title. I learned it in customer service, where you find out why people buy, why they stay and why they leave.' },
      { q: 'Is a solutions engineer the same as a sales engineer?', a: 'Often, yes. Both help a customer work out if the product fits, and both answer the technical questions. Some companies also ask the solutions engineer to set it up.' },
    ],
  },
  {
    slug: 'implementation-manager', label: 'Implementation manager', art: 'biplane',
    title: 'Implementation Manager, Banking Software | Darpan Chapagain',
    description: 'Darpan Chapagain rolled out banking software for 16 institutions and moved 100,000+ customer records with no data loss and no rollback.',
    h1: 'Implementation manager',
    lead: "The contract is signed and now the software has to work with real data. That's the part I know. I've done it with banks, where a lost record is a serious problem.",
    proof: [
      { n: '100,000+', text: 'customer records moved, none lost' },
      { n: '16 banks', text: 'each with its own setup' },
      { n: '3 days to 1 hour', text: 'or less, to open an account' },
    ],
    work: [
      { title: 'Moving the old data', text: 'We checked the records, moved them in batches and compared the counts each time. A way back was ready. We never used it.', project: 'large-scale-banking-data-migration-and-validation' },
      { title: 'One product, sixteen setups', text: 'Each bank had its own compliance rules, branding and core banking system. I ran mobile and internet banking for all of them at once.', href: '/journey/#level-3', link: 'See the F1Soft chapter' },
      { title: 'A payroll that can\'t half work', text: 'It checks the full batch, waits for approval, then posts everything or nothing. It pays 10,000+ people a month.', project: 'automated-banking-payroll-processing-system' },
    ],
    tools: 'Data migration, core banking integrations, REST APIs, SQL, Oracle, MySQL, Jira, Confluence, BRDs, training',
    questions: [
      { q: 'What usually goes wrong in an implementation?', a: "The data. Old records don't fit new rules, and nobody finds out until go-live. So check the data first, and move it in small batches." },
      { q: 'Was your title implementation manager?', a: 'No, project manager. Rolling software out to banks was a large part of that job at F1Soft and AMNIL.' },
    ],
  },
  {
    slug: 'technical-support-engineer', label: 'Technical support engineer', art: 'alerts',
    title: 'Technical Support Engineer and Team Lead | Darpan Chapagain',
    description: 'Darpan Chapagain started in technical support, fixed the PHP behind the tickets, then led the team. Replies went from 12 hours to 45 minutes.',
    h1: 'Technical support engineer',
    lead: 'This is where I started: customer technical support and PHP developer, in one job. A year later I was leading the team.',
    proof: [
      { n: '45 minutes', text: 'to reply, down from 12 hours' },
      { n: '30%', text: 'fewer tickets on the Shopify and Etsy sync' },
      { n: '14 days', text: 'in a row, to end a company-wide outage' },
    ],
    work: [
      { title: 'From the ticket to the code', text: 'I read the complaint, found the bug and shipped the fix in PHP and Laravel. Better error handling meant sellers had less to write in about.', project: 'e-commerce-marketplace-integration-and-synchronization-platform' },
      { title: 'A help desk that sorts itself', text: 'I rebuilt our HelpScout setup with automatic tags and clearer FAQ answers.' },
      { title: 'The outage', text: 'Syncing broke for everyone. We worked 14 days straight to bring it back, and I got the Key Contributor Award for it.', href: '/journey/#level-2', link: 'See the outage' },
    ],
    tools: 'HelpScout, Jira, Slack, PHP, Laravel, MySQL, webhooks, API logs, Shopify, Etsy, eBay, Amazon, WooCommerce',
    questions: [
      { q: 'Do you still like support work?', a: "Yes. It's the quickest way to learn what a product really does, and what people wish it did." },
      { q: 'How did replies get so much faster?', a: 'Automatic tags sent each ticket to the right place, better FAQs answered the simple ones, and I trained the team on the hard ones.' },
    ],
  },
  {
    slug: 'forward-deployed-engineer', label: 'Forward deployed engineer', art: 'compass',
    title: 'Forward Deployed Engineer | Darpan Chapagain',
    description: 'Darpan Chapagain has worked with 16 bank clients and in the code of five Shopify apps. A forward deployed engineer needs both sides.',
    h1: 'Forward deployed engineer',
    lead: "Half this job is code. The other half is sitting with a customer until you know what they need. I've done both halves, just not under this title yet.",
    proof: [
      { n: '16 banks', text: 'as clients, each with its own rules' },
      { n: '5 apps', text: 'on the Shopify store that I worked on' },
      { n: '2 days', text: 'from idea to live, for the platform game on this site' },
    ],
    work: [
      { title: 'The customer half', text: 'Banks with their own compliance rules and core systems. I found out what each one needed, wrote it down and got it delivered.', project: 'digital-account-opening-and-compliance-automation-system' },
      { title: 'The code half', text: 'Two and a half years around Shopify apps: PHP and Laravel fixes, webhooks, and jobs that retry when a marketplace fails.', project: 'e-commerce-marketplace-integration-and-synchronization-platform' },
      { title: 'The AI half', text: "Yes, that's three. My rep counter runs a vision model live on camera, and FitTracker will use a small language model on the phone. That part is still in development.", project: 'fittracker' },
    ],
    tools: 'Python, TypeScript, PHP, SQL, REST APIs, webhooks, AWS, MediaPipe, PyTorch, BRDs, Figma',
    questions: [
      { q: 'What does a forward deployed engineer do?', a: "Works directly with a customer to build software that fits their own systems. It's part engineer and part consultant." },
      { q: 'Do you build with AI?', a: 'Yes, with models inside a product. I give the model one small job and put a check behind it.' },
    ],
  },
  {
    slug: 'digital-marketer', label: 'Digital marketer', art: 'star',
    title: 'Digital Marketing and SEO | Darpan Chapagain',
    description: 'Darpan Chapagain managed a bank website that got 70% faster and kept visitors 2.3x longer, and has run social media and spoken on Hotjar.',
    h1: 'Digital marketer',
    lead: 'I came to marketing from the product side. Help the right people find the page, make it quick and clear, then check whether it worked.',
    proof: [
      { n: '2.3x', text: "page retention on Nabil Bank's site" },
      { n: '70%', text: 'faster site' },
      { n: '4.5 to 4.8', text: 'app store rating' },
    ],
    work: [
      { title: 'A bank website marketing could run', text: 'I managed a site where the marketing team builds its own pages, sets its own search text and drops in a loan calculator. No developer needed.', project: 'banking-microsite-and-content-management-platform' },
      { title: 'Social media manager', text: 'In early 2024 I ran Instagram, Facebook and LinkedIn part-time for Shangrila Hotel Training Center, and designed the campaign posts in Canva.' },
      { title: 'Watching what visitors do', text: 'I gave a talk at Proshore on using Hotjar to improve a website.', href: 'https://proshore.eu/kss-level-up-website-with-hotjar/', link: 'See the talk' },
      { title: 'Products in more places', text: 'I worked on Shopify apps that list products on Etsy, eBay and Faire, and send product feeds to affiliate networks.', project: 'e-commerce-marketplace-integration-and-synchronization-platform' },
    ],
    tools: 'SEO, Hotjar, Mixpanel, Canva, Figma, WordPress, Shopify, affiliate product feeds, Power BI',
    questions: [
      { q: 'Have you worked in marketing?', a: 'As a part-time social media manager in 2024. The rest I learned from building products that people had to be able to find.' },
      { q: 'What do you check first on a slow page?', a: 'The pictures. They are often the heaviest thing on it, and the easiest to fix.' },
    ],
  },
];

/** /jack-of-all-trades/: the page that ties the roles together. The network and the combinations are in web.ts. */
export const jack = {
  slug: 'jack-of-all-trades',
  label: 'Jack of all trades',
  title: 'Product, Software, AI, Sales, Marketing | Darpan Chapagain',
  description: 'Product, software, data, customers, sales and marketing. Pick any of 62 jobs and see which parts of it Darpan Chapagain has already done.',
  h1: ['Jack of all trades.', 'Faster at all of them, with AI.'],
  lead: "These jobs look unrelated. They aren't. I keep using the same twelve habits, whether it's a bank, a gym app or a game. Three of them together make a job.",
  all: { title: '62 jobs, and where I did part of each', text: 'Some of these were my title. Others were part of the work under another title, or a project of my own. Open a group to see where.' },
  fresh: { title: 'Not on the list?', text: "Ask me anyway. With AI I can learn a new area quickly and have something to show you soon. I'll also tell you on day one what I don't know yet." },
  proof: { title: "Don't take my word for it", text: 'The platform game on this site went from an idea to live in two days. Go and break it.', links: [{ href: '/play/walk/', text: 'Play it' }, { href: '/journey/', text: 'See the storyboard' }] },
  limits: { title: 'Where I still need people', text: "AI doesn't make me a whole team. A designer, a security reviewer or a senior engineer will see things that AI and I both miss. I'd rather ask them early." },
};
