---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Breadcrumb: the current page is a plain span with `aria-current="page"` (no fake `role="link"`); a `label` prop for the landmark, defaulting to "Breadcrumb"; links get a focus outline; the arrow separator flips in right-to-left pages and is sized in Angular too; BreadcrumbEllipsis is no longer hidden from screen readers, so its "More" text (now a `label` prop) is read, and it is smaller; `data-slot` attributes on every part.
