// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://tenderofthesoul.com',
  redirects: {
    '/blog': '/journal',
    '/blog/[...id]': '/journal/[...id]'
  }
});
