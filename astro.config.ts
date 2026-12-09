import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import lotus from '@prosefly/astro-theme-lotus';

export default defineConfig({
  integrations: [lotus()],
  vite: {
    resolve: {
      // `@/…` → `src/…`, as used by the docs pages, the live examples and the import paths the
      // docs show. Mirrors `paths` in tsconfig.json (which only editors and type-checking read).
      alias: { '@/': fileURLToPath(new URL('./src/', import.meta.url)) },
    },
    optimizeDeps: {
      // src/components holds the library's per-framework sources (React, Vue,
      // Svelte, Solid, Qwik, Angular). The docs show them as code only, so keep
      // Vite's dependency scan out of them; otherwise it looks for framework
      // packages this site does not install.
      entries: ['!src/components/**'],
    },
  },
});
