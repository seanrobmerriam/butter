---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Pagination: previous and next are disabled at either end (a disabled link loses its href, as Button does) instead of turning into buttons, with `rel="prev"`/`rel="next"` on links; their hard-coded English aria-labels are gone, so the visible (or your own) text is the name; a `size` prop with Button's sizes (xs, sm, default, lg, xl) on Pagination and every part, replacing PaginationLink's sm/default/lg; a `label` prop for the landmark, defaulting to "Pagination"; PaginationEllipsis takes a `label`; arrows flip in right-to-left pages; the current page's outline follows `aria-current`; the Astro version now works in the browser in button mode and dispatches `pagechange`.
