# @butterui/astro

Butter UI components for Astro, styled with Tailwind CSS. The same components are published for Astro, React, Vue, Svelte, Solid, Qwik and Angular.

## Install

```sh
pnpm add @butterui/astro
```

It needs `astro` and Tailwind CSS 4 in your app.

## Set up styles

Add the package to the stylesheet that loads Tailwind, so Tailwind picks up the classes the components use. `theme.css` is optional: it sets Butter UI's default colours, light and dark. Leave it out to define the colour tokens yourself.

```css
@import "tailwindcss";
@import "@butterui/astro/styles.css";
@import "@butterui/astro/theme.css";
```

## Use a component

```astro
---
import { Button } from "@butterui/astro";
---

<Button variant="outline">Hello</Button>
```

Every component is a named export. Show toasts with `toast()` from `@butterui/astro/toast`, and import icon data for `HugeIcon` from `@hugeicons/core-free-icons`. See the [documentation](https://github.com/seanrobmerriam/butter/tree/main/docs) for each component's props, models, events and slots.

## License

MIT
