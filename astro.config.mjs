import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://iris-footwear-store.pages.dev',
  output: 'static',
  integrations: [tailwind()],
  vite: {
    build: {
      assetsInlineLimit: 4096,
    },
  },
});
