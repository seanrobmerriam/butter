---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/angular": minor
"@butterui/qwik": minor
"@butterui/astro": minor
---

Calendar review: the Astro Calendar now works in the browser (month buttons, picking by click, Enter or Space, keyboard navigation, the hidden form inputs, and `valuechange` or `rangechange` events). Today is marked with `aria-current="date"`. Left and right arrows follow right-to-left text, the month buttons sit on the logical start and end with chevrons that turn round, and range corners use logical sides. The month buttons are outline icon Buttons with Hugeicons chevrons, days use the shared focus ring, and data-* hooks are now data-slot attributes (days keep `data-calendar-day`). Astro scripts now bundle their imports.
