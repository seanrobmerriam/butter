---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Tooltip: TooltipTrigger no longer adds a second tab stop around the button or link it wraps; the focused element inside it gets `aria-describedby` instead, and a new `focusable` prop makes plain-text triggers reachable by keyboard (dotted underline and focus ring). New `delay` prop on Tooltip (300 ms by default for the pointer; focus shows it at once), and a short grace period so the pointer can move onto the tooltip. Escape hides it wherever focus is. TooltipContent gains `align` and `sideOffset`, and long text wraps at 20rem instead of running off. `data-slot` attributes on all parts. The Astro version now works in the browser and dispatches an `openchange` event.
