---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Stepper review: the Astro Stepper now works in the browser (step states, trigger labels, filled separators, linear locking, and a `stepchange` event). Completed steps show a tick instead of their number. The root is now a labelled group (`label`, default "Progress") instead of a div with a stray aria-label, and `aria-current="step"` moved to the active trigger, which takes focus. State and orientation styles are scoped to the stepper's own data-slot attributes, so a Stepper inside Tabs or an Accordion no longer picks up their states; the vertical separator uses a logical margin. Triggers use the shared focus ring and respect reduced motion. InjectionKeys are renamed from "astroaccess.*" to "butterui.*", and data-* hooks are now data-slot attributes. Astro scripts now bundle their imports.
