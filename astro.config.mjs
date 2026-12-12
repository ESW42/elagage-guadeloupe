// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// Domaine définitif : remplacer SITE_URL dans Vercel (ou ici) quand le nom de domaine est acheté.
const SITE = process.env.SITE_URL || 'https://elagage-guadeloupe.vercel.app';

export default defineConfig({
  site: SITE,
  output: 'static',
  adapter: vercel(),
  trailingSlash: 'never',
  scopedStyleStrategy: 'class',
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap({ filter: (page) => !page.includes('/merci') })],
  image: { responsiveStyles: false },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
