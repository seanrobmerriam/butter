---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Accordion review: the Astro Accordion now works in the browser (toggling, `single` and `multiple`, `defaultValue`, linked ids, and a `valuechange` event). Each trigger now sits in a heading (`level`, default 3), shows a focus ring, and Up, Down, Home and End move between triggers. New `disabled` props on Accordion and AccordionItem. The chevron rotates through a group variant, so it also turns in Angular, and respects reduced motion; the last item has no bottom border. InjectionKeys are renamed from "astroaccess.*" to "butterui.*", and data-* hooks are now data-slot attributes. Astro scripts now bundle their imports.
