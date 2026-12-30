// The network on /jack-of-all-trades/: things he did -> habits he keeps using -> jobs they add up to.
// Every line needs a true sentence behind it. The checks at the bottom stop the build if a link has no proof.

export type Habit = 'listen' | 'trust' | 'plan' | 'clear' | 'found' | 'steps' | 'check' | 'failure' | 'code' | 'split' | 'prove' | 'machine';

export const habits: { id: Habit; name: string; means: string }[] = [
  { id: 'listen', name: 'Listen first', means: 'The complaint that keeps coming back is the real to-do list.' },
  { id: 'trust', name: 'Earn trust', means: 'People stay with someone who does what they said they would.' },
  { id: 'plan', name: 'One shared plan', means: 'Many teams, one list, and everyone knows what comes next.' },
  { id: 'clear', name: 'Make it clear', means: "If two people read it two ways, it isn't finished." },
  { id: 'found', name: 'Get found', means: 'The best product loses if nobody knows it exists.' },
  { id: 'steps', name: 'Step by step', means: "Every process is a set of steps, and you can't skip one." },
  { id: 'check', name: 'Check before acting', means: "Nothing important happens until it's been checked." },
  { id: 'failure', name: 'Plan for failure', means: 'Something will break. Decide now what happens next.' },
  { id: 'code', name: 'Hands on the code', means: 'Things I wrote myself, not only managed.' },
  { id: 'split', name: 'Split the load', means: 'A big job finishes sooner when the work is shared out.' },
  { id: 'prove', name: 'Prove it', means: 'A number means nothing until you compare it to something.' },
  { id: 'machine', name: 'Teach a machine', means: 'Let a model find the pattern, then test it hard.' },
];

