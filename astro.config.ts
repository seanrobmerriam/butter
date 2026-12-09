import vue from '@astrojs/vue';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import lotus from '@prosefly/astro-theme-lotus';

export default defineConfig({
  integrations: [lotus(), vue()],
  vite: {
    resolve: {
      // `@/…` → `src/…`, as used by the docs pages, the live examples and the import paths the
      // docs show. Mirrors `paths` in tsconfig.json (which only editors and type-checking read).
      alias: { '@/': fileURLToPath(new URL('./src/', import.meta.url)) },
    },
    optimizeDeps: {
      // Only Vue and Astro are installed. Skip the other framework sources.
      entries: ['!src/components/**'],
    },
  },
});
