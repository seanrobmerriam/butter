---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

ContextMenu: the menu moves back inside the window near an edge, opens below the focused element (not the window's corner) for the context-menu key or Shift+F10, and gives focus back to where it was when it closes. ContextMenuTrigger takes `focusable` so keyboard users can reach a plain area. The items gain what DropdownMenu's did: typeahead, `defaultChecked`, a radio group `label`, submenu keys and layout that follow the text direction, Hugeicons, readable destructive colour, and `data-slot` attributes on all parts. The Astro version now works in the browser and dispatches `openchange`, `checkedchange` and `valuechange`.