export type Source = { id: string; name: string; links: Partial<Record<Habit, string>> };
export const places: { id: string; name: string; when: string; color: string; did: Source[] }[] = [
  {
    id: 'dpl', name: 'Digital Product Labs', when: '2021 to 2023', color: '#5f9d98',
    did: [
      { id: 'support', name: 'Support team', links: {
        listen: 'The same complaints kept coming back, so they went into the backlog as fixes.',
        clear: 'Trained a team of 6 and rebuilt how we handled tickets.',
        prove: 'Replies went from 12 hours to 45 minutes, and satisfaction from 75% to 90%.',
        trust: 'Ticket satisfaction of 95%+, and an app rating that went from 4.5 to 4.8.',
      } },
      { id: 'shopify', name: 'Shopify apps', links: {
        plan: 'Ran the planning and reviews as Scrum Master.',
        failure: 'Failed syncs were retried safely. When everything went down, I worked 14 days in a row to bring it back.',
        code: 'Fixed bugs and shipped updates in PHP and Laravel.',
        split: "Updates ran as background jobs, so a slow marketplace didn't hold up the rest.",
        found: 'One shop, with its products listed on Etsy, eBay and Faire too.',
      } },
      { id: 'talk', name: 'Hotjar talk', links: {
        clear: 'Gave the talk to an international audience.',
        prove: 'The topic: use what visitors really do to make a website better.',
      } },
    ],
  },
  {
    id: 'f1soft', name: 'F1Soft', when: '2023 to 2024', color: '#d9a62e',
    did: [
      { id: 'banks', name: '16 banks at once', links: {
        listen: 'We surveyed the banks after launch and every quarter.',
        trust: 'Sixteen clients at the same time, and their satisfaction rose 60%.',
        prove: 'The features we launched brought in $11,000 of new revenue.',
        plan: 'Every team worked from one backlog, and delivery got 20% faster.',
      } },
      { id: 'migration', name: 'Data migration', links: {
        steps: 'Check, move one batch, check again. Then the next.',
        failure: 'Every stage could be rolled back. We never needed to.',
        prove: 'Counted the records before and after. 100,000+ moved, none lost.',
      } },
    ],
  },
  {
    id: 'hotel', name: 'Hotel training center', when: '2024', color: '#a56a86',
    did: [
      { id: 'social', name: 'Social media', links: {
        found: 'Ran their Instagram, Facebook and LinkedIn, part-time.',
        clear: 'Designed the campaign posts in Canva.',
      } },
    ],
  },
  {
    id: 'amnil', name: 'AMNIL', when: '2024 to 2025', color: '#c8603f',
    did: [
      { id: 'accounts', name: 'Account opening', links: {
        clear: 'Wrote the requirements and drew the workflows and wireframes.',
        steps: 'Mapped every stage, so a request could never skip a check.',
        check: "One person proposes, another approves. Only then does the bank's system change.",
        prove: 'From 3 days to under an hour.',
      } },
      { id: 'payroll', name: 'Payroll', links: {
        check: 'No money moves until someone approves it.',
        failure: 'If one line is wrong, the whole run stops. Half a payroll is worse than none.',
        prove: '10,000+ people paid a month, with 40% less HR effort.',
      } },
      { id: 'access', name: 'Staff access', links: {
        steps: 'Taking access away follows the same steps as giving it.',
        check: 'Nobody gets access without approval, and every change is logged.',
        split: 'Approvals wait in a queue, so one slow answer blocks nobody else.',
      } },
      { id: 'alerts', name: 'SMS and Viber alerts', links: {
        failure: 'If one provider drops, the next takes over. More than 99.5% arrive.',
        prove: 'Every attempt was logged, so we knew what got through.',
      } },
      { id: 'nabil', name: 'Nabil Bank website', links: {
        clear: 'Set up so the marketing team could change a page without calling a developer.',
        prove: 'Site speed went up 70%, and page retention 2.3x.',
        found: 'Every page could be tuned for search without a developer.',
      } },
      { id: 'hivelaya', name: 'Hivelaya', links: {
        clear: 'You describe your skills once. The resume builder and the job matches both use it.',
        steps: 'Finish the course, pass the quiz, get the certificate. Only then does it count as a skill.',
        prove: 'Engagement numbers showed how people used the courses.',
      } },
      { id: 'internship', name: 'PM internship mentor', links: {
        plan: 'Taught interns how sprints work.',
        clear: 'Taught new PMs to write a user story someone can build from.',
        trust: 'Mentored the junior PMs too, not only the interns.',
      } },
    ],
  },
  {
    id: 'masters', name: 'Wright State', when: '2025 to now', color: '#5f7fa8',
    did: [
      { id: 'football', name: 'Football models', links: {
        plan: 'Led the team of three.',
        code: 'Built the data loading, the models and the tests.',
        prove: 'Kept each match on one side of the split, so the test was fair.',
        machine: 'Models that predict goals and passes, from data with 99,746 shots.',
      } },
      { id: 'cancook', name: 'CanCook', links: {
        clear: 'Wrote the requirements and drew the diagrams for the team.',
        code: 'Built API features and database tables in TypeScript.',
      } },
      { id: 'reps', name: 'Rep counter', links: {
        steps: 'A rep is a set of stages. Skip one and it doesn\'t count.',
        code: 'Written in Python with OpenCV.',
        machine: 'A model finds your joints on camera. The code measures the angles.',
      } },
      { id: 'cluster', name: 'Cluster and AWS', links: {
        code: 'Built a web app that controls jobs on a supercomputer.',
        split: 'One search, running on three sets of machines at once.',
        prove: 'Compared speed and cost across them.',
      } },
      { id: 'dashboard', name: 'Power BI dashboard', links: {
        clear: 'Turned credit union data into a page you can read. The data was simulated.',
      } },
      { id: 'nsa', name: 'Student association', links: {
        plan: 'Planned events and volunteers as community service chair.',
        found: 'Outreach for our events was part of the job.',
      } },
      { id: 'flu', name: 'Flu survey', links: {
        prove: '82.9% sounds great, until you learn that one answer for everyone gets 79.3%.',
        machine: 'Wrote the model by hand, to see how it really works.',
      } },
    ],
  },
  {
    id: 'quest', name: 'Quest Food Management', when: '2026', color: '#8a7bb0',
    did: [
      { id: 'dining', name: 'Campus dining', links: {
        trust: 'Served customers face to face, in the busy hours.',
        steps: 'Prep, stock, clean. Skip one and the next rush pays for it.',
        split: 'Shared the rush with the kitchen and the service staff.',
      } },
    ],
  },
  {
    id: 'own', name: 'My own projects', when: '2026', color: '#7f9c5e',
    did: [
      { id: 'fittracker', name: 'FitTracker', links: {
        check: 'Every calorie comes from a checked food database, never from the model.',
        code: 'My own Android app. I use it, and I am still building it.',
        machine: 'A small model that runs on the phone and reads your food log. Still in development.',
      } },
      { id: 'himalash', name: 'Himal Ash', links: {
        steps: 'The hero has 11 states, and each one knows what can come next.',
        code: 'Wrote all the code, in C# and Unity.',
      } },
      { id: 'website', name: 'This website', links: {
        clear: 'Turned a resume into a storyboard and two games.',
        found: 'Set up for search: page titles, preview pictures, quick loading.',
        check: 'AI wrote most of the code. Nothing goes live until I say so.',
      } },
    ],
  },
];

