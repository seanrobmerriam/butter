# @butterui/react

## 0.3.0

### Minor Changes

- [#26](https://github.com/seanrobmerriam/butter/pull/26) [`079d88b`](https://github.com/seanrobmerriam/butter/commit/079d88b641331a9d6757923aa15e89b3788da0dd) Thanks [@seanrobmerriam](https://github.com/seanrobmerriam)! - HugeIcon: **breaking** size names are now `xs`, `sm`, `md`, `lg`, `xl`, `2xl` (12 to 32 px, in order). The old `base`, `md`, `lg` and `xl` become `md`, `lg`, `xl` and `2xl`; `xs` and `sm` are unchanged. An icon without a size is now 1em instead of filling its container, `color` is set as a style so colour classes no longer override it (which also fixes Spinner's `color`), and a new `label` prop names a standalone icon for screen readers.

## 0.2.0

### Minor Changes

- [#24](https://github.com/seanrobmerriam/butter/pull/24) [`9071adc`](https://github.com/seanrobmerriam/butter/commit/9071adc92001ea844a292725b69593d953a49df4) Thanks [@seanrobmerriam](https://github.com/seanrobmerriam)! - Button: add a `loading` prop and solid `destructive-solid`, `success-solid`, `warning-solid` and `info-solid` variants. A disabled or loading link now drops its `href`, leaves the tab order and is marked `aria-disabled`. The `link` variant no longer has a button's height and padding, so it sits inline with text, and `xl` buttons use larger icons.

- Add browser, phone, desktop monitor, iPad and payment card mockups to Astro and React.
