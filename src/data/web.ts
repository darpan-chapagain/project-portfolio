// The network on /jack-of-all-trades/: things he did -> habits he keeps using -> jobs they add up to.
// Every line needs a true sentence behind it. The checks at the bottom stop the build if a link has no proof.

export type Habit = 'listen' | 'plan' | 'clear' | 'steps' | 'check' | 'failure' | 'code' | 'split' | 'prove' | 'machine';

export const habits: { id: Habit; name: string; means: string }[] = [
  { id: 'listen', name: 'Listen first', means: 'The complaint that keeps coming back is the real to-do list.' },
  { id: 'plan', name: 'One shared plan', means: 'Many teams, one list, and everyone knows what comes next.' },
  { id: 'clear', name: 'Make it clear', means: "If two people read it two ways, it isn't finished." },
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
      } },
      { id: 'shopify', name: 'Shopify apps', links: {
        plan: 'Ran the planning and reviews as Scrum Master.',
        failure: 'Failed syncs were retried safely. When everything went down, I worked 14 days in a row to bring it back.',
        code: 'Fixed bugs and shipped updates in PHP and Laravel.',
        split: "Updates ran as background jobs, so a slow marketplace didn't hold up the rest.",
      } },
    ],
  },
  {
    id: 'f1soft', name: 'F1Soft', when: '2023 to 2024', color: '#d9a62e',
    did: [
      { id: 'banks', name: '16 banks at once', links: {
        listen: 'We surveyed the banks after launch and every quarter. Satisfaction rose 60%.',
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
      } },
      { id: 'hivelaya', name: 'Hivelaya', links: {
        clear: 'You describe your skills once. The resume builder and the job matches both use it.',
        prove: 'Engagement numbers showed how people used the courses.',
      } },
      { id: 'internship', name: 'PM internship', links: {
        plan: 'Taught interns how sprints work.',
        clear: 'Taught new PMs to write a user story someone can build from.',
      } },
    ],
  },
  {
    id: 'masters', name: "Master's projects", when: '2025 to now', color: '#5f7fa8',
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
      { id: 'flu', name: 'Flu survey', links: {
        prove: '82.9% sounds great, until you learn that one answer for everyone gets 79.3%.',
        machine: 'Wrote the model by hand, to see how it really works.',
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
        check: 'AI wrote most of the code. Nothing goes live until I say so.',
      } },
    ],
  },
];

/** `needs` are the three habits that make the job. `from` are the pieces of work that show them. */
export const jobs: { id: string; name: string; needs: Habit[]; from: string[]; sum: string }[] = [
  { id: 'project-manager', name: 'Project manager', needs: ['plan', 'failure', 'clear'], from: ['banks', 'migration', 'shopify', 'internship'],
    sum: 'I put 16 banks on one backlog, moved 100,000+ records without a rollback, and trained the next PMs.' },
  { id: 'product-manager', name: 'Product manager', needs: ['listen', 'plan', 'prove'], from: ['support', 'banks', 'accounts', 'nabil', 'hivelaya'],
    sum: 'Support taught me what hurts. Sixteen banks taught me to choose what comes first. The numbers tell me if I chose well.' },
  { id: 'business-analyst', name: 'Business analyst', needs: ['listen', 'clear', 'steps'], from: ['support', 'accounts', 'access', 'cancook'],
    sum: 'I found where people got stuck, mapped the steps, and wrote it down so a developer could build it. My title said project manager. The work was this.' },
  { id: 'ai-product-manager', name: 'AI product manager', needs: ['check', 'machine', 'prove'], from: ['accounts', 'payroll', 'fittracker', 'football'],
    sum: 'Banks taught me that someone checks before money moves. FitTracker taught me not to let a model make up a number. An AI product needs both lessons.' },
  { id: 'software-engineer', name: 'Software engineer', needs: ['code', 'steps', 'failure'], from: ['shopify', 'himalash', 'fittracker', 'cancook'],
    sum: 'The Shopify apps taught me to write code that survives failure. My game taught me to keep every state clean.' },
  { id: 'shopify-developer', name: 'Shopify developer', needs: ['listen', 'code', 'failure'], from: ['support', 'shopify'],
    sum: 'I answered the tickets, and I fixed the code behind them. Few people get to see both sides.' },
  { id: 'cloud-engineer', name: 'Cloud engineer', needs: ['split', 'failure', 'prove'], from: ['cluster', 'shopify', 'alerts'],
    sum: 'I ran one search on three sets of machines, and worked on apps and alerts that have to keep going when something drops.' },
  { id: 'game-developer', name: 'Game developer', needs: ['steps', 'code', 'check'], from: ['himalash', 'accounts', 'website'],
    sum: 'A bank account and a game hero have one thing in common. Both move through steps, and neither can skip one.' },
  { id: 'ai-developer', name: 'AI developer', needs: ['machine', 'code', 'check'], from: ['fittracker', 'reps', 'website'],
    sum: 'I give a model one small job, then put a check behind it. In FitTracker, the model gets to read your lunch. It never gets to count the calories.' },
  { id: 'ml-engineer', name: 'ML engineer', needs: ['machine', 'prove', 'split'], from: ['football', 'flu', 'cluster'],
    sum: 'A model, a fair test, and enough machines to run it.' },
  { id: 'data-scientist', name: 'Data scientist', needs: ['prove', 'machine', 'listen'], from: ['support', 'flu', 'football'],
    sum: 'Support tickets, flu surveys and football shots are all piles of small events. I look for the few that matter.' },
];

/** Pairs that look unrelated until you see what they share. */
export const surprises: { name: string; mix: string[]; habit: Habit; why: string }[] = [
  { name: 'Bank account + bicep curl + game hero', mix: ['accounts', 'reps', 'himalash'], habit: 'steps',
    why: "All three run on steps you can't skip. A customer can't jump past a check, half a curl doesn't count, and a game hero can only be in one state at a time." },
  { name: 'Payroll + calories', mix: ['payroll', 'fittracker'], habit: 'check',
    why: "Money doesn't move until someone approves it. Calories don't show until they come from a checked database. Same rule, very different stakes." },
  { name: 'Text messages + online shops', mix: ['alerts', 'shopify'], habit: 'failure',
    why: 'Phone providers drop. Marketplaces time out. Both systems expect it and carry on.' },
  { name: 'Support tickets + football shots', mix: ['support', 'football'], habit: 'prove',
    why: 'Both pile up fast. Neither tells you much until you have something fair to compare it to.' },
];

// ---- no link without proof ----
const all = places.flatMap((p) => p.did), byId = new Map(all.map((s) => [s.id, s]));
const bad: string[] = [];
for (const j of jobs) {
  for (const n of j.needs) if (!j.from.some((f) => byId.get(f)?.links[n])) bad.push(`${j.id} needs "${n}" but none of its work shows it`);
  for (const f of j.from) if (!j.needs.some((n) => byId.get(f)?.links[n])) bad.push(`${j.id} lists "${f}" but it proves nothing there`);
}
for (const s of surprises) for (const m of s.mix) if (!byId.get(m)?.links[s.habit]) bad.push(`"${s.name}": ${m} has no "${s.habit}"`);
for (const s of all) if (!jobs.some((j) => j.from.includes(s.id))) bad.push(`"${s.id}" leads to no job`);
if (bad.length) throw new Error(`Broken links in src/data/web.ts:\n${bad.join('\n')}`);
