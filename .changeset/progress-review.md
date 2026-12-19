---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/qwik": minor
"@butterui/angular": minor
"@butterui/astro": minor
---

Progress: leaving out `value` now shows an indeterminate bar (it used to mean 0), which pulses instead for users who prefer reduced motion. New `size` (`xs` to `xl`, default now 6 px, was 4 px) and `variant` (`success`, `warning`, `destructive`, `info`). The bar fills by width, so it starts from the correct edge in right-to-left pages.
