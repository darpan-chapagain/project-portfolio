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
    // Both palettes ship as CSS variables; the site's theme toggle picks one (see [slug].astro).
    shikiConfig: { themes: { light: 'vitesse-light', dark: 'vitesse-dark' }, defaultColor: false, transformers: [codeTitle] },
  },
});
