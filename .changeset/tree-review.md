---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Tree review: focus now sits on the tree item itself (the `treeitem`), as the WAI-ARIA tree pattern requires, with the focus ring shown on its row. Enter and Space toggle a branch or follow a link, and Left and Right follow right-to-left text; nested levels use logical indents. The Astro Tree now works in the browser (`defaultExpanded`, click and keyboard, and an `expandedchange` event). Branch folder icons and hidden children follow data-state. InjectionKeys are renamed from "astroaccess.*" to "butterui.*", and data-* hooks are now data-slot attributes. Astro scripts now bundle their imports.
