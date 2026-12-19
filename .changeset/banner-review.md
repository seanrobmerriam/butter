---
"@butterui/react": minor
"@butterui/vue": minor
"@butterui/svelte": minor
"@butterui/solid": minor
"@butterui/qwik": minor
"@butterui/angular": minor
"@butterui/astro": minor
---

Banner: tone variants (`destructive`, `success`, `warning`, `info` and their `-solid` versions); `dismissLabel`; the close icon is a HugeIcon. A banner with a `storageKey` starts hidden and shows once the dismissal check has run, so a dismissed banner no longer flashes. Dismissals are now stored under `butterui-banner-<key>` (was `bearnie-banner-<key>`), so a banner dismissed before shows once more. In Astro, the close button and `storageKey` now work, through a small script inlined after each banner.
