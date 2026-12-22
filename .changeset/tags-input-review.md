---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

TagsInput review: the Astro TagsInput now works in the browser (adds tags on Enter, a comma or blur, Backspace removes the last tag, the remove buttons work, and it dispatches a `valuechange` event). Attributes such as `aria-label` and `id` go on the text field. The field stays enabled when `max` is reached, pasted text with commas becomes several tags, and a new `size` prop (xs, sm, default, lg, xl) is added. It uses the Input focus ring and invalid border, a Hugeicons remove icon, and data-slot attributes. Astro scripts now bundle their imports.
