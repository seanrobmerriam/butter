---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Command review: CommandDialogTrigger is now a real button styled like Button (`variant`, default outline, and `size`), the overlay is visible (`bg-black/50`; `bg-overlay` was undefined), and the palette sits near the top so it doesn't jump as results filter. The query now reads hyphens and underscores as spaces, separators hide while searching, and padding moved from groups to the list so ungrouped items line up. `label` props name CommandInput (default: its placeholder), CommandList and CommandDialogContent; group headings label their groups; shortcuts use logical margins; every part has a `data-slot`; and the context keys are renamed `butterui.*`. The Astro Command and CommandDialog now work in the browser, dispatching `itemselect` (`{ value }`) and `openchange` (`{ open }`) events.
