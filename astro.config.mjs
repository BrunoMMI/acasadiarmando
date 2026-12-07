// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// URL definitivo del sito: impostare SITE_URL (es. su Vercel) oppure modificare il valore qui sotto
// quando il dominio sarà disponibile. Serve per canonical, Open Graph e sitemap.
const SITE_URL = process.env.SITE_URL || 'https://acasadiarmando.vercel.app';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
  image: { layout: 'constrained' },
  vite: { plugins: [tailwindcss()] },
});
