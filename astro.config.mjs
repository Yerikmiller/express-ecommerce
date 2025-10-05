// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import react from '@astrojs/react';
import vue from '@astrojs/vue';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: node({
    mode: 'standalone',
  }),
  integrations: [react(), vue()],
  server: {
    port: 3000
  },
  vite: {
    ssr: {
      noExternal: ['@astrojs/node']
    }
  }
});
