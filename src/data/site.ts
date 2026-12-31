// Everything personal lives here so it is easy to edit in one place.

import reading from './reading-now.json';

export const person = {
  name: 'Darpan Chapagain',
  first: 'Darpan',
  last: 'Chapagain',
  syllables: 'Dar·pan Cha·pa·gain',
  ipa: '/ˈdɑːr.pʌn ˈtʃɑː.pɑː.ɡɑː.ɪŋ/',
  sayIt: 'DAR-pun CHAH-pah-gah-ing',
  nepali: 'दर्पण',
  email: 'darpanchapagain8@gmail.com',
  linkedin: 'https://www.linkedin.com/in/darpan-chapagain-8h28',
  github: 'https://github.com/darpan-chapagain',
  location: 'Fairborn, Ohio',
  school: 'Wright State University',
  nepaliFull: ['दर्पण', 'चापागाईं'],
  hometown: 'Kathmandu, Nepal',
  description:
    'Technical product manager with four years in software, most recently banking products for 16+ financial institutions. Now an M.S. Computer Science student at Wright State University.',
};

export type Role = {
  start: string;
  end: string;
  company: string;
  place: string;
  titles: string[];
  summary: string;
  /** Short wins. <strong> marks the number that matters. */
  highlights: string[];
  /** Role changes inside one company, oldest first. */
  steps?: { title: string; when: string }[];
  /** One number for the career line on the home page. */
  headline: string;
  projects: string[];
};

export const roles: Role[] = [
  {
    start: 'Mar 2024',
    end: 'May 2025',
    company: 'AMNIL Technologies',
    place: 'Kathmandu, hybrid',
    titles: ['Technical Project Manager'],
    headline: 'Account opening cut from <strong>3 days to under 1 hour</strong>',
    summary:
      'Led delivery of 5+ enterprise banking products from backlog to production, with backend, frontend, QA, design and DevOps on the team.',
    highlights: [
      'Compliance automation for CDD and ECDD cut customer onboarding from <strong>3 days to under 1 hour</strong> and manual document errors by <strong>60%</strong>.',
      'Payroll automation now runs securely for <strong>10,000+ employees</strong> a month, with <strong>40%</strong> less HR effort.',
      'SMS and Viber notifications with provider failover reach a <strong>99.5%+</strong> delivery rate.',
      'Nabil Bank’s microsite got <strong>70%</strong> faster and kept visitors <strong>2.3x</strong> longer.',
      'Shipped 3 small and 2 large projects in two quarters, and ran the PM internship program.',
    ],
    projects: [
      'digital-account-opening-and-compliance-automation-system',
      'automated-banking-payroll-processing-system',
      'enterprise-access-control-and-role-management-platform',
      'multi-channel-banking-notification-system',
      'banking-microsite-and-content-management-platform',
      'learning-management-and-job-matching-platform',
    ],
  },
  {
    start: 'Aug 2023',
    end: 'Jan 2024',
    company: 'F1Soft International',
    place: 'Kathmandu, onsite',
    titles: ['Project Manager'],
    headline: 'Mobile banking for <strong>16 banks</strong> and <strong>100,000+</strong> users',
    summary:
      'Ran mobile and internet banking delivery for 16 financial institutions at once, each with its own compliance rules, branding and core banking system.',
    highlights: [
      'The apps served <strong>100,000+</strong> users across banks including NIMB, Nepal Bank, ADBL and Everest Bank.',
      'Brought in Large Scale Scrum across departments and sped up delivery by <strong>20%</strong>.',
      'Migrated <strong>100,000+</strong> legacy customer records with zero data loss and zero rollbacks.',
      'Launched features that brought in <strong>$11,000</strong> of new revenue, and lifted client satisfaction by <strong>60%</strong>.',
    ],
    projects: ['large-scale-banking-data-migration-and-validation'],
  },
  {
    start: 'Jan 2021',
    end: 'Jul 2023',
    company: 'Proshore (Digital Product Labs)',
    place: 'Remote, for a US client',
    titles: ['Tech Support Team Lead', 'Scrum Master'],
    headline: 'Customer replies cut from <strong>12 hours to 45 minutes</strong>',
    summary:
      'SaaS that keeps Shopify, Etsy, WooCommerce, Amazon and eBay stores in sync. Started out fixing bugs in PHP, ended up leading the support team.',
    steps: [
      { title: 'Support and PHP developer', when: 'Jan 2021 to Feb 2022' },
      { title: 'Scrum Master', when: 'Jun 2021 to Feb 2023' },
      { title: 'Team lead', when: 'Jan 2022 to Jul 2023' },
    ],
    highlights: [
      'Cut average customer response time from <strong>12 hours to 45 minutes</strong>.',
      'Fed client feedback straight into the backlog and took the app store rating from <strong>4.5 to 4.8</strong>.',
      'Raised customer satisfaction from <strong>75% to 90%</strong> in a year, leading a team of 6.',
      'Key Contributor Award for <strong>14 straight days</strong> on a company-wide outage.',
    ],
    projects: ['e-commerce-marketplace-integration-and-synchronization-platform'],
  },
];

