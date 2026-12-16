---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/qwik": minor
"@butterui/angular": minor
"@butterui/astro": minor
---

HugeIcon: **breaking** size names are now `xs`, `sm`, `md`, `lg`, `xl`, `2xl` (12 to 32 px, in order). The old `base`, `md`, `lg` and `xl` become `md`, `lg`, `xl` and `2xl`; `xs` and `sm` are unchanged. An icon without a size is now 1em instead of filling its container, `color` is set as a style so colour classes no longer override it (which also fixes Spinner's `color`), and a new `label` prop names a standalone icon for screen readers.
