# @butterui/svelte

Butter UI components for Svelte, styled with Tailwind CSS. The same components are published for Astro, React, Vue, Svelte, Solid, Qwik and Angular.

## Install

```sh
pnpm add @butterui/svelte
```

It needs `svelte` and Tailwind CSS 4 in your app. The package doesn't install Tailwind; if you don't have it yet, [set it up first](https://butterui.cc/docs/installation/#set-up-tailwind-css).

## Set up styles

Add the package to the stylesheet that loads Tailwind, so Tailwind picks up the classes the components use. `theme.css` is optional: it sets Butter UI's default colours, light and dark. Leave it out to define the colour tokens yourself.

```css
@import "tailwindcss";
@import "@butterui/svelte/styles.css";
@import "@butterui/svelte/theme.css";
```

## Use a component

```svelte
<script lang="ts">
  import { Button } from "@butterui/svelte";
</script>

<Button variant="outline">Hello</Button>
```

Every component is a named export. Show toasts with `toast()` from `@butterui/svelte/toast`, and draw icons with `HugeIcon`. The icons inside the components need no setup; to import icons in your own code, add `@hugeicons/core-free-icons` to your app. See the [documentation](https://github.com/seanrobmerriam/butter/tree/main/docs) for each component's props, models, events and slots.

## License

MIT
