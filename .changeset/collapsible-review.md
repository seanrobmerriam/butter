---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Collapsible review: CollapsibleTrigger is now a real button styled like Button (`variant`, default ghost, and `size`), instead of a focusable span wrapped around a button, so the expanded state sits on the control that takes focus. Put the label straight in the trigger rather than a Button inside it. New `defaultOpen` and `disabled` props. The content now animates its height (reduced motion respected) and is inert while closed. The Astro Collapsible now works in the browser and dispatches an `openchange` event. InjectionKeys are renamed from "astroaccess.*" to "butterui.*", and data-* hooks are now data-slot attributes. Astro scripts now bundle their imports.
