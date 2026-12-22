---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Dialog: DialogTrigger is now a real button styled like Button (`variant`, default `outline`, and `size`), so put text or an icon in it rather than a Button (breaking). New `defaultOpen` on Dialog, and `showClose` and `closeLabel` on DialogContent. The overlay now actually dims the page (it used an undefined colour). The content keeps a margin on small screens, never grows past the screen (long content scrolls inside it), and the X button has a visible focus ring and sits at the end edge in right-to-left pages. Titles that wrap get readable line height. `data-slot` attributes on all parts. The Astro version now works in the browser: it opens, traps focus, locks scrolling, returns focus, and dispatches an `openchange` event.
