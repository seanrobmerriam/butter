---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

RadioGroup: an `id` (and other attributes) on RadioGroupItem now reach the radio itself, so a Label's `for` names it (it landed on the wrapper, which left the radio unlabelled); the Astro version now works in the browser (an inline script gives the radios the group's name, checks the default and applies `disabled`); a checked radio is filled with the primary colour like Checkbox; the focus ring shows for keyboard focus only; a `size` prop on RadioGroupItem (xs, sm, default, lg, xl); invalid radios get a destructive border; `aria-required` is left out unless required; `data-slot` attributes; leftover "astroaccess" names removed.
