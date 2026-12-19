---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Field: works in Astro (an inline script links the control to its label, description and error and sets `aria-invalid`; FieldError now shows from the Field's `data-invalid` through CSS, so it appears in Astro too); an invalid Field colours its label; error and required-marker text use the destructive foreground colour, readable with the package theme; the required marker is hidden from screen readers; a disabled control dims its label (the old `peer-disabled` rule never matched); parts use `data-slot` (`field`, `field-label`, `field-description`, `field-error`, `field-group`) instead of `data-field*`; leftover "astroaccess" names removed.
