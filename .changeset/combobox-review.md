---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Combobox review: the trigger matches Input and Select (border, focus ring, `aria-invalid` styling, and a new `size` prop with xs, sm, default, lg and xl heights), shows the placeholder muted, turns its chevron while open, sets `aria-expanded`, and uses logical alignment. The search box is now a CommandInput, so it has a name and points at the highlighted option. New `id` and `clearLabel` props; inside a Field, the FieldLabel now names the trigger rather than the search box (Field looks for a `data-field-control` element first). The clear button stays rendered and hides while nothing is chosen. The Astro Combobox now works in the browser: picking or clearing updates the label, the check and the hidden input, closes the popover, and dispatches a `valuechange` event with `{ value }`.
