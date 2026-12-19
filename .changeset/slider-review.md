---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Slider: the Astro version now works in the browser (an inline script handles dragging, clicking the track and the keys, and dispatches `valuechange`); a `size` prop (xs, sm, default, lg, xl); a `thumbLabels` prop to name each thumb; Page Up and Page Down move ten steps; it works right to left (thumbs, range, pointer and arrow keys); the track is easier to see; `aria-disabled` on disabled thumbs; `data-slot` attributes (`slider`, `slider-track`, `slider-range`, `slider-thumb`, `slider-input`).
