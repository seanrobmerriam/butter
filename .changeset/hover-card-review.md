---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

HoverCard: Escape closes it wherever focus is (it used to need focus inside); HoverCardContent takes every `side` (`left` and `right` too) with `sideOffset` on all of them, and `start`/`end` alignment follows the text direction; `data-slot` attributes on all parts. The Astro version now works in the browser and dispatches an `openchange` event.
