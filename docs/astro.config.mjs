// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import { remarkRewriteOkfLinks } from './src/plugins/remark-rewrite-okf-links.js';
import { rehypeTableEnhance } from './src/plugins/rehype-table-enhance.js';

// https://astro.build/config
export default defineConfig({
  site: 'https://ppt.midlifemuso.com',
  integrations: [mdx()],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkRewriteOkfLinks],
      rehypePlugins: [rehypeTableEnhance],
    })
  },
  redirects: {
    // Old URLs found in Google Search Console
    '/harmonic-profiler': '/applications/harmonic-profiler/',
    '/components/designer': '/applications/designer/',
  }
});