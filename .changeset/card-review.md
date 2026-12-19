---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/qwik": minor
"@butterui/angular": minor
"@butterui/astro": minor
---

Card: spacing now lives on the Card (padding plus a gap between parts), so a card without a header is padded evenly. New sizes `xs`, `lg` and `xl`. `CardTitle` takes a `level` that makes it a heading for screen readers. Fixed the header rule that gives `CardAction` its own column.
