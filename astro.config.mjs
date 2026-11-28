// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import serviceWorker from './scripts/sw-integration.mjs';
import { shikiThemes, shikiLangs, metaTransformer } from './src/data/shiki.mjs';

// GitHub Pages: https://<gebruiker>.github.io/<repo>/
// SITE en BASE kunnen via de omgeving overschreven worden (zie de workflow).
const site = process.env.SITE_URL || 'https://sanderanck.github.io';
const base = process.env.BASE_PATH || '/BusinessCentral';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [mdx(), serviceWorker()],
  markdown: {
    shikiConfig: {
      themes: shikiThemes,
      defaultColor: false,
      langs: shikiLangs,
      wrap: false,
      transformers: [metaTransformer],
    },
  },
  devToolbar: { enabled: false },
});
