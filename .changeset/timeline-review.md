---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Timeline: a `size` prop (xs, sm, default, lg, xl) for dots, spacing and text; a `level` prop (Timeline and TimelineTitle) that makes titles headings, which are now plain divs instead of a fixed h3; the active item gets `aria-current="step"`; parts use `data-slot` attributes (`timeline`, `timeline-item`, `timeline-dot`, `timeline-title`, `timeline-time`, `timeline-description`) instead of `data-timeline-*`.
