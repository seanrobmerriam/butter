---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Tabs review: the Astro Tabs now works in the browser (click and keyboard switching, `defaultValue`, `syncKey`, linked ids, and a `valuechange` event). Arrow keys now follow the orientation (Left and Right when horizontal, Up and Down when vertical) and right-to-left text. Vertical tabs sit beside their panels instead of in a two-column grid. TabsList gets a `line` variant that underlines the selected tab. Inactive panels hide through data-state, triggers and panels use the shared focus ring, InjectionKeys are renamed from "astroaccess.*" to "butterui.*", and data-* hooks are now data-slot attributes. Astro scripts now bundle their imports.
