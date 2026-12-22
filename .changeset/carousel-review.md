---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Carousel review: Left and Right (Up and Down when vertical, swapped right to left) move the slides while focus is inside, and a new `label` prop names the carousel region. Scrolling to a slide now works right to left, and the slides a smooth scroll passes no longer flicker through `index`. Vertical carousels get their arrows above and below the slides. Autoplay pauses while focus is inside as well as on hover, doesn't run with reduced motion, and turns off the live announcement while it runs. Each slide is named "1 of 3" and so on, dots default to one per position the carousel can reach and have a larger hit area, CarouselPrevious and CarouselNext take a `label`, the focus ring and logical positions match the other components, every part has a `data-slot`, and the context key is renamed `butterui.*`. The Astro Carousel now works in the browser and dispatches an `indexchange` event with `{ index }`.
