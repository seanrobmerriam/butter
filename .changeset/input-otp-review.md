---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

InputOTP review: the Astro InputOTP now works in the browser (typing, Backspace, arrows, Home and End, paste, the hidden form value, and `valuechange` and `complete` events). New `size` (xs, sm, default, lg, xl), `invalid` (marks every slot) and `label` props. Slots use the Input focus ring and the theme's invalid colour, ask for a text keyboard when the pattern allows letters, and are named "Digit 1 of 6" (or "Character …"). Arrow keys follow right-to-left text, and joined groups use logical corners and work with Angular's host elements. The separator is a dash, the caret respects reduced motion, the field no longer dims twice when disabled, and data-* hooks are now data-slot attributes.