/** The families the jobs are sorted into. */
export const groups = [
  { id: 'product', name: 'Product and delivery' },
  { id: 'customers', name: 'Customers and sales' },
  { id: 'marketing', name: 'Marketing' },
  { id: 'building', name: 'Building software' },
  { id: 'ai', name: 'Data and AI' },
  { id: 'banking', name: 'Banking and operations' },
  { id: 'people', name: 'Teaching, writing, design' },
] as const;

export type Job = { id: string; name: string; group: (typeof groups)[number]['id']; needs: Habit[]; from: string[]; sum: string; see?: { href: string; text: string } };
/** `needs` are the three habits that make the job. `from` are the pieces of work that show them.
 *  A job with its own page in seo.ts links there. Any other job needs `see`, the page that backs it up. */
export const jobs: Job[] = [
  { id: 'project-manager', name: 'Project manager', group: 'product', needs: ['plan', 'failure', 'clear'], from: ['banks', 'migration', 'shopify', 'internship'],
    sum: 'I put 16 banks on one backlog, moved 100,000+ records without a rollback, and trained the next PMs.' },
  { id: 'product-manager', name: 'Product manager', group: 'product', needs: ['listen', 'plan', 'prove'], from: ['support', 'banks', 'accounts', 'nabil', 'hivelaya'],
    sum: 'Support taught me what hurts. Sixteen banks taught me to choose what comes first. The numbers tell me if I chose well.' },
  { id: 'product-owner', name: 'Product owner', group: 'product', needs: ['listen', 'plan', 'check'], from: ['banks', 'website'],
    sum: 'Sixteen banks shared one backlog, and someone had to say what goes first. On this site that someone is me. Nothing goes live until I say so.',
    see: { href: '/product-manager/', text: 'See the Product manager page' } },
  { id: 'business-analyst', name: 'Business analyst', group: 'product', needs: ['listen', 'clear', 'steps'], from: ['support', 'accounts', 'access', 'cancook'],
    sum: 'I found where people got stuck, mapped the steps, and wrote it down so a developer could build it. My title said project manager. The work was this.' },
  { id: 'ai-product-manager', name: 'AI product manager', group: 'product', needs: ['check', 'machine', 'prove'], from: ['accounts', 'payroll', 'fittracker', 'football'],
    sum: 'Banks taught me that someone checks before money moves. FitTracker taught me not to let a model make up a number. An AI product needs both lessons.' },
  { id: 'scrum-master', name: 'Scrum Master', group: 'product', needs: ['plan', 'listen', 'failure'], from: ['shopify', 'banks'],
    sum: 'This was my title for 20 months. Planning, standups, reviews, retros. Then at F1Soft I ran the same idea across whole departments.' },
  { id: 'program-manager', name: 'Program manager', group: 'product', needs: ['plan', 'check', 'failure'], from: ['banks', 'payroll', 'access', 'migration'],
    sum: "Five banking products at AMNIL. Sixteen banks at F1Soft. I'm used to many projects that can trip each other up.",
    see: { href: '/project-manager/', text: 'See the Project manager page' } },
  { id: 'delivery-manager', name: 'Delivery manager', group: 'product', needs: ['plan', 'steps', 'failure'], from: ['banks', 'migration'],
    sum: 'Three small projects and two large ones shipped in two quarters at AMNIL. Before that, a data move for banks with a way back ready at every step.',
    see: { href: '/project-manager/', text: 'See the Project manager page' } },
  { id: 'customer-success-manager', name: 'Customer success manager', group: 'customers', needs: ['listen', 'trust', 'prove'], from: ['support', 'banks', 'dining'],
    sum: 'Satisfaction went from 75% to 90% with online sellers, and up 60% with banks. Both times it started with asking what was wrong.' },
  { id: 'sales', name: 'Sales', group: 'customers', needs: ['listen', 'trust', 'clear'], from: ['support', 'banks', 'talk', 'dining'],
    sum: "I learned sales in customer service. Hear the problem, show the fix, and never promise what the product can't do. My title was never sales, but that's the job.",
    see: { href: '/solutions-engineer/', text: 'See the Solutions and sales engineer page' } },
  { id: 'business-development', name: 'Business development', group: 'customers', needs: ['listen', 'trust', 'found'], from: ['banks', 'shopify'],
    sum: 'We asked the banks how things were going every quarter. New features at F1Soft brought in $11,000. Growing a client you already have starts with asking.',
    see: { href: '/solutions-engineer/', text: 'See the Solutions and sales engineer page' } },
  { id: 'solutions-engineer', name: 'Solutions / sales engineer', group: 'customers', needs: ['listen', 'code', 'clear'], from: ['support', 'shopify', 'accounts'],
    sum: "Customers tell you what hurts. Code tells you what's possible. I can read both, and write down what we agreed." },
  { id: 'account-manager', name: 'Account manager', group: 'customers', needs: ['trust', 'plan', 'prove'], from: ['banks', 'support'],
    sum: 'Sixteen banks at once, each with its own rules. We asked them how we were doing every quarter, and the answer got better.',
    see: { href: '/customer-success-manager/', text: 'See the Customer success page' } },
  { id: 'implementation-manager', name: 'Implementation manager', group: 'customers', needs: ['steps', 'failure', 'trust'], from: ['migration', 'accounts', 'banks'],
    sum: "New software only counts once it works with the client's own data. I've done that with banks, and nothing got lost on the way." },
  { id: 'technical-support-engineer', name: 'Technical support engineer', group: 'customers', needs: ['trust', 'code', 'failure'], from: ['support', 'shopify'],
    sum: 'This was my first title. I answered the ticket, then opened the code that caused it.' },
  { id: 'support-team-lead', name: 'Support team lead', group: 'customers', needs: ['listen', 'trust', 'plan'], from: ['support', 'shopify'],
    sum: 'Promoted to team lead after a year. I trained a team of 6, and replies went from 12 hours to 45 minutes.',
    see: { href: '/technical-support-engineer/', text: 'See the Technical support page' } },
  { id: 'customer-service', name: 'Customer service', group: 'customers', needs: ['listen', 'trust', 'split'], from: ['support', 'dining'],
    sum: "I've helped online sellers by chat, phone and email, and customers face to face in a busy dining hall. Staying calm works in both places.",
    see: { href: '/customer-success-manager/', text: 'See the Customer success page' } },
  { id: 'it-support', name: 'IT support', group: 'customers', needs: ['listen', 'trust', 'steps'], from: ['support', 'access'],
    sum: 'Two and a half years of answering people whose software had just let them down. Then I managed the system that gives bank staff their access.',
    see: { href: '/technical-support-engineer/', text: 'See the Technical support page' } },
  { id: 'digital-marketer', name: 'Digital marketer', group: 'marketing', needs: ['found', 'prove', 'clear'], from: ['nabil', 'social', 'talk', 'website'],
    sum: 'A bank website that got 70% faster and kept people 2.3x longer. A social media job on the side. I like marketing you can measure.' },
  { id: 'product-marketer', name: 'Product marketer', group: 'marketing', needs: ['listen', 'found', 'clear'], from: ['support', 'nabil', 'talk'],
    sum: 'Support taught me the words customers use for their own problems. Those words belong on the page.',
    see: { href: '/digital-marketer/', text: 'See the Digital marketer page' } },
  { id: 'content-marketer', name: 'Content marketer', group: 'marketing', needs: ['clear', 'found', 'plan'], from: ['website', 'nsa', 'social'],
    sum: 'I turned a resume into a storyboard and two games. Your product page should be easier.',
    see: { href: '/journey/', text: 'See the storyboard' } },
  { id: 'seo-specialist', name: 'SEO specialist', group: 'marketing', needs: ['found', 'check', 'prove'], from: ['nabil', 'website'],
    sum: "I managed a bank website that marketing could tune for search, page by page. I set up the search side of this one too. Maybe that's how you got here.",
    see: { href: '/digital-marketer/', text: 'See the Digital marketer page' } },
  { id: 'social-media-manager', name: 'Social media manager', group: 'marketing', needs: ['found', 'trust', 'clear'], from: ['social', 'support', 'nsa'],
    sum: 'This was my title, part-time, in 2024. Half of it is answering people well. I did that for two and a half years in support.',
    see: { href: '/digital-marketer/', text: 'See the Digital marketer page' } },
  { id: 'ecommerce-manager', name: 'E-commerce manager', group: 'marketing', needs: ['found', 'listen', 'prove'], from: ['shopify', 'support'],
    sum: 'I know what goes wrong when a shop sells on Shopify, Etsy and eBay at the same time. I answered the tickets when it did.',
    see: { href: '/shopify-developer/', text: 'See the Shopify page' } },
  { id: 'gtm-engineer', name: 'GTM engineer', group: 'marketing', needs: ['found', 'code', 'prove'], from: ['shopify', 'nabil', 'support'],
    sum: 'This job joins up the tools that sales and marketing run on. I worked on apps that move products and orders between shops, so the plumbing is familiar.',
    see: { href: '/solutions-engineer/', text: 'See the Solutions and sales engineer page' } },
  { id: 'developer-advocate', name: 'Developer advocate', group: 'marketing', needs: ['trust', 'code', 'clear'], from: ['support', 'shopify', 'talk', 'internship'],
    sum: "I've fixed the code, answered the tickets and given the talk.",
    see: { href: 'https://proshore.eu/kss-level-up-website-with-hotjar/', text: 'See the talk' } },
  { id: 'software-engineer', name: 'Software engineer', group: 'building', needs: ['code', 'steps', 'failure'], from: ['shopify', 'himalash', 'fittracker', 'cancook'],
    sum: 'The Shopify apps taught me to write code that survives failure. My game taught me to keep every state clean.' },
  { id: 'backend-developer', name: 'Backend and PHP developer', group: 'building', needs: ['code', 'failure', 'split'], from: ['shopify'],
    sum: 'PHP developer was half of my first job title. Laravel fixes, webhooks, and background jobs that try again when a marketplace times out.',
    see: { href: '/work/e-commerce-marketplace-integration-and-synchronization-platform/', text: 'See the marketplace sync' } },
  { id: 'shopify-developer', name: 'Shopify developer', group: 'building', needs: ['listen', 'code', 'failure'], from: ['support', 'shopify'],
    sum: 'I answered the tickets, and I fixed the code behind them. Few people get to see both sides.' },
  { id: 'forward-deployed-engineer', name: 'Forward deployed engineer', group: 'building', needs: ['trust', 'code', 'steps'], from: ['banks', 'shopify', 'accounts'],
    sum: "Sixteen banks taught me to work inside someone else's rules. Shopify sellers taught me to fix it while they wait." },
  { id: 'full-stack-developer', name: 'Full-stack developer', group: 'building', needs: ['code', 'clear', 'split'], from: ['cancook', 'shopify'],
    sum: 'CanCook runs on NestJS, Next.js and PostgreSQL. I built API features and tables for it, and wrote the requirements.',
    see: { href: '/software-engineer/', text: 'See the Software engineer page' } },
  { id: 'mobile-developer', name: 'Mobile developer', group: 'building', needs: ['code', 'check', 'plan'], from: ['fittracker', 'banks'],
    sum: 'FitTracker is my own Android app. Before that I managed mobile banking for 16 banks, with 100,000+ users.',
    see: { href: '/work/fittracker/', text: 'See FitTracker' } },
  { id: 'integration-engineer', name: 'Integration engineer', group: 'building', needs: ['code', 'split', 'steps'], from: ['shopify', 'access', 'migration'],
    sum: 'Webhooks, queues and retries between Shopify, Etsy, eBay, Amazon and Faire. After that, core banking APIs.',
    see: { href: '/work/e-commerce-marketplace-integration-and-synchronization-platform/', text: 'See the marketplace sync' } },
  { id: 'automation-engineer', name: 'Automation engineer', group: 'building', needs: ['check', 'failure', 'split'], from: ['payroll', 'alerts', 'access'],
    sum: 'I managed payroll, alerts and access requests that run without anyone chasing them. A person still says yes where it matters.',
    see: { href: '/work/multi-channel-banking-notification-system/', text: 'See the alerts system' } },
  { id: 'cloud-engineer', name: 'Cloud engineer', group: 'building', needs: ['split', 'failure', 'prove'], from: ['cluster', 'shopify', 'alerts'],
    sum: 'I ran one search on three sets of machines, and worked on apps and alerts that have to keep going when something drops.' },
  { id: 'game-developer', name: 'Game developer', group: 'building', needs: ['steps', 'code', 'check'], from: ['himalash', 'accounts', 'website'],
    sum: 'A bank account and a game hero have one thing in common. Both move through steps, and neither can skip one.' },
  { id: 'qa-engineer', name: 'QA engineer', group: 'building', needs: ['check', 'steps', 'failure'], from: ['accounts', 'payroll', 'website'],
    sum: 'I like asking what happens when this breaks. Before this site changes, a test plays both games through to the end.',
    see: { href: '/work/automated-banking-payroll-processing-system/', text: 'See the payroll system' } },
  { id: 'ai-developer', name: 'AI developer', group: 'ai', needs: ['machine', 'code', 'check'], from: ['fittracker', 'reps', 'website'],
    sum: 'I give a model one small job, then put a check behind it. In FitTracker, the model gets to read your lunch. It never gets to count the calories.' },
  { id: 'ml-engineer', name: 'ML engineer', group: 'ai', needs: ['machine', 'prove', 'split'], from: ['football', 'flu', 'cluster'],
    sum: 'A model, a fair test, and enough machines to run it.' },
  { id: 'data-scientist', name: 'Data scientist', group: 'ai', needs: ['prove', 'machine', 'listen'], from: ['support', 'flu', 'football'],
    sum: 'Support tickets, flu surveys and football shots are all piles of small events. I look for the few that matter.' },
  { id: 'data-analyst', name: 'Data analyst', group: 'ai', needs: ['listen', 'clear', 'prove'], from: ['support', 'dashboard', 'flu'],
    sum: 'Flu surveys, birth records, support tickets. The chart is the easy part. Asking the right question takes longer.',
    see: { href: '/data-scientist/', text: 'See the Data page' } },
  { id: 'data-engineer', name: 'Data engineer', group: 'ai', needs: ['steps', 'split', 'prove'], from: ['migration', 'cluster', 'shopify'],
    sum: '100,000+ customer records, moved in batches and counted before and after. None went missing.',
    see: { href: '/work/large-scale-banking-data-migration-and-validation/', text: 'See the data migration' } },
  { id: 'ai-consultant', name: 'AI consultant', group: 'ai', needs: ['listen', 'steps', 'machine'], from: ['support', 'accounts', 'fittracker'],
    sum: "First I find the step that wastes people's time. Then I ask if AI belongs there. Sometimes a simple rule does it better.",
    see: { href: '/ai-product-manager/', text: 'See the AI product manager page' } },
  { id: 'ai-enablement-lead', name: 'AI enablement lead', group: 'ai', needs: ['plan', 'clear', 'machine'], from: ['internship', 'football'],
    sum: "I've trained a support team and new project managers. Teaching a team to use AI is the same job. Small steps, on their real work.",
    see: { href: '/ai-product-manager/', text: 'See the AI product manager page' } },
  { id: 'ai-evaluation', name: 'AI evaluation', group: 'ai', needs: ['machine', 'prove', 'steps'], from: ['football', 'flu', 'reps'],
    sum: '82.9% sounds good until the lazy answer gets 79.3%. I always ask what a score is being compared to.',
    see: { href: '/ml-engineer/', text: 'See the ML engineer page' } },
  { id: 'computer-vision-engineer', name: 'Computer vision engineer', group: 'ai', needs: ['machine', 'steps', 'code'], from: ['reps'],
    sum: 'My rep counter watches your joints through a camera. It only counts the curl if you go all the way.',
    see: { href: '/work/real-time-pose-analysis-and-exercise-quality-tracking-system/', text: 'See the rep counter' } },
  { id: 'health-data-analyst', name: 'Health data analyst', group: 'ai', needs: ['prove', 'machine', 'code'], from: ['flu', 'reps'],
    sum: '410 flu surveys and 598 birth records so far. My thesis, planned for 2027, looks at how people talk about the measles vaccine on Reddit.',
    see: { href: '/data-scientist/', text: 'See the Data page' } },
  { id: 'sports-data-analyst', name: 'Sports data analyst', group: 'ai', needs: ['machine', 'prove', 'plan'], from: ['football'],
    sum: '99,746 shots, and a model that says how likely each one was to go in. I led the team of three that built it.',
    see: { href: '/ml-engineer/', text: 'See the ML engineer page' } },
  { id: 'research-assistant', name: 'Research assistant', group: 'ai', needs: ['code', 'prove', 'split'], from: ['cluster', 'football'],
    sum: 'I ran one search on three sets of machines and compared the speed and the cost. I like the part of research where you check it again.',
    see: { href: '/work/high-performance-route-optimization/', text: 'See the route project' } },
  { id: 'compliance-analyst', name: 'KYC and compliance', group: 'banking', needs: ['check', 'steps', 'clear'], from: ['accounts', 'access'],
    sum: 'Customer checks, blacklists, a second person on every approval. I turned those rules into steps a system can follow.',
    see: { href: '/work/digital-account-opening-and-compliance-automation-system/', text: 'See account opening' } },
  { id: 'operations-manager', name: 'Operations manager', group: 'banking', needs: ['steps', 'plan', 'prove'], from: ['accounts', 'banks', 'payroll', 'dining'],
    sum: 'Account opening went from 3 days to under an hour. Payroll took 40% less effort. I look for the step nobody needs.',
    see: { href: '/business-analyst/', text: 'See the Business analyst page' } },
  { id: 'operations-coordinator', name: 'Operations coordinator', group: 'banking', needs: ['trust', 'steps', 'split'], from: ['dining', 'access'],
    sum: "Several jobs at once, and teams that depend on each other. That was the busy hours at Quest. The bank projects weren't so different.",
    see: { href: '/project-manager/', text: 'See the Project manager page' } },
  { id: 'digital-transformation', name: 'Digital transformation', group: 'banking', needs: ['steps', 'clear', 'trust'], from: ['accounts', 'internship'],
    sum: 'Opening an account used to mean 3 days of paper and repeat checks. New software only helps if the steps change with it, and if people know how to use it.',
    see: { href: '/work/digital-account-opening-and-compliance-automation-system/', text: 'See account opening' } },
  { id: 'risk-analyst', name: 'Risk analyst', group: 'banking', needs: ['check', 'failure', 'prove'], from: ['payroll', 'access', 'alerts'],
    sum: 'Money waits for an approval, and half a payroll never goes out. I plan for the bad day first.',
    see: { href: '/work/automated-banking-payroll-processing-system/', text: 'See the payroll system' } },
  { id: 'access-analyst', name: 'Access and security', group: 'banking', needs: ['check', 'steps', 'split'], from: ['access'],
    sum: 'Who can open what, who said yes, and how to take it back. I managed the system that answers that.',
    see: { href: '/work/enterprise-access-control-and-role-management-platform/', text: 'See access control' } },
  { id: 'hr-systems-analyst', name: 'Payroll and HR systems', group: 'banking', needs: ['check', 'failure', 'clear'], from: ['payroll', 'hivelaya', 'accounts'],
    sum: 'Payroll for 10,000+ people a month, and a platform that matches people to jobs. Both fall apart without clean records.',
    see: { href: '/work/automated-banking-payroll-processing-system/', text: 'See the payroll system' } },
  { id: 'incident-manager', name: 'Incident manager', group: 'banking', needs: ['failure', 'trust', 'plan'], from: ['shopify', 'support', 'alerts'],
    sum: 'A company-wide outage, and 14 days in a row until it was fixed. It won me the Key Contributor Award.',
    see: { href: '/journey/#level-2', text: 'See the outage' } },
  { id: 'trainer', name: 'Trainer or mentor', group: 'people', needs: ['clear', 'trust', 'plan'], from: ['support', 'internship'],
    sum: 'I trained a support team of 6. Then I designed the PM internship at AMNIL and mentored the interns.',
    see: { href: '/journey/#level-4', text: 'See the AMNIL chapter' } },
  { id: 'instructional-designer', name: 'Learning designer', group: 'people', needs: ['clear', 'steps', 'prove'], from: ['hivelaya', 'internship'],
    sum: "Hivelaya takes a learner from course to quiz to certificate to job. I managed the build, and I've designed a real training program too.",
    see: { href: '/work/learning-management-and-job-matching-platform/', text: 'See Hivelaya' } },
  { id: 'technical-writer', name: 'Technical writer', group: 'people', needs: ['clear', 'steps', 'code'], from: ['accounts', 'cancook'],
    sum: 'Requirements for banks at work, and a full spec for CanCook. I write it so nobody has to ask twice.',
    see: { href: '/business-analyst/', text: 'See the Business analyst page' } },
  { id: 'ux-designer', name: 'UX designer', group: 'people', needs: ['listen', 'steps', 'prove'], from: ['support', 'accounts', 'talk'],
    sum: 'Wireframes for banking products in Figma and Balsamiq, and a talk on fixing a website by watching how people use it.',
    see: { href: '/how-i-build/', text: 'See how I build' } },
  { id: 'community-manager', name: 'Community and events', group: 'people', needs: ['plan', 'found', 'trust'], from: ['nsa', 'internship', 'dining'],
    sum: 'Vice secretary and community service chair of the Nepal Student Association at Wright State in 2026. Events, volunteers and outreach.',
    see: { href: '/work/', text: 'See my resume' } },
];

