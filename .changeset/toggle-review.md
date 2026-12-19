---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Toggle and ToggleGroup: the Astro versions now work in the browser (inline scripts press items, apply a group's value, and dispatch `pressedchange` and `valuechange`); a ToggleGroup's variant and size reach its items through CSS, so they follow it in Astro too; sizes are now xs, sm, default, lg and xl with Button's heights (replacing sm, default, lg); the `default` variant has no border, so it differs from `outline`; joined corners work in Angular and in right-to-left pages; `data-slot` attributes (`toggle`, `toggle-group`, `toggle-group-item`); leftover "astroaccess" names removed.
