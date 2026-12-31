// Pages for the jobs that don't have a full page in seo.ts. The job's short case and its proof come from web.ts.
// `story` is something he really did: resume and project facts only.
// `start` is imagination: what he would do first in that job. The page says it's a plan.

export type Role = {
  title: string;
  art: string;
  story: { title: string; text: string; href: string; link: string };
  start: [string, string][];
  ask: { q: string; a: string };
};

const work = (id: string) => `/work/${id}/`;
const acct = work('digital-account-opening-and-compliance-automation-system'), pay = work('automated-banking-payroll-processing-system'), access = work('enterprise-access-control-and-role-management-platform');
const migration = work('large-scale-banking-data-migration-and-validation'), shop = work('e-commerce-marketplace-integration-and-synchronization-platform');

export const roles: Record<string, Role> = {
  // ---- product and delivery ----
  'product-owner': {
    title: 'Product Owner', art: 'kanban',
    story: { title: 'Sixteen clients, one list', text: 'At F1Soft every bank wanted its own request done first. With Large Scale Scrum, all the teams pulled from the same backlog, and delivery got 20% faster. Before that, at Digital Product Labs, I fed customer complaints into the backlog. The app rating went from 4.5 to 4.8.', href: '/journey/#level-3', link: 'See the F1Soft chapter' },
    start: [['Read the last 50 support tickets', "They show what hurts today, in the customer's own words."], ['Cut the backlog in half', 'Old items nobody asks about go first. A shorter list is easier to argue about.'], ['Agree on one number', 'The team should be able to say whether the last release helped.']],
    ask: { q: "What's the difference between a product owner and a product manager?", a: "In many teams it's one person. When it's two, the manager decides where the product goes and the owner decides what the team builds next." },
  },
  'program-manager': {
    title: 'Program Manager', art: 'route',
    story: { title: 'Five products at the same time', text: 'At AMNIL I led five banking products, two of them large, and shipped them within two quarters. Backend, frontend, QA, design and DevOps people worked across them. I looked after the timelines, the budgets and who was needed where.', href: '/work/#amnil-technologies', link: 'See the AMNIL work' },
    start: [['Draw what depends on what', 'One page. Most surprises hide in the space between two projects.'], ["Find the date that can't move", 'Everything else gets planned around it.'], ['Send one short note a week', "What changed, what's at risk and who decides. If it takes more than a minute to read, nobody will."]],
    ask: { q: 'How is a program manager different from a project manager?', a: "A project manager gets one thing finished. A program manager stops several projects from getting in each other's way." },
  },
  'delivery-manager': {
    title: 'Delivery Manager', art: 'biplane',
    story: { title: 'A move with a way back', text: 'At F1Soft we moved 100,000+ customer records to a new system. The switch had set steps, a check after each one, and a rollback ready the whole time. No record was lost, and the rollback was never used.', href: migration, link: 'Read about the data migration' },
    start: [['Follow one release from start to finish', 'I want to see where it waits.'], ['Fix the longest wait', "It's often a review or an approval. The coding is usually the quick part."], ['Practise going back', 'A rollback nobody has tried is only a hope.']],
    ask: { q: "What do you do when a release isn't ready?", a: "Ship the part that is, and say plainly what's missing. Moving a date is better than breaking someone's payroll." },
  },
  // ---- customers and sales ----
  sales: {
    title: 'Sales, Learned in Customer Service', art: 'coins',
    story: { title: 'Two and a half years of "why doesn\'t this work?"', text: 'I helped online sellers by chat, phone and email. Good support and good sales start the same way: find out what the person is trying to do. Satisfaction went from 75% to 90% in a year. Later, at F1Soft, the features we launched for banks brought in $11,000 of new revenue.', href: '/solutions-engineer/', link: 'See the Solutions and sales engineer page' },
    start: [['Use the product like a customer', "I can't sell something I haven't been annoyed by."], ['Listen to ten calls', 'Five we won and five we lost. The real reasons are rarely in the notes.'], ['Call people who left', 'They have nothing to lose by being honest.']],
    ask: { q: 'Have you worked with a sales target?', a: "As a project manager, yes. At F1Soft we had a revenue target, and new features helped the team hit it. I haven't had a sales title." },
  },
  'business-development': {
    title: 'Business Development', art: 'arrow',
    story: { title: 'Growing the clients you already have', text: 'At F1Soft we surveyed 16 banks after launch and again every quarter. Satisfaction rose 60%. In the same months we launched features that brought in $11,000 of new revenue.', href: '/journey/#level-3', link: 'See the F1Soft chapter' },
    start: [['List who already trusts us', 'The next deal is often one introduction away.'], ['Ask what they still do by hand', "That's usually where the next contract is hiding."], ['Write a one-page offer', "If it needs ten pages, it isn't clear yet."]],
    ask: { q: 'Do you know how software partnerships work?', a: 'From the technical side. The Shopify apps I worked on connect sellers to Etsy, eBay, Faire and affiliate networks. So I know what an integration takes to build, and to look after.' },
  },
  'account-manager': {
    title: 'Account Manager, SaaS and Banking', art: 'tea',
    story: { title: 'Sixteen accounts, sixteen sets of rules', text: 'NIMB, Nepal Bank, ADBL and Everest Bank were among my 16 clients at F1Soft. Each had its own compliance rules, branding and core banking system. Satisfaction went up 60% in our own surveys.', href: '/journey/#level-3', link: 'See the F1Soft chapter' },
    start: [['Read every open promise', 'What did we tell this client, and did it happen?'], ['Meet the person who uses it', 'The one who signs and the one who clicks often want different things.'], ['Put bad news first', 'Clients forgive a delay sooner than a surprise.']],
    ask: { q: 'How do you handle a client who wants everything now?', a: 'Show them the list and ask what should move down. Most people choose well once they can see the trade.' },
  },
  'customer-service': {
    title: 'Customer Service', art: 'envelope',
    story: { title: 'Online and face to face', text: 'For two and a half years I helped sellers by chat, phone and email, with ticket satisfaction of 95%+. At Quest, on campus, I served people in person in the busy hours, alongside the kitchen and service staff.', href: '/journey/#level-2', link: 'See the Proshore chapter' },
    start: [['Learn the ten questions everyone asks', 'Good answers to those free up time for the strange ones.'], ['Say when, every time', "Waiting is easier when you know how long it'll be."], ['Write down what keeps breaking', 'Then take the list to whoever can fix it.']],
    ask: { q: 'What do you do when someone is angry?', a: "Let them finish. Then fix the first thing that can be fixed, even if it's small." },
  },
  'support-team-lead': {
    title: 'Support Team Lead', art: 'alerts',
    story: { title: 'From the queue to running it', text: 'I joined Digital Product Labs in January 2021 to answer tickets and fix PHP bugs. A year later I was leading the team of 6. I trained them, set up automatic tags in HelpScout and cleaned up the FAQs. Replies went from 12 hours to 45 minutes.', href: '/technical-support-engineer/', link: 'See the Technical support page' },
    start: [['Take tickets for a week', 'I need to feel the queue before I change it.'], ['Tag everything', 'Once tickets are sorted, the three biggest causes show themselves.'], ['Give each person one thing to own', "People get good at what's theirs."]],
    ask: { q: 'How do you train someone new to support?', a: 'First they watch. Then they answer with someone checking. Then they answer alone, and the checks fade out.' },
  },
  'it-support': {
    title: 'IT Support Specialist', art: 'key',
    story: { title: 'Support first, then access', text: 'After my years in technical support, I managed a system at AMNIL that handles who can open what across banking tools. A request goes into a queue, someone approves it, and every change is logged.', href: access, link: 'Read about access control' },
    start: [['Walk around and ask', 'What do people work around every day and never report?'], ['Let people fix the common things themselves', "A password reset shouldn't need a person."], ['Check who still has access', "People leave. Their accounts often don't."]],
    ask: { q: "Can you explain a technical problem to someone who isn't technical?", a: "That was most of my support job. I say what broke, what it means for them, and when it'll work again." },
  },
  // ---- marketing ----
  'product-marketer': {
    title: 'Product Marketer', art: 'browser',
    story: { title: "The customer's own words", text: 'Support tickets are free research. At Digital Product Labs we spotted the complaints that kept coming back and sent them to the backlog. The same words tell you how to describe a product, because people search the way they complain.', href: '/digital-marketer/', link: 'See the Digital marketer page' },
    start: [['Collect real sentences', 'From tickets, reviews and calls. No slogans yet.'], ['Say what it replaces', 'People compare a product with what they do today, and often that is a spreadsheet.'], ['Test two headlines', 'Keep the one that gets people to the next step.']],
    ask: { q: 'Which tools would you use?', a: 'Hotjar to see where visitors stop, Mixpanel for the numbers, and Figma or Canva for the drafts.' },
  },
  'content-marketer': {
    title: 'Content Marketer', art: 'book',
    story: { title: 'A resume you can play', text: 'I turned my resume into a storyboard with six paper scenes, and then into two games. The facts are the same each time. The formats are for people with different amounts of patience.', href: '/play/', link: 'Play the games' },
    start: [['Answer the questions people already ask', 'Support and sales hear them every day.'], ['Make one thing worth sharing', 'One good guide beats ten thin posts.'], ['Use it again', 'A guide can become a talk, a short video and a few posts.']],
    ask: { q: 'Which languages do you work in?', a: 'English at work. Nepali is my first language, and I can hold a conversation in Hindi.' },
  },
  'seo-specialist': {
    title: 'SEO Specialist', art: 'compass',
    story: { title: 'A bank website built to be found', text: "I managed Nabil Bank's microsite at AMNIL. The marketing team can set the search text on every page themselves, and the loan calculator gives visitors a reason to stay. The site got 70% faster, and page retention rose 2.3x.", href: work('banking-microsite-and-content-management-platform'), link: 'Read about the microsite' },
    start: [['See what already gets visits', "Moving a page from tenth to third is cheaper than starting a new one."], ['Fix speed and titles', 'Boring, quick, and it works.'], ['Give each page one real question', 'If two pages answer the same one, they compete with each other.']],
    ask: { q: 'How long does SEO take?', a: 'Small fixes can show in weeks. New pages usually need months. Anyone who promises a date is guessing.' },
  },
  'social-media-manager': {
    title: 'Social Media Manager', art: 'kite',
    story: { title: 'Three channels for a hotel school', text: 'In early 2024 I ran Instagram, Facebook and LinkedIn for Shangrila Hotel Training Center, and designed the campaign posts in Canva. It was a short, part-time job. Most of my practice at answering strangers kindly comes from two and a half years of support.', href: '/digital-marketer/', link: 'See the Digital marketer page' },
    start: [['Reply to everything first', 'The comments under old posts show what people care about.'], ['Post less, plan more', 'A few posts a week that someone thought about.'], ['Look at what got saved', 'A like is quick. A save means it was useful.']],
    ask: { q: 'What do you design with?', a: 'Canva for posts, and Figma for anything bigger.' },
  },
  'ecommerce-manager': {
    title: 'E-commerce Manager', art: 'coins',
    story: { title: 'One shop, many marketplaces', text: "I worked on apps that keep a Shopify store in step with Etsy, eBay, Amazon and Faire. Miss one update and you sell something that's already gone. Sellers on the Etsy sync did about 25% less manual work.", href: shop, link: 'Read about the marketplace sync' },
    start: [['Check the stock numbers', "If they're wrong, nothing else matters yet."], ['Find what sells everywhere except one place', 'The listing there is probably the problem.'], ['Fix the photos and the first line', "That's most of what a shopper sees."]],
    ask: { q: 'Which platforms do you know?', a: 'Shopify best. Then WooCommerce, Etsy, eBay, Amazon and Faire. I know them from the support side and from the code.' },
  },
  'gtm-engineer': {
    title: 'GTM Engineer', art: 'sync',
    story: { title: "Getting tools to talk to each other", text: 'The Shopify apps I worked on listen for a sale or a stock change in one place, then update the others. When a marketplace says slow down, the job waits and tries again. Joining a CRM, a form and an email tool is the same kind of work.', href: shop, link: 'Read about the marketplace sync' },
    start: [['Follow one lead by hand', 'From the form to the sale. Every copy and paste is a job for a script.'], ['Clean the data before automating it', 'A fast process with bad data just makes the mess faster.'], ['Automate one step and measure it', 'Then pick the next one.']],
    ask: { q: 'What does a GTM engineer do?', a: 'GTM is short for go-to-market. The job is building the automations that sales and marketing run on, like sorting leads and sending follow-ups.' },
  },
  'developer-advocate': {
    title: 'Developer Advocate', art: 'lamp',
    story: { title: 'Fix it, then explain it', text: 'I started in a job that was half support and half PHP. I found the bug, then told the seller what had happened in words that made sense. In 2023 I gave a talk at Proshore on improving a website with Hotjar, for an international audience.', href: 'https://proshore.eu/kss-level-up-website-with-hotjar/', link: 'See the talk' },
    start: [['Build something using only the docs', 'Every place I get stuck is a page to fix.'], ['Answer old questions', 'Forums are full of people who gave up quietly.'], ['Make a five-minute example', 'If the first result takes an hour, most people leave.']],
    ask: { q: 'Do you code or do you talk?', a: "Both. I've fixed PHP in live Shopify apps and taught new project managers. I like explaining things I've had to debug." },
  },
  // ---- building software ----
  'backend-developer': {
    title: 'Backend Developer, PHP and Laravel', art: 'database',
    story: { title: 'Keeping the stock right', text: 'I fixed bugs and shipped updates in PHP and Laravel on live Shopify apps. A sale in one shop starts a background job that updates the others. If a marketplace fails halfway, the job tries again later. Support tickets on the Etsy sync fell 30% once errors were handled better.', href: shop, link: 'Read about the marketplace sync' },
    start: [['Read the error log', "It's the most honest document in the company."], ['Run it locally and break it', 'Then I know where the safety nets are.'], ['Ship one small fix in week one', 'It proves the whole path, from my laptop to live.']],
    ask: { q: 'Which databases have you used?', a: 'MySQL, PostgreSQL and SQLite in code. Oracle and Redis on the banking projects I managed.' },
  },
  'full-stack-developer': {
    title: 'Full-Stack Developer', art: 'laptop',
    story: { title: 'CanCook, from the spec to the screen', text: 'CanCook is a cooking platform my team built at Wright State with NestJS, Next.js and PostgreSQL. My part was the grocery store side, where a store adds and edits what it sells. I also wrote the first version of the spec and drew the diagrams.', href: work('cancook'), link: 'Read about CanCook' },
    start: [['Get it running on my machine', 'And fix the setup guide while I do it.'], ['Follow one click to the database and back', 'That path teaches most of the codebase.'], ['Take a small bug on each side', 'One in the page, one in the API.']],
    ask: { q: 'Which stack do you like?', a: "TypeScript on both ends, when I can choose. I've also worked with Laravel, Django, React and Vue." },
  },
  'mobile-developer': {
    title: 'Mobile App Developer', art: 'dumbbell',
    story: { title: 'An app I use myself', text: 'FitTracker is my own Android app for food and workouts. It uses TypeScript, React and Capacitor, with some Kotlin, and your data stays on your phone. Logging a meal in plain words is still in development.', href: work('fittracker'), link: 'Read about FitTracker' },
    start: [['Use the app with bad signal', "That's where most apps get embarrassing."], ['Read the one-star reviews', "They're short and very clear."], ['Make the slowest screen fast', 'People feel speed before they notice features.']],
    ask: { q: 'Have you worked on apps with many users?', a: 'I managed mobile banking for 16 institutions, with 100,000+ users. There I was the project manager. FitTracker is the one I build.' },
  },
  'integration-engineer': {
    title: 'Integration Engineer', art: 'sync',
    story: { title: 'Two systems, one truth', text: "At Digital Product Labs I worked on apps that sync orders and stock between shops and marketplaces. At AMNIL I defined the API workflows and data rules that connect new systems to a bank's core. Different industries, same worry: both sides have to agree.", href: shop, link: 'Read about the marketplace sync' },
    start: [['Write down who owns each field', 'If two systems can change a price, one of them has to win.'], ['Plan the failure first', "What happens when the other side is down for an hour?"], ['Log every message', 'When something goes missing, guessing is slow.']],
    ask: { q: 'What breaks integrations most often?', a: "Rate limits, IDs that don't match, and changes nobody announced." },
  },
  'automation-engineer': {
    title: 'Automation Engineer', art: 'alerts',
    story: { title: 'Messages that find another way', text: 'I managed a system that sends bank alerts by SMS and Viber. If one provider drops, the next one takes over, and every attempt is logged. More than 99.5% arrive.', href: work('multi-channel-banking-notification-system'), link: 'Read about the alerts system' },
    start: [['Time the manual version', 'If it takes two minutes a month, leave it alone.'], ['Automate the boring middle', 'Keep a person at the start and at the risky end.'], ['Make it shout when it fails', 'A silent failure is worse than no automation.']],
    ask: { q: 'What should never be automated?', a: 'The final yes on money or access. On the banking systems I managed, one person proposed and another approved.' },
  },
  'qa-engineer': {
    title: 'QA Engineer', art: 'ticket',
    story: { title: 'A test that plays the whole game', text: 'This site has an automatic test. It opens every page in light and dark, on desktop and phone, then plays both games through to the end. If something breaks, it gets fixed before anything else. The payroll system I managed took the same view: check the full batch first, then pay.', href: '/play/', link: 'Play the games yourself' },
    start: [['Ask what would hurt most', 'Test money and data first. Colours can wait.'], ['Turn old bugs into tests', 'A bug that came back once will come back again.'], ['Test like a tired person', 'Wrong button, twice, on a slow phone.']],
    ask: { q: 'Have you worked as a tester?', a: 'Not as a title. I led banking teams that had QA people in them, on products where a missed case could mean a wrong salary.' },
  },
  // ---- data and AI ----
  'data-analyst': {
    title: 'Data Analyst', art: 'card',
    story: { title: "When 82.9% isn't much", text: "I modelled a flu survey of 410 students and got 82.9% accuracy. It sounds good. Then you learn that giving everyone the same answer gets 79.3%. The real gain was small, and I said so. That's the part of the job I take most seriously.", href: work('flu-survey-model'), link: 'Read about the flu survey' },
    start: [["Ask which decision it's for", 'If nothing changes either way, skip the chart.'], ['Check one total by hand', "It catches more than you'd think."], ['Put the answer in the title', 'People read the headline, and maybe the chart.']],
    ask: { q: 'Excel, SQL or Python?', a: 'SQL to get the data, then Python or Power BI to look at it. A spreadsheet is fine when the question is small.' },
  },
  'data-engineer': {
    title: 'Data Engineer', art: 'database',
    story: { title: 'Count it before, count it after', text: 'At F1Soft we validated 100,000+ customer records, moved them in batches, and compared the counts each time. Nothing went missing. At Wright State I split one route search across a cluster and AWS, and compared the speed and the cost.', href: migration, link: 'Read about the data migration' },
    start: [['Find the table everyone copies', "That's the one that has to be right."], ['Add a check at every door', 'Bad rows should stop at the entrance.'], ['Make it safe to run twice', 'Because one night it will.']],
    ask: { q: 'Which tools have you worked with?', a: 'Python with pandas, SQL, MySQL, PostgreSQL and SLURM. On the banking side, Oracle and RabbitMQ.' },
  },
  'ai-consultant': {
    title: 'AI Consultant', art: 'lamp',
    story: { title: "Where AI belongs, and where it doesn't", text: "In FitTracker, a small model will read what you typed, and a food database supplies every number. Models are good with messy words and bad with facts, so I split the job. Account opening at AMNIL went from 3 days to under an hour with clear steps and automatic checks.", href: work('fittracker'), link: 'Read about FitTracker' },
    start: [['Watch people work for a day', 'The slow part is rarely the part they complain about.'], ['Pick one task with a clear right answer', 'So we can tell if the AI is any good.'], ['Compare it with the simple way', 'If a rule does the job, use the rule.']],
    ask: { q: 'How do you know if an AI project worked?', a: 'Write down the number before you start. It could be hours, errors or replies. Then check it again a month later.' },
  },
  'ai-enablement-lead': {
    title: 'AI Enablement Lead', art: 'cap',
    story: { title: 'Teaching people a new way to work', text: 'At AMNIL I designed the PM internship and mentored the interns in Agile, user stories, sprints and Jira. At Digital Product Labs I trained a support team of 6. A new way of working sticks when people practise it on their own work.', href: '/journey/#level-4', link: 'See the AMNIL chapter' },
    start: [['Ask who already uses AI quietly', 'Every team has someone. They know what works.'], ['Run one small class on real tasks', 'Their emails, their reports, their mess.'], ['Write down what stays out', 'Customer data and passwords, for a start.']],
    ask: { q: 'What have you studied yourself?', a: "Google AI Essentials, the IBM Product Manager certificate, and machine learning as part of my master's in Computer Science." },
  },
  'ai-evaluation': {
    title: 'AI Evaluation Specialist', art: 'dial',
    story: { title: 'Better than what?', text: 'Our football models scored 0.80 for goals and 0.89 for passes, where 0.5 is a coin flip. A score like that only counts if the test was fair. So we kept every match on one side of the split, and the models never saw a game they were tested on.', href: work('football-goal-and-pass-prediction'), link: 'Read about the football models' },
    start: [['Collect real failures', 'Fifty of them teach more than a thousand easy wins.'], ['Write down what good looks like', 'Two people should give the same answer the same score.'], ['Score the lazy answer too', "It's the bar everything else has to beat."]],
    ask: { q: 'What is AI evaluation?', a: 'Finding out what a model gets wrong before customers do. You design the test, score the answers and watch how it changes over time.' },
  },
  'computer-vision-engineer': {
    title: 'Computer Vision Engineer', art: 'pose',
    story: { title: 'Only full reps count', text: 'The rep counter finds your joints on camera and works out the angle of your arm. A curl counts when you go all the way down and all the way up. It also reads a tag on the dumbbell, to tell 5 lb from 10 lb. Two of us built it.', href: work('real-time-pose-analysis-and-exercise-quality-tracking-system'), link: 'Read about the rep counter' },
    start: [['Look at the worst images', "Dark, blurry, half cut off. That's what users send."], ['Try the small model first', 'It may be good enough, and it runs almost anywhere.'], ["Test on people who don't look like me", "And in rooms that don't look like mine."]],
    ask: { q: 'Which libraries have you used?', a: 'OpenCV and MediaPipe for video, PyTorch for models, and a pretrained VGG-16 to group paintings by how they look.' },
  },
  'health-data-analyst': {
    title: 'Health Data Analyst', art: 'peaks',
    story: { title: 'Births, flu and measles', text: "I've studied 598 birth records in SPSS. Babies of mothers who smoked were about 221 g lighter on average, which is a link and not proof of a cause. I also modelled a flu survey of 410 students. My thesis, planned for 2027, looks at how people talk about the measles vaccine on Reddit.", href: work('newborn-birthweight-analysis'), link: 'Read about the birthweight study' },
    start: [['Learn how the data was collected', "Who's missing matters as much as who's there."], ['Talk to a nurse', 'One conversation can explain odd numbers better than a week of plots.'], ['Report the uncertain parts', 'In health, sounding too sure can hurt someone.']],
    ask: { q: 'Do you have a medical background?', a: "No. I have statistics and machine learning, and I'd want a clinician to check what the numbers mean." },
  },
  'sports-data-analyst': {
    title: 'Sports Data Analyst', art: 'star',
    story: { title: '99,746 shots', text: 'I led a team of three that built models to say how likely a shot is to go in, and a pass to arrive. The data came from StatsBomb. On matches the models had never seen, they scored 0.80 for goals and 0.89 for passes, where 0.5 is a coin flip.', href: work('football-goal-and-pass-prediction'), link: 'Read about the football models' },
    start: [['Sit with the coach', 'What would they do differently if they knew?'], ['Answer one question per match', 'A dashboard with forty charts answers none.'], ['Show it on the pitch', 'A drawing of the field beats a table.']],
    ask: { q: 'Which sport?', a: "Football, the kind you play with your feet. The method works elsewhere, but I'd need to learn what the numbers mean there." },
  },
  'research-assistant': {
    title: 'Research Assistant, Computer Science', art: 'vault',
    story: { title: 'The same search in three places', text: 'I ran one route search on a Wright State cluster, at the Ohio Supercomputer Center and on AWS, then compared the time and the cost. I also built a Django app that controls the supercomputer jobs from a web page.', href: work('high-performance-route-optimization'), link: 'Read about the route search' },
    start: [['Repeat the last result', "If I can't, that's the first thing to talk about."], ['Keep a log from day one', 'Six months later nobody remembers why.'], ['Read five papers closely', 'It beats skimming fifty.']],
    ask: { q: 'What are you researching?', a: 'My thesis is planned for 2027, on how people talk about the measles vaccine on Reddit.' },
  },
  // ---- banking and operations ----
  'compliance-analyst': {
    title: 'KYC and Compliance Analyst', art: 'idcard',
    story: { title: 'Rules a system can follow', text: 'In the account opening system at AMNIL, every customer is checked against blacklists and PEP lists and given a risk level. One person proposes, another approves, and the whole trail is kept. Onboarding went from 3 days to under an hour, with 60% fewer document errors.', href: acct, link: 'Read about account opening' },
    start: [['Follow one customer file', 'From the first form to the final yes.'], ['Find the checks people skip', "There's usually a reason, and it's usually the form."], ['Make the audit easy', 'If the trail is complete, an audit is just reading.']],
    ask: { q: 'What do KYC and CDD mean?', a: 'KYC is know your customer. CDD is customer due diligence, the checks behind it. Riskier customers get a closer look, called enhanced due diligence.' },
  },
  'operations-manager': {
    title: 'Operations Manager', art: 'payslip',
    story: { title: 'Taking the waiting out', text: 'Opening a bank account used to mean paper, waiting and repeat checks. We mapped it, took out the waiting and automated the checks. Three days became under an hour. On payroll for 10,000+ people, HR teams spend 40% less effort.', href: acct, link: 'Read about account opening' },
    start: [['Stand where the work happens', 'A process looks different from the floor.'], ['Measure the wait', "Most of the time, the work is sitting in someone's queue."], ['Fix one handover', 'Things get dropped between people.']],
    ask: { q: 'Have you run day-to-day operations?', a: 'I ran a support team of 6 every day. On the banking side, I managed projects that changed how operations worked.' },
  },
  'operations-coordinator': {
    title: 'Operations Coordinator', art: 'ticket',
    story: { title: 'The busy hours', text: 'At Quest, on campus, I served customers, helped with food prep and kept things stocked and clean, often at the same time. At AMNIL I kept five banking projects moving with people from five different teams. Both come down to knowing what has to happen next.', href: '/work/#other-jobs', link: 'See my other jobs' },
    start: [['Write down who to call', 'Half of coordinating is knowing who can say yes.'], ['Keep one shared calendar', "If it isn't on it, it isn't happening."], ['Close the loop every Friday', 'What got done, what slipped, and who needs to know.']],
    ask: { q: 'Are you organised?', a: "I worked through most of my bachelor's degree and still graduated with First Class Honours. That takes a calendar." },
  },
  'digital-transformation': {
    title: 'Digital Transformation Manager', art: 'browser',
    story: { title: 'From paper to under an hour', text: 'Opening an account used to take 3 days. Now the bank follows one flow with the checks built in, and it takes under an hour. The software was part of it. New steps, and clear roles for who proposes and who approves, were the rest.', href: acct, link: 'Read about account opening' },
    start: [['Keep the old way running for a while', 'People trust a change they can step back from.'], ['Move one team first', 'The friendliest one. Then the hardest.'], ['Count who still uses the old form', 'That number tells the truth about the project.']],
    ask: { q: 'Why do these projects fail?', a: "Often the software works and the habits don't change. So plan the training with the same care as the code." },
  },
  'risk-analyst': {
    title: 'Risk Analyst, Banking Systems', art: 'vault',
    story: { title: 'Half a payroll is worse than none', text: 'The payroll system I managed checks the whole batch first: accounts, balances, duplicates. Then someone approves it. Only then does money move, all of it or none. It pays 10,000+ people a month, and every run leaves a full log.', href: pay, link: 'Read about the payroll system' },
    start: [['List what could stop the company for a day', "It's a short list. Start there."], ['Ask who would notice first', "If the answer is a customer, that's the risk to fix."], ['Practise one bad day', 'A drill finds the gaps a document hides.']],
    ask: { q: 'Have you worked in risk?', a: "Inside banking projects, yes. I defined checks, approvals and rollback plans. I haven't had the title." },
  },
  'access-analyst': {
    title: 'Access and Security Analyst', art: 'key',
    story: { title: 'Taking access away is the hard part', text: "Giving someone access is easy. Taking it back on their last day is where companies slip. In the system I managed at AMNIL, both go through the same steps: a request, an approval, a log entry.", href: access, link: 'Read about access control' },
    start: [['Compare the staff list with the account list', "The difference is the first week's work."], ['Give roles, not favours', 'Access should come with the job, and leave with it.'], ['Review the powerful accounts every month', 'There should be few, and each one needs a name.']],
    ask: { q: 'Are you a security engineer?', a: 'No. I know access, approvals and audit trails from banking. For penetration testing you want a specialist.' },
  },
  'hr-systems-analyst': {
    title: 'Payroll and HR Systems Analyst', art: 'payslip',
    story: { title: 'Pay day has one rule', text: 'It has to be right. The payroll system I managed at AMNIL validates the full batch, waits for approval and posts it in one go. I also managed Hivelaya, a platform that matches people to jobs by their skills.', href: pay, link: 'Read about the payroll system' },
    start: [['Run last month again', 'Same input, same result? If not, start there.'], ['Find the spreadsheet', "There's always one keeping the system alive."], ['Ask staff about their payslip', "If they can't read it, HR answers the same question every month."]],
    ask: { q: 'Which HR systems have you worked on?', a: "A payroll system for banks' corporate customers, and Hivelaya, where a skills profile feeds the resume and the job matches." },
  },
  'incident-manager': {
    title: 'Incident Manager', art: 'alerts',
    story: { title: 'Fourteen days', text: 'Syncing broke for every customer of our apps, and they needed to know what was going on. I worked 14 days in a row with the team to bring it back. In 2022 it earned me the Key Contributor Award.', href: '/journey/#level-2', link: 'See the outage' },
    start: [['Decide who speaks', 'One voice for customers, one for the team.'], ['Write the timeline while it happens', 'Memory is bad at 3 a.m.'], ['Find the cause in daylight', 'First get people working again. Then ask why.']],
    ask: { q: 'What do you tell customers during an outage?', a: "What's broken, what still works, and when I'll write next. Then I write when I said I would, even with no news." },
  },
  // ---- teaching, writing, design ----
  trainer: {
    title: 'Trainer and Mentor', art: 'cap',
    story: { title: 'A class for new project managers', text: 'At AMNIL I designed the PM internship and mentored the interns. They learned Agile, user stories, sprint planning and Jira, then ran projects of their own with my feedback.', href: '/journey/#level-4', link: 'See the AMNIL chapter' },
    start: [["Ask what they'll do on Monday", 'Then teach that.'], ['Talk less', 'Fifteen minutes from me, then they try it.'], ['Check back a month later', 'If nobody uses it, the class was wrong.']],
    ask: { q: 'Have you spoken in public?', a: 'Yes. In 2023 I gave a talk at Proshore on using Hotjar to improve a website, for an international audience.' },
  },
  'instructional-designer': {
    title: 'Learning Designer', art: 'book',
    story: { title: 'A course that leads somewhere', text: 'On Hivelaya, passing a course or quiz gives you a certificate. It goes into your skills profile, and the profile feeds your resume and your job matches. Thousands of learners in Nepal have used it. I was the project manager.', href: work('learning-management-and-job-matching-platform'), link: 'Read about Hivelaya' },
    start: [['Start from the last lesson', 'What should they be able to do? Build backwards from there.'], ['Cut the introduction', 'People came to learn the thing. The history can wait.'], ['Put a small test early', "It shows me what's unclear while I can still fix it."]],
    ask: { q: 'Do you make the content or the platform?', a: 'I have worked on each. I managed the build of a learning platform, and I designed a training program for interns.' },
  },
  'technical-writer': {
    title: 'Technical Writer', art: 'envelope',
    story: { title: 'Documents people build from', text: 'At AMNIL I wrote the requirements, drew the workflows in Lucidchart and sketched the screens in Figma and Balsamiq. For CanCook I wrote the first version of the spec and drew the use case, class and sequence diagrams.', href: '/business-analyst/', link: 'See the Business analyst page' },
    start: [['Do the task using only the docs', "Each time I get stuck, that's a missing sentence."], ['Delete before I add', 'Two pages that disagree are worse than none.'], ['Put the answer first', 'The reasons can go further down.']],
    ask: { q: 'What makes documentation good?', a: "You find the answer in under a minute and don't need to ask anyone." },
  },
  'ux-designer': {
    title: 'UX Designer', art: 'laptop',
    story: { title: 'Watching instead of guessing', text: 'I gave a talk on Hotjar, a tool that shows how visitors really use a page. At AMNIL I drew wireframes in Figma and Balsamiq, so a bank could react to a screen before anyone built it.', href: '/how-i-build/', link: 'See how I build' },
    start: [['Watch five people use it', 'Say nothing. Write down where they stop.'], ['Fix the words first', 'A clearer label is cheaper than a new screen.'], ['Draw it ugly', 'People are more honest about a sketch.']],
    ask: { q: 'Are you a visual designer?', a: "My strength is flow and wording: wireframes, steps, what goes where. For a brand or illustrations I'd work with a designer." },
  },
  'community-manager': {
    title: 'Community and Events Manager', art: 'stupa',
    story: { title: 'Events for people far from home', text: 'In 2026 I was vice secretary and community service chair of the Nepal Student Association at Wright State. I helped plan student events, kept the schedule and handled outreach.', href: '/work/', link: 'See my resume' },
    start: [["Learn people's names", "It sounds small. It's most of the job."], ['Ask three members what they miss', 'Then do the smallest one this month.'], ['Make helping easy', 'A clear one-hour task gets more volunteers than a big vague role.']],
    ask: { q: 'What makes people come back to a community?', a: 'Someone noticed they were there the first time.' },
  },
};
