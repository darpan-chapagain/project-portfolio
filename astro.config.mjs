import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { readdirSync, readFileSync } from 'node:fs';
import { mediaPlugin, codeTitle } from './src/lib/post-media.mjs';

// Empty sections stay out of the sitemap until something is published in them.
const dir = process.env.WRITING_DIR ?? './src/content/writing';
const posts = readdirSync(dir, { recursive: true }).map(String).filter((f) => /(^|\/)[^_/][^/]*\.md$/.test(f)).map((f) => readFileSync(`${dir}/${f}`, 'utf8').split(/^---$/m)[1] ?? '').filter((h) => !/^draft:\s*true/m.test(h));
const isEmpty = (page) => (page.endsWith('/writing/') && !posts.some((h) => /^book:/m.test(h))) || (page.endsWith('/build-notes/') && !posts.some((h) => !/^kind:\s*['"]?review/m.test(h)));

export default defineConfig({
  site: 'https://darpan-chapagain.com.np',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !page.includes('/secret-vault-only-i-know') && !isEmpty(page) })],
  markdown: {
    processor: satteri({ mdastPlugins: [mediaPlugin] }),
    // One light palette: code sits on the book page, which stays paper in both themes.
    shikiConfig: { theme: 'vitesse-light', transformers: [codeTitle] },
  },
});
