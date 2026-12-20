---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Sidebar review: a SidebarTrigger without `target` now finds the nearest sidebar around it (the old guess matched any `.flex` container), and triggers with a `target` show whether that sidebar is open (`aria-expanded`). On mobile the sidebar takes focus when it opens, returns it on close, and Escape closes it. A sidebar collapsed off-canvas is `inert`, so its links leave the tab order. In the icon rail, the hidden labels still name the buttons for screen readers. New `label` props name the sidebar's landmark and the trigger's button; SidebarMenu and SidebarMenuItem are a list for screen readers; transitions are off with reduced motion; focus rings match the other components; every part has a `data-slot`; and the toggle event is renamed `butterui:sidebar-toggle`. The Astro Sidebar now works in the browser (toggle, persist, mobile backdrop, Escape) and dispatches an `openchange` event with `{ open }`.
