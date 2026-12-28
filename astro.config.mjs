import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { mediaPlugin, codeTitle } from './src/lib/post-media.mjs';

export default defineConfig({
  site: 'https://darpan-chapagain.com.np',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap()],
  markdown: {
    processor: satteri({ mdastPlugins: [mediaPlugin] }),
    // One light palette: code sits on the book page, which stays paper in both themes.
    shikiConfig: { theme: 'vitesse-light', transformers: [codeTitle] },
  },
});
