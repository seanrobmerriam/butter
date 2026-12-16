# @butterui/qwik

Butter UI components for Qwik, styled with Tailwind CSS. The same components are published for Astro, React, Vue, Svelte, Solid, Qwik and Angular.

## Install

```sh
pnpm add @butterui/qwik
```

It needs `@qwik.dev/core` and Tailwind CSS 4 in your app.

## Set up styles

Add the package to the stylesheet that loads Tailwind, so Tailwind picks up the classes the components use. `theme.css` is optional: it sets Butter UI's default colours, light and dark. Leave it out to define the colour tokens yourself.

```css
@import "tailwindcss";
@import "@butterui/qwik/styles.css";
@import "@butterui/qwik/theme.css";
```

## Use a component

```tsx
import { component$ } from "@qwik.dev/core";
import { Button } from "@butterui/qwik";

export default component$(() => <Button variant="outline">Hello</Button>);
```

Every component is a named export. Show toasts with `toast()` from `@butterui/qwik/toast`, and import icon data for `HugeIcon` from `@hugeicons/core-free-icons`. See the [documentation](https://github.com/seanrobmerriam/butter/tree/main/docs) for each component's props, models, events and slots.

## License

MIT
