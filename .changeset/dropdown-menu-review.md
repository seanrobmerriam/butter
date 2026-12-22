---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

DropdownMenu: DropdownMenuTrigger is now a real button styled like Button (`variant`, default `outline`, `size` and `iconOnly`), so put text or an icon in it rather than a Button (breaking); ArrowDown on it opens the menu. Typing a letter jumps to the next item that starts with it. New `defaultOpen` on DropdownMenu, `defaultChecked` on DropdownMenuCheckboxItem, `label` on DropdownMenuRadioGroup, `sideOffset` and every `side` on DropdownMenuContent, and a DropdownMenuShortcut part. Submenus open and close with the arrow keys that match the text direction, and indents, indicators and the submenu chevron follow it too. Destructive items use the readable tone colour; ticks and the submenu chevron are Hugeicons; the menu grows to fit its items. `data-slot` attributes on all parts. The Astro version now works in the browser and dispatches `openchange`, `checkedchange` and `valuechange`. ContextMenu and Menubar share the typeahead and the item styles.
