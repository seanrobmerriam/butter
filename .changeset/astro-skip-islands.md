---
"@butterui/react": patch
"@butterui/vue": patch
"@butterui/svelte": patch
"@butterui/solid": patch
"@butterui/angular": patch
"@butterui/qwik": patch
"@butterui/astro": patch
---

Astro components' browser scripts now leave alone any component rendered inside an island (`client:*`) by another framework, which runs it itself. Before, on a page mixing Astro and, say, Vue components, the Astro script also wired the Vue copy, so it could react twice to a click or key.
