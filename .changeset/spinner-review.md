---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/qwik": minor
"@butterui/angular": minor
"@butterui/astro": minor
---

Spinner: **breaking** `size` takes Icon's names (`xs` to `2xl`) or a number of pixels. The old `sm`, `default` and `lg` are now `sm`, `lg` (the default, still 24 px) and `2xl`. The spinner now uses the text colour instead of a muted grey, and its `role="status"` wrapper is a real inline box, so browsers that drop `display: contents` elements from the accessibility tree still announce it.
