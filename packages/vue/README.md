# @butterui/vue

Butter UI components for Vue, styled with Tailwind CSS. The same components are published for Astro, React, Vue, Svelte, Solid, Qwik and Angular.

## Install

```sh
pnpm add @butterui/vue
```

It needs `vue` and Tailwind CSS 4 in your app.

## Set up styles

Add the package to the stylesheet that loads Tailwind, so Tailwind picks up the classes the components use. `theme.css` is optional: it sets Butter UI's default colours, light and dark. Leave it out to define the colour tokens yourself.

```css
@import "tailwindcss";
@import "@butterui/vue/styles.css";
@import "@butterui/vue/theme.css";
```

## Use a component

```vue
<script setup lang="ts">
import { Button } from "@butterui/vue";
</script>

<template>
  <Button variant="outline">Hello</Button>
</template>
```

Every component is a named export. Show toasts with `toast()` from `@butterui/vue/toast`, and import icon data for `HugeIcon` from `@hugeicons/core-free-icons`. See the [documentation](https://github.com/seanrobmerriam/butter/tree/main/docs) for each component's props, models, events and slots.

## License

MIT
