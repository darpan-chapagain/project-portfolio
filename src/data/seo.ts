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
];

/** /jack-of-all-trades/: the page that ties the roles together. `done` is resume fact. `ai` is how he works now. `mine` is what he never hands over. */
export const jack = {
  slug: 'jack-of-all-trades',
  label: 'Jack of all trades',
  title: 'Product, AI and Shopify, All in One | Darpan Chapagain',
  description: 'Darpan Chapagain has worked in product, development and support. See what he did in each role, and how AI helps him do it better now.',
  h1: ['Jack of all trades.', 'Master of all, with AI.'],
  lead: "The old saying ends with \"master of none\". That was fair when going deep in four jobs took four careers. I've done real work in every one of these areas. AI now covers the slow parts, and I bring the judgement.",
  roles: [
    { slug: 'product-manager', title: 'Product manager', done: 'Shipped banking products for 16+ institutions. Cut account opening from 3 days to under an hour.', ai: 'Groups hundreds of support tickets by problem. Drafts user stories and test cases. Turns an idea into something people can click the same day.', mine: 'Talking to people, choosing what to build first, and saying no.' },
    { slug: 'ai-developer', title: 'AI developer', done: 'Built an exercise rep counter, and football models that reach 0.89 AUC on passes. FitTracker, with AI on the phone, is in progress.', ai: 'Writes the repetitive code, explains papers and suggests tests, so I can try more ideas in a week.', mine: 'Fair test data, knowing when a good score is a fluke, and keeping personal data safe.' },
    { slug: 'shopify-developer', title: 'Shopify developer and support', done: 'Fixed and shipped updates on five live Shopify apps. Cut replies from 12 hours to 45 minutes.', ai: 'Finds the likely cause in the logs and drafts a reply before I open the ticket.', mine: 'Checking the fix on a real store, and answering an upset seller like a person.' },
    { slug: 'ai-product-manager', title: 'AI product manager', done: 'Ran bank compliance work, and built AI projects of my own. This is the job where the other three meet.', ai: 'Tests a model on real examples early, before a team spends months on it.', mine: 'Deciding where AI should not be used. In banking, that matters most.' },
  ],
  proof: { title: "Don't take my word for it", text: 'I made this website and its two games with AI. I set the direction, played every version, and sent plenty of it back to be redone.', links: [{ href: '/play/', text: 'Play the games' }, { href: '/journey/', text: 'See the storyboard' }] },
  limits: { title: 'Where I still need people', text: "AI doesn't make me a whole team. A designer, a security reviewer or a senior engineer will see things that AI and I both miss. I'd rather ask them early." },
};
