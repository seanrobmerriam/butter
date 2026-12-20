---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

ImageCompare review: the divider is now a `position` model (0 to 100, with `defaultPosition` when unbound), new `beforeLabel` and `afterLabel` props show captions in the corners, `label` names the handle, and Page Up and Page Down move it by 10. Focus moves to the handle after a drag so the arrows can fine-tune, the handle reads its value as a percentage, gets a larger hit area and the shared focus ring, and uses a Hugeicons arrow (`ArrowHorizontalIcon` is now exported). The images keep their places right to left. The Astro ImageCompare now works in the browser and dispatches a `positionchange` event with `{ position }`.
