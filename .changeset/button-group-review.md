---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

ButtonGroup: joined corners and shared borders now work in Angular too (its component hosts broke the child selectors); a focused button comes to the front so its ring is not covered; a `label` prop names the group; ButtonGroupSeparator follows the group's orientation when it has none and stays visible between buttons; `data-slot` attributes on all three parts.

Angular: classes that contain `&` (such as `[&_svg]:size-4`) were missing from Tailwind's CSS, because Angular's compiled templates escape the character. The package now ships `dist/tailwind-classes.txt`, an unescaped copy that Tailwind finds through `styles.css`.
