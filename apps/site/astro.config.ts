import vue from '@astrojs/vue';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import lotus from '@prosefly/astro-theme-lotus';
import markdownDocs from './integrations/markdown-docs.mjs';

export default defineConfig({
  // markdownDocs converts ../../docs/*.md into src/content/docs/ before Lotus reads it.
  integrations: [markdownDocs(), lotus(), vue()],
  vite: {
    resolve: {
      // `@/…` → `src/…`, as used by the docs pages and the live examples. Mirrors `paths` in
      // tsconfig.json (which only editors and type-checking read).
      alias: { '@/': fileURLToPath(new URL('./src/', import.meta.url)) },
    },
  },
});
