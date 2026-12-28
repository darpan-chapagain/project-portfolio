// The starting points offered when you press New. [[Double brackets]] are prompts:
// the editor won't publish until they're all replaced or deleted.
export type Template = {
  id: string;
  kind: 'review' | 'post';
  name: string;
  blurb: string;
  art: string;
  takeaway?: boolean;
  project?: boolean;
  body: string;
};

export const templates: Template[] = [
  {
    id: 'quick-review', kind: 'review', name: 'Quick take', art: 'tea',
    blurb: 'Three short paragraphs. Good for most books.',
    body: `[[What is the book about? Two sentences.]]

[[What stuck with you, and why?]]

[[Who should read it? Who should skip it?]]
`,
  },
  {
    id: 'full-review', kind: 'review', name: 'Full review', art: 'compass', takeaway: true,
    blurb: 'Headings, a quote and where you disagreed.',
    body: `[[Open with why you picked it up.]]

## What it's about

[[The main idea in your own words.]]

## What stuck with me

[[One or two ideas you still think about.]]

> [[A short line you underlined.]]

## Where I disagreed

[[Something that didn't land, and why.]]

## Who should read it

[[Be specific.]]
`,
  },
  {
    id: 'work-lessons', kind: 'review', name: 'Lessons for work', art: 'kanban', takeaway: true,
    blurb: 'What the book changes about how you build things.',
    body: `[[The problem at work this book speaks to.]]

## The idea

[[Explain it like you would to a teammate.]]

## How I'd use it

- [[Something you'd start doing]]
- [[Something you'd stop doing]]

## What I'd leave out

[[Advice that doesn't fit your work.]]
`,
  },
  {
    id: 'project-story', kind: 'post', name: 'Project story', art: 'laptop', project: true, takeaway: true,
    blurb: 'What you built, how it works and the hard part. Has a demo and links.',
    body: `[[What does it do, and who is it for?]]

## How it works

[[Walk through it in plain words.]]

\`\`\`ts title="example.ts"
// [[Paste the piece of code worth showing]]
\`\`\`

## The hard part

[[What took the longest, and how you got past it.]]

## What's next

[[What you'd build or fix next.]]
`,
  },
  {
    id: 'bug-story', kind: 'post', name: 'Bug story', art: 'route',
    blurb: 'Something broke. How you found it and fixed it.',
    body: `[[What broke, and how did you notice?]]

## What I tried first

[[The wrong turns count.]]

## The fix

[[What was really going on.]]

\`\`\`ts title="fix.ts"
// [[Paste the fix]]
\`\`\`

## What I'd do differently

[[One thing.]]
`,
  },
  {
    id: 'show-and-tell', kind: 'post', name: 'Show and tell', art: 'controller', project: true,
    blurb: 'A clip or GIF up front and a few lines about it.',
    body: `[[What are we looking at?]]

[[One detail people would miss.]]
`,
  },
  {
    id: 'plain-note', kind: 'post', name: 'Plain note', art: 'plane',
    blurb: 'A blank page.',
    body: '',
  },
];
