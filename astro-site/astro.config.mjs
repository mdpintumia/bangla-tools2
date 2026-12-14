import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://bangla-tools.mdpintumia36.workers.dev',
  integrations: [sitemap()],
});
