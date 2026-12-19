---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

FileUpload review: the Astro FileUpload now works in the browser (trigger, dropzone click and keys, drag and drop, validation errors, preview with remove buttons, form value, and `fileschange` and `reject` events). With `multiple`, each pick or drop now adds to the list instead of replacing it. The dropzone no longer claims "SVG, PNG, JPG or GIF"; it shows the `maxSize` limit when there is one, keeps its drag state while the pointer crosses its content, and is dimmed and skipped by Tab when disabled. FileUploadTrigger now looks like Button and takes its `variant` (default outline) and `size`. The preview is a list with Hugeicons icons and focusable remove buttons, errors use the theme's destructive text colour, the dropzone uses the Input focus ring, and data-* hooks are now data-slot attributes. Astro scripts now bundle their imports.
