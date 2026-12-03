import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://francescodm6.github.io',
  base: '/',
  output: 'static',
  integrations: [sitemap(), mdx()],
  // Keep old URLs working after content moves between collections.
  redirects: {
    '/work/bi-dashboard': '/projects/bi-dashboard',
  },
  build: {
    assets: '_astro'
  }
});