// Smaller jobs, shown as short lines on the Work page.
export const otherJobs = [
  { when: '2026', title: 'Student worker, campus dining', where: 'Quest Food Management, Wright State', text: 'Served customers in the busy hours, helped with food prep, and kept things stocked and clean alongside the kitchen staff.' },
  { when: 'Feb to Mar 2024', title: 'Social media manager, part-time', where: 'Shangrila Hotel Training Center, Nepal', text: 'Ran Instagram, Facebook and LinkedIn, and designed the campaign posts in Canva.' },
];

// Banks and financial institutions I've shipped for. Text only, no logos.
export const clients = [
  'Nabil Bank', 'NIMB', 'Nepal Bank', 'ADBL', 'Everest Bank', 'Citizens Bank', 'Muktinath', 'Shangrila', 'Mahalaxmi',
];

export const education = [
  {
    degree: 'M.S. Computer Science',
    school: 'Wright State University',
    place: 'Fairborn, Ohio',
    when: 'Expected December 2027',
    detail: 'GPA 4.00 / 4.00. Thesis planned for 2027, on how people talk about the measles vaccine on Reddit',
  },
  {
    degree: 'B.Sc. (Hons) Computing, First Class Honours',
    school: 'Islington College, London Metropolitan University',
    place: 'Kathmandu, Nepal',
    when: 'December 2023',
    detail: 'US GPA equivalent 3.98 / 4.00. Final year project: Work On Lancing, built in Laravel',
  },
];

// Add a url to show a "verify" link next to a certificate.
export const certifications: { name: string; issuer: string; url?: string }[] = [
  { name: 'Product Manager Professional Certificate', issuer: 'IBM, August 2026', url: 'https://www.coursera.org/account/accomplishments/specialization/BQM3E0YK87C5' },
  { name: 'Agile Project Management', issuer: 'Google, on Coursera', url: 'https://www.coursera.org/account/accomplishments/verify/MWUPJFA6H3P2' },
  { name: 'AI Essentials', issuer: 'Google, July 2024', url: 'https://www.coursera.org/account/accomplishments/verify/E62F7CW6MAGQ' },
  { name: 'Scrum Master Training', issuer: 'Proshore' },
  { name: 'PHP Development Training', issuer: 'Proshore' },
];

// The three projects on the home page, each with the line that sells it.
export const selectedWork: { id: string; line: string }[] = [
  {
    id: 'e-commerce-marketplace-integration-and-synchronization-platform',
    line: 'Rating up from 4.5 to 4.8, for sellers across four continents',
  },
  {
    id: 'large-scale-banking-data-migration-and-validation',
    line: '100,000+ customer records moved with zero data loss and zero rollbacks',
  },
  {
    id: 'fittracker',
    line: 'My own Android app. What you eat and how you train stays on your phone',
  },
];

// Little ticket stubs on the home and Work pages.
export const recognition = [
  { year: '2022', title: 'Key Contributor Award', where: 'Digital Product Labs', note: 'Fourteen straight days with the team, bringing back a company-wide sync outage.' },
  { year: '2023', title: 'Speaker', where: 'Proshore knowledge sharing', note: 'Talk to an international audience on Hotjar and analytics-driven UX.', link: 'https://proshore.eu/kss-level-up-website-with-hotjar/' },
  { year: '2024', title: 'Internship mentor', where: 'AMNIL Technologies', note: 'Designed and ran the PM internship: Agile, user stories, sprint structure, Jira.' },
  { year: '2026', title: 'Vice Secretary', where: 'Nepal Student Association, Wright State', note: 'Also community service chair. Events, outreach and coordination.' },
];

