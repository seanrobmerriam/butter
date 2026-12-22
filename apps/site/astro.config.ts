import vue from '@astrojs/vue';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import lotus from '@prosefly/astro-theme-lotus';
import markdownDocs from './integrations/markdown-docs.mjs';
import agentDocs from './integrations/agent-docs.mjs';
import basePath from './integrations/base-path.mjs';

export default defineConfig({
  // GitHub Pages sets these (see .github/workflows/site.yml): a project site is served under
  // /<repo>/ unless the repository has its own custom domain.
  site: process.env.SITE_ORIGIN,
  base: process.env.SITE_BASE || '/',
  // markdownDocs converts ../../docs/*.md into src/content/docs/ before Lotus reads it.
  // agentDocs writes llms.txt and the Markdown pages for coding agents.
  // basePath prefixes the built pages' root links with `base`.
  integrations: [markdownDocs(), lotus(), vue(), agentDocs(), basePath()],
  vite: {
    resolve: {
      // `@/…` → `src/…`, as used by the docs pages and the live examples. Mirrors `paths` in
      // tsconfig.json (which only editors and type-checking read).
      alias: { '@/': fileURLToPath(new URL('./src/', import.meta.url)) },
    },
  },
});
