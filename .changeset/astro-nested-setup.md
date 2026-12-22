---
"@butterui/react": patch
"@butterui/vue": patch
"@butterui/svelte": patch
"@butterui/solid": patch
"@butterui/angular": patch
"@butterui/qwik": patch
"@butterui/astro": patch
---

Astro components that hold another copy of themselves (a Dialog inside a Dialog, nested Accordions, Tabs, Trees and the like) now set up the outer copy once it is fully parsed, so parts that come after the inner copy, such as a modal's trailing focus guard, are wired too. Dialog, AlertDialog and Sheet that start open now return focus to what had it before when they close, as they do when opened later.