// Each note becomes a yellow sticky note on the How I build page, and a skills line on the Work page.
export const toolkit = [
  { heading: 'Product', items: 'User stories, backlogs, sprint planning, Scrum and LeSS, BRDs and SRS docs, KPIs' },
  { heading: 'Banking', items: 'Core banking integrations, maker-checker flows, CDD and ECDD, PEP and blacklist checks' },
  { heading: 'Build', items: 'PHP and Laravel, Python, Django, TypeScript, React, Next.js, NestJS, SQL, REST APIs, Kotlin, C#' },
  { heading: 'Data', items: 'MySQL, Oracle, PostgreSQL, Redis, RabbitMQ, pandas, Power BI, SPSS' },
  { heading: 'AI and vision', items: 'PyTorch, scikit-learn, XGBoost, SHAP, NumPy, MediaPipe, OpenCV' },
  { heading: 'Cloud and clusters', items: 'AWS EC2, SLURM, Singularity, Cloudflare Workers' },
  { heading: 'Commerce', items: 'Shopify, WooCommerce, Etsy, Amazon, eBay and Faire APIs' },
  { heading: 'Support and marketing', items: 'HelpScout, Hotjar, Mixpanel, SEO, Canva, social media' },
  { heading: 'Tools', items: 'Jira, Confluence, ClickUp, Figma, Balsamiq, Lucidchart' },
  { heading: 'Languages', items: 'Nepali, English, Hindi' },
];

// The "How I build" board. One card per project, every card links somewhere.
// Facts come from the project write-ups in README.md and the master resume.
export type BoardCard = {
  from: string;
  title: string;
  body: string;
  metric: string;
  project?: string;
  href?: string;
  label?: string;
};

export const board: { column: string; hint: string; cards: BoardCard[] }[] = [
  {
    column: 'Listen',
    hint: 'what customers feel',
    cards: [
      {
        from: 'DPL',
        title: 'Start in the support queue',
        body: 'My first job at Digital Product Labs was answering seller tickets on five Shopify apps that are still live. Replies went from 12 hours to 45 minutes.',
        metric: '4.5 → 4.8 app rating',
        project: 'e-commerce-marketplace-integration-and-synchronization-platform',
      },
      {
        from: 'AMNIL',
        title: 'Measure the wait',
        body: 'Customers never see the compliance rules. They see how long it takes to open an account.',
        metric: '3 days → under 1 hour',
        project: 'digital-account-opening-and-compliance-automation-system',
      },
      {
        from: 'AMNIL',
        title: 'The website is the front door',
        body: "For a lot of customers, the bank's website is the bank. We made Nabil Bank's microsite 70% faster.",
        metric: '2.3x page retention',
        project: 'banking-microsite-and-content-management-platform',
      },
    ],
  },
  {
    column: 'Decide',
    hint: 'what goes first',
    cards: [
      {
        from: 'F1Soft',
        title: 'Sixteen banks, one backlog',
        body: 'Mobile and internet banking for 16 banks at once. Large-Scale Scrum put every team on one shared backlog.',
        metric: '20% faster delivery',
        href: '/journey/#level-3',
        label: 'F1Soft, level 3 of my journey',
      },
      {
        from: 'AMNIL',
        title: 'One profile, not four tools',
        body: 'Learners were piecing together courses, certificates, resumes and job boards. We joined them into one skills profile.',
        metric: 'thousands of learners in Nepal',
        project: 'learning-management-and-job-matching-platform',
      },
      {
        from: 'Independent',
        title: 'Playable first, bigger later',
        body: 'Get a slice someone can play, then grow it. New moves and enemies plug into one state machine.',
        metric: '3 levels in about 2 weeks',
        project: 'himal-ash',
      },
    ],
  },
  {
    column: 'Build',
    hint: 'so it holds',
    cards: [
      {
        from: 'AMNIL',
        title: 'No partial execution',
        body: 'A payroll run posts in full or halts. Half a payroll is harder to fix than none.',
        metric: '10,000+ employees a month',
        project: 'automated-banking-payroll-processing-system',
      },
      {
        from: 'AMNIL',
        title: 'Revoke the way you grant',
        body: 'Taking access away runs through the same audited approval path as giving it.',
        metric: 'full audit trail',
        project: 'enterprise-access-control-and-role-management-platform',
      },
      {
        from: 'Independent',
        title: 'The model reads. The data decides.',
        body: 'A small model will read what you ate, in your own words. Every calorie comes from a verified database.',
        metric: 'AI logging in development',
        project: 'fittracker',
      },
      {
        from: 'Independent',
        title: 'Angles, not pixels',
        body: 'Form feedback comes from joint angles, so it holds up at any camera distance.',
        metric: 'real-time rep counting',
        project: 'real-time-pose-analysis-and-exercise-quality-tracking-system',
      },
    ],
  },
  {
    column: 'Ship',
    hint: 'and prove it',
    cards: [
      {
        from: 'AMNIL',
        title: 'Every message lands',
        body: 'SMS and Viber alerts with provider failover. If one provider drops, the next picks up and customers never notice.',
        metric: '99.5%+ delivery',
        project: 'multi-channel-banking-notification-system',
      },
      {
        from: 'F1Soft',
        title: 'Move it once',
        body: 'Check the data before, move it in verified batches, reconcile every count after. Nothing lost, nothing rolled back.',
        metric: '100,000+ records',
        project: 'large-scale-banking-data-migration-and-validation',
      },
      {
        from: 'Independent',
        title: 'Price it before you scale it',
        body: 'One route search ran on two clusters and on AWS at the same time, compared on speed and cost.',
        metric: '3 places at once',
        project: 'high-performance-route-optimization',
      },
    ],
  },
];

