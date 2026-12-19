// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The live address, used for the sitemap, RSS feed, canonical links and social previews.
export default defineConfig({
  site: 'https://thesaffronroutes.vercel.app',
  integrations: [sitemap()],
});
