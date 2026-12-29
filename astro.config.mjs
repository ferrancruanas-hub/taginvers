import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// For GitHub Pages project site: https://ferrancruanas-hub.github.io/taginvers
// To migrate to custom domain (https://taginvers.com):
//   1. Change site to 'https://taginvers.com'
//   2. Change base to '/'
//   3. Add public/CNAME containing 'taginvers.com'
export default defineConfig({
  site: 'https://ferrancruanas-hub.github.io',
  base: '/taginvers',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
