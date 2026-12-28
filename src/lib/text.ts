// Small helpers shared by the site and the admin preview. No Astro imports here, so they run in the browser.

// Dates in frontmatter are read as UTC midnight, so print them in UTC or they slip back a day.
export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export const readingMinutes = (body: string) => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));

/** Title size on a drawn cover, in cqw. Long words and long titles both need smaller type. */
export const coverSize = (title: string) =>
  Math.max(8, Math.min(26, 190 / Math.max(1, ...title.split(/\s+/).map((w) => w.length)), 88 / Math.sqrt(title.length || 1)));
