import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { site } from './src/config/site';

const domain = site.domain.trim().replace(/\/+$/, '');

export default defineConfig({
  // O sitemap só é gerado quando `domain` estiver preenchido em src/config/site.ts.
  site: domain || undefined,
  // Protótipos (/hero-a, /hero-b, /hero-c) ficam fora do sitemap.
  integrations: domain ? [sitemap({ filter: (page) => !/\/hero-[a-z]/.test(page) })] : [],
  output: 'static',
  build: { format: 'file', inlineStylesheets: 'auto' },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Barlow Condensed',
      cssVariable: '--ff-display',
      weights: [700, 800],
      styles: ['italic'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Manrope',
      cssVariable: '--ff-body',
      weights: ['400 800'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['sans-serif'],
    },
  ],
  vite: { plugins: [tailwindcss()] },
});
