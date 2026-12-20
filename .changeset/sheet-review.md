---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Sheet: SheetTrigger is now a real button styled like Button (`variant`, default `outline`, and `size`), so put text or an icon in it rather than a Button (breaking). SheetContent's `showCloseButton` is renamed `showClose` to match Dialog (breaking), and `closeLabel` names the X button. New `defaultOpen`. The overlay now actually dims the page (it used an undefined colour). The panel lays its parts out in a column with gaps (the gap did nothing before), scrolls when its content is long, keeps SheetFooter at the bottom, and top and bottom sheets stop at 85% of the screen height. The X button has a visible focus ring and sits at the end edge in right-to-left pages. `data-slot` attributes on all parts. The Astro version now works in the browser, slide and `duration` included, and dispatches an `openchange` event.
