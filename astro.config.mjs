import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://bastian-bichler.dev',
  integrations: [tailwind()],
  output: 'static',
});
