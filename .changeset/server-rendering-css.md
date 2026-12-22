---
"@butterui/vue": patch
"@butterui/react": patch
---

Fix server rendering failing with `Unknown file extension ".css"` in Nuxt and other apps that load the package straight into Node. The React and Vue components' own styles now come with `styles.css` instead of being imported by the JavaScript, so Nuxt apps no longer need `build.transpile`.
