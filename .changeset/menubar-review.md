---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Menubar: the bar is now a single tab stop (Tab leaves it and comes back to the trigger last used), its triggers are `menuitem`s as a menubar needs, with a hover state and a visible focus ring, and Left and Right swap in right-to-left pages, as do MenubarContent's `start` and `end`. The items gain what DropdownMenu's did: typeahead, `defaultChecked`, a radio group `label`, submenu keys and layout that follow the text direction, Hugeicons, readable destructive colour, and `data-slot` attributes on all parts. The Astro version now works in the browser and dispatches `openchange` (`{ menu }`), `checkedchange` and `valuechange`.
