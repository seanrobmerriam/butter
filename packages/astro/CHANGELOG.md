# @butterui/astro

## 0.6.0

### Minor Changes

- [#39](https://github.com/seanrobmerriam/butter/pull/39) [`0beeb7e`](https://github.com/seanrobmerriam/butter/commit/0beeb7e2dfb126b9a6410ffd656b3a39a5b8860e) Thanks [@seanrobmerriam](https://github.com/seanrobmerriam)! - AspectRatio: uses the CSS `aspect-ratio` property instead of the padding trick, with a single wrapper element. It clips its content, so a rounded class rounds the content too. `ratio` also takes a CSS ratio string, and defaults to `"16 / 9"`.

- [#37](https://github.com/seanrobmerriam/butter/pull/37) [`cf4a662`](https://github.com/seanrobmerriam/butter/commit/cf4a662699a4cd2514850c8f951b65258df7a73a) Thanks [@seanrobmerriam](https://github.com/seanrobmerriam)! - Badge: add `size` (`xs`, `sm`, `default`, `lg`, `xl`), `pill`, and solid `destructive-solid`, `success-solid`, `warning-solid` and `info-solid` variants, matching Button. A badge is now a `<span>` instead of a `<div>`, so it can sit inside a paragraph. It changes colour on hover only when it's a link, and it shows its focus ring only for keyboard focus.

- [#35](https://github.com/seanrobmerriam/butter/pull/35) [`4ff8a42`](https://github.com/seanrobmerriam/butter/commit/4ff8a4265a0fea8e855e1ae2689e261ee71b90df) Thanks [@seanrobmerriam](https://github.com/seanrobmerriam)! - Separator: add a `label` prop that puts text, such as "or", in the middle of the line. A vertical separator now stretches to the height of its flex row instead of needing a parent with a fixed height, and the stray `not-prose` class is gone.

- [#38](https://github.com/seanrobmerriam/butter/pull/38) [`87498f1`](https://github.com/seanrobmerriam/butter/commit/87498f1f58bb3a6708f29a774fc504ae1e714b8b) Thanks [@seanrobmerriam](https://github.com/seanrobmerriam)! - Skeleton: new `shape` prop (`rect`, `circle`, `text`). It renders an inline-block `<span>`, so it is valid inside text and buttons, and its pulse stops for users who prefer reduced motion.

## 0.5.1

### Patch Changes

- [#32](https://github.com/seanrobmerriam/butter/pull/32) [`7cf575e`](https://github.com/seanrobmerriam/butter/commit/7cf575ef437a3bdba31b299c5d905869352acbff) Thanks [@seanrobmerriam](https://github.com/seanrobmerriam)! - Label: the `required` star now uses the theme's strong red (`destructive-foreground`) instead of the pale `destructive` tint, and is hidden from screen readers. The label now dims when the control it labels is disabled, whether that control comes right after it or sits inside it.

## 0.5.0

### Minor Changes

- [#31](https://github.com/seanrobmerriam/butter/pull/31) [`e061671`](https://github.com/seanrobmerriam/butter/commit/e061671aa7849f8904c6a0b87a36f83fa97c97c8) Thanks [@seanrobmerriam](https://github.com/seanrobmerriam)! - Kbd: add a `size` prop (`xs`, `sm`, `default`, `lg`, `xl`, as on Button). KbdGroup now renders an outer `<kbd>`, which marks its keys as one combination, and takes a `separator` (such as `"+"`) shown between the keys.

## 0.4.0

### Minor Changes

- [#29](https://github.com/seanrobmerriam/butter/pull/29) [`53cae64`](https://github.com/seanrobmerriam/butter/commit/53cae643caa949ab49026c97f1a541c0d55d4219) Thanks [@seanrobmerriam](https://github.com/seanrobmerriam)! - Mockup components for every framework: `BrowserMockup`, `PhoneMockup`, `IPadMockup`, `ComputerMockup` and `CreditCardMockup` now ship in Vue, Svelte, Solid, Angular and Qwik as well as React and Astro. They are now written once as Unframework sources, like every other component.

- [#28](https://github.com/seanrobmerriam/butter/pull/28) [`4ff05f2`](https://github.com/seanrobmerriam/butter/commit/4ff05f257ab740741a88020d416ecf42860717b7) Thanks [@seanrobmerriam](https://github.com/seanrobmerriam)! - Spinner: **breaking** `size` takes Icon's names (`xs` to `2xl`) or a number of pixels. The old `sm`, `default` and `lg` are now `sm`, `lg` (the default, still 24 px) and `2xl`. The spinner now uses the text colour instead of a muted grey, and its `role="status"` wrapper is a real inline box, so browsers that drop `display: contents` elements from the accessibility tree still announce it.

## 0.3.0

### Minor Changes

- [#26](https://github.com/seanrobmerriam/butter/pull/26) [`079d88b`](https://github.com/seanrobmerriam/butter/commit/079d88b641331a9d6757923aa15e89b3788da0dd) Thanks [@seanrobmerriam](https://github.com/seanrobmerriam)! - HugeIcon: **breaking** size names are now `xs`, `sm`, `md`, `lg`, `xl`, `2xl` (12 to 32 px, in order). The old `base`, `md`, `lg` and `xl` become `md`, `lg`, `xl` and `2xl`; `xs` and `sm` are unchanged. An icon without a size is now 1em instead of filling its container, `color` is set as a style so colour classes no longer override it (which also fixes Spinner's `color`), and a new `label` prop names a standalone icon for screen readers.

## 0.2.0

### Minor Changes

- [#24](https://github.com/seanrobmerriam/butter/pull/24) [`9071adc`](https://github.com/seanrobmerriam/butter/commit/9071adc92001ea844a292725b69593d953a49df4) Thanks [@seanrobmerriam](https://github.com/seanrobmerriam)! - Button: add a `loading` prop and solid `destructive-solid`, `success-solid`, `warning-solid` and `info-solid` variants. A disabled or loading link now drops its `href`, leaves the tab order and is marked `aria-disabled`. The `link` variant no longer has a button's height and padding, so it sits inline with text, and `xl` buttons use larger icons.

- Add browser, phone, desktop monitor, iPad and payment card mockups to Astro and React.
