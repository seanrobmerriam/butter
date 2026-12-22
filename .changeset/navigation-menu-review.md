---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

NavigationMenu review: Left and Right move between the top-level triggers and links (swapped right to left), a new `label` prop names the landmark, triggers get a Hugeicons chevron that turns when open and the shared focus ring, panels use logical start/end alignment and hide through `data-state`, current-page links get a subtle background, and every part has a `data-slot`. The Astro NavigationMenu now works in the browser: it links triggers to their panels, opens on hover, click and Down, handles the arrow keys, Escape, outside clicks and focus leaving, and dispatches an `openchange` event with `{ open, index }`.
