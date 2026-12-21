---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

InputGroup: the focus ring and the lines beside addons now draw (they used theme variables that don't exist); the group shows invalid and disabled states from its control; its rules work in Angular too, where each part sits inside a component host; parts use `data-slot` (`input-group`, `input-group-addon`, `input-group-text`, `input-group-button`) instead of `data-input-group*`; InputGroupButton shows a pointer cursor.
