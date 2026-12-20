---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

AlertDialog: AlertDialogTrigger is now a real button styled like Button (`variant`, default `outline`, and `size`), so put text in it rather than a Button (breaking). Opening focuses AlertDialogCancel, the safe choice. AlertDialogAction and AlertDialogCancel take Button's full `variant` list and a `size` (now `default` rather than `sm`). New `defaultOpen`. The overlay now actually dims the page (it used an undefined colour); the content keeps a margin on small screens and scrolls when tall; footer buttons stack on small screens with the action on top; header text aligns to the start edge in right-to-left pages. `data-slot` attributes on all parts. The Astro version now works in the browser and dispatches an `openchange` event.
