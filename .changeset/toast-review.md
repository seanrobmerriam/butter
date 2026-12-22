---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Toast: the Astro Toaster now works in the browser with no framework island, using the same markup and classes as the others. Each toast is announced as a `status` (a destructive one as an `alert`, which interrupts) inside a labelled region; new `label` and `dismissLabel` props name them for other languages. The timer also pauses while keyboard focus is on a toast. The dismiss button is always visible (it only appeared on hover, so touch screens never saw it) and has a focus ring, as does the action. Icons are Hugeicons, in readable tone colours. The toast list keeps a margin on small screens. The window event `toast()` sends is renamed `butterui:toast`; update `toast` and `Toaster` together.