// The book lying flat on the Writing page's shelf. Edit it in the admin, or in reading-now.json (null for none):
// { "title": "Book title", "author": "Author name", "jacket": "moss" }
export const readingNow = reading as { title: string; author: string; jacket?: 'rust' | 'moss' | 'indigo' | 'plum' | 'mustard' } | null;

// Captions for the rotating card in the hero. `art` names a doodle in Doodles.astro.
// The hero reel opens on the real photo, plays through the doodles once, and comes back to rest on the photo.
export const heroFrames: { art?: string; photo?: string; alt?: string; caption: string }[] = [
  { photo: '/me/chicago.webp', alt: 'Darpan by the Chicago River', caption: 'Chicago. A long way from Kathmandu.' },
  { art: 'stupa', caption: 'Kathmandu. Where it started.' },
  { art: 'laptop', caption: 'Remote for a US client. PHP dev to team lead.' },
  { art: 'vault', caption: 'Banking software for 16+ banks in Nepal.' },
  { art: 'book', caption: 'Reading more. Reviews coming soon.' },
  { art: 'biplane', caption: 'Fairborn, Ohio. M.S. at Wright State.' },
];

export type Level = {
  /** Stable key. The games keep their own levels, in src/sketch and src/run. */
  id: string;
  n: number;
  place: string;
  when: string;
  title: string;
  /** What he was there. */
  role: string;
  /** Describes the scene for people who can't see it. The scene itself is in src/journey/scenes.js, under this level's id. */
  alt: string;
  /** The paper notes under the scene, in reading order. */
  notes: string[];
  learned?: string[];
  projects?: string[];
};

