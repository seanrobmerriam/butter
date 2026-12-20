---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Popover: PopoverTrigger is now a real button styled like Button (`variant`, default `outline`, and `size`), so put text or an icon in it rather than a Button (breaking). New `defaultOpen` on Popover and `label` on PopoverContent; the panel is named by the trigger otherwise. Tabbing out of the panel closes it, and opening moves focus into the panel only when focus was in the popover. `start`/`end` alignment follows the text direction (this also applies to the other floating panels). `data-slot` attributes on all parts. The Astro version now works in the browser and dispatches an `openchange` event.