/** Pairs that look unrelated until you see what they share. */
export const surprises: { name: string; mix: string[]; habit: Habit; why: string }[] = [
  { name: 'Bank account + bicep curl + game hero', mix: ['accounts', 'reps', 'himalash'], habit: 'steps',
    why: "All three run on steps you can't skip. A customer can't jump past a check, half a curl doesn't count, and a game hero can only be in one state at a time." },
  { name: 'Kitchen rush + supercomputer', mix: ['dining', 'cluster'], habit: 'split',
    why: 'A dining hall at its busiest and a huge route search are both too much for one worker. Share the work out and everyone gets served sooner.' },
  { name: 'Payroll + calories', mix: ['payroll', 'fittracker'], habit: 'check',
    why: "Money doesn't move until someone approves it. Calories don't show until they come from a checked database. Same rule, very different stakes." },
  { name: 'Text messages + online shops', mix: ['alerts', 'shopify'], habit: 'failure',
    why: 'Phone providers drop. Marketplaces time out. Both systems expect it and carry on.' },
  { name: 'Hotel posts + bank loans', mix: ['social', 'nabil'], habit: 'found',
    why: 'One was a hotel school, the other a bank. Neither page helps anyone if nobody finds it.' },
  { name: 'Support tickets + football shots', mix: ['support', 'football'], habit: 'prove',
    why: 'Both pile up fast. Neither tells you much until you have something fair to compare it to.' },
];

// ---- no link without proof ----
const all = places.flatMap((p) => p.did), byId = new Map(all.map((s) => [s.id, s]));
const bad: string[] = [];
const seen = new Map<string, string>();
for (const j of jobs) {
  const mix = [...j.needs].sort().join('+');
  if (seen.has(mix)) bad.push(`${j.id} is the same mix as ${seen.get(mix)}`);
  seen.set(mix, j.id);
  for (const n of j.needs) if (!j.from.some((f) => byId.get(f)?.links[n])) bad.push(`${j.id} needs "${n}" but none of its work shows it`);
  for (const f of j.from) if (!j.needs.some((n) => byId.get(f)?.links[n])) bad.push(`${j.id} lists "${f}" but it proves nothing there`);
}
for (const s of surprises) for (const m of s.mix) if (!byId.get(m)?.links[s.habit]) bad.push(`"${s.name}": ${m} has no "${s.habit}"`);
for (const s of all) if (!jobs.some((j) => j.from.includes(s.id))) bad.push(`"${s.id}" leads to no job`);
if (bad.length) throw new Error(`Broken links in src/data/web.ts:\n${bad.join('\n')}`);