export const levels: Level[] = [
  {
    id: 'islington',
    n: 1,
    place: 'Kathmandu',
    when: 'Until 2023',
    title: 'Islington College',
    role: 'B.Sc. (Hons) Computing, awarded by London Metropolitan University',
    alt: "Paper scene: Darpan in a graduation gown outside Islington College, friends cheering, a work laptop on a desk nearby.",
    notes: [
      'I studied computing in Kathmandu.',
      'For most of it, I also worked at Proshore.',
      'Graduated with First Class Honours in December 2023.',
    ],
  },
  {
    id: 'proshore',
    n: 2,
    place: 'Remote, US client',
    when: 'Jan 2021 to Jul 2023',
    title: 'Proshore',
    role: 'Support and PHP developer, then Scrum Master and team lead',
    alt: "Paper scene: Darpan at a support desk with a headset. App rating 4.8, a storm cloud with lightning, a calendar on day 14.",
    notes: [
      'I started in support. Replies went from 12 hours to 45 minutes.',
      'We built what sellers asked for. The app rating went from 4.5 to 4.8.',
      'Then a company-wide outage. It took 14 straight days to fix, and won me a Key Contributor Award.',
    ],
    learned: ['PHP and Laravel', 'Scrum', 'Leading through a crisis', 'Public speaking'],
    projects: ['e-commerce-marketplace-integration-and-synchronization-platform'],
  },
  {
    id: 'f1soft',
    n: 3,
    place: 'Kathmandu',
    when: 'Aug 2023 to Jan 2024',
    title: 'F1Soft International',
    role: 'Project manager, mobile and internet banking',
    alt: "Paper scene: sixteen paper banks on strings, and files flying from an old cabinet to a new one over the team.",
    notes: [
      'I ran mobile and internet banking for 16 banks and financial institutions at once.',
      'I put every team on one backlog. Delivery got 20% faster.',
      'We moved 100,000+ customer records to a new system. Not one was lost.',
    ],
    learned: ['Large Scale Scrum', 'Multi-client delivery', 'Data migration'],
    projects: ['large-scale-banking-data-migration-and-validation'],
  },
  {
    id: 'amnil',
    n: 4,
    place: 'Kathmandu',
    when: 'Mar 2024 to May 2025',
    title: 'AMNIL Technologies',
    role: 'Technical project manager, enterprise banking',
    alt: "Paper scene torn in half. Left: a queue at a bank counter, 3 days. Right: a phone with a green tick, under 1 hour.",
    notes: [
      'Opening a bank account took 3 days. We got it under an hour.',
      'Our payroll system paid 10,000+ people a month. It ran in full or not at all.',
      'I designed the product internship and ran it.',
    ],
    learned: ['Core banking integrations', 'CDD and ECDD compliance', 'Mentoring PMs'],
    projects: [
      'digital-account-opening-and-compliance-automation-system',
      'automated-banking-payroll-processing-system',
      'enterprise-access-control-and-role-management-platform',
      'multi-channel-banking-notification-system',
      'banking-microsite-and-content-management-platform',
      'learning-management-and-job-matching-platform',
    ],
  },
  {
    id: 'flight',
    n: 5,
    place: 'Kathmandu to Ohio',
    when: '2025',
    title: 'The flight',
    role: 'One suitcase and a long way to go',
    alt: "Paper scene: a paper plane flies from the Himalayas and a stupa to a red barn in Ohio. Darpan stands with his suitcase.",
    notes: [
      'I left Kathmandu to study further.',
      "I landed in Ohio, next door to the Wright brothers' Dayton.",
    ],
  },
  {
    id: 'wright-state',
    n: 6,
    place: 'Fairborn, Ohio',
    when: 'Now',
    title: 'Wright State University',
    role: 'M.S. Computer Science, expected December 2027',
    alt: "Paper scene: Darpan at Wright State in the snow, next to a phone with an offline AI app and a model of the Wright brothers' plane.",
    notes: [
      "I'm doing my master's here, with a 4.0 GPA so far.",
      "I'm building a fitness app with AI that runs on the phone. No internet needed.",
      'Also a 2D game, a pose tracker, and route planning on a computing cluster.',
    ],
    learned: ['On-device AI', 'Game systems', 'Computer vision', 'High performance computing'],
    projects: ['fittracker', 'himal-ash', 'real-time-pose-analysis-and-exercise-quality-tracking-system', 'high-performance-route-optimization'],
  },
];

export const nextLevel = {
  title: 'Next level',
  when: 'Open to internships and full-time roles',
  story: "Product management is what I do best. I'm open to other work too.",
  alt: 'Paper scene: Darpan with a suitcase, pointing at a signpost. The big sign says product manager. The smaller ones say data, AI, support, software, sales and marketing.',
  results: [
    ['3 days to under 1 hour', 'Opening a bank account got that much faster.'],
    ['16 banks at once', 'Mobile banking for 100,000+ people, from one backlog.'],
    ['4.5 to 4.8 stars', 'The app rating, after we fixed what customers kept asking for.'],
  ],
};
