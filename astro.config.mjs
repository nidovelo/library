// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { fileURLToPath } from 'node:url';
import icon from 'astro-icon';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Figtree',
      cssVariable: '--figtree',
      weights: ['300 900'],
      styles: ['normal'],
      display: 'swap',
    },
  ],
  integrations: [
    icon({
      iconDir: fileURLToPath(new URL('./src/assets/icons/', import.meta.url)),
    }),
  ],
});
