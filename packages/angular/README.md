# @butterui/angular

Butter UI components for Angular, styled with Tailwind CSS. The same components are published for Astro, React, Vue, Svelte, Solid, Qwik and Angular.

## Install

```sh
pnpm add @butterui/angular
```

It needs `@angular/core`, `@angular/common` and Tailwind CSS 4 in your app. The package doesn't install Tailwind; if you don't have it yet, [set it up first](https://butterui.cc/docs/installation/#set-up-tailwind-css).

## Set up styles

Add the package to the stylesheet that loads Tailwind, so Tailwind picks up the classes the components use. `theme.css` is optional: it sets Butter UI's default colours, light and dark. Leave it out to define the colour tokens yourself.

```css
@import "tailwindcss";
@import "@butterui/angular/styles.css";
@import "@butterui/angular/theme.css";
```

## Use a component

```ts
import { Component } from "@angular/core";
import { Button } from "@butterui/angular";

@Component({
  selector: "app-root",
  imports: [Button],
  template: `<uf-button variant="outline">Hello</uf-button>`,
})
export class App {}
```

Every component is a named export. Show toasts with `toast()` from `@butterui/angular/toast`, and draw icons with `HugeIcon`. The icons inside the components need no setup; to import icons in your own code, add `@hugeicons/core-free-icons` to your app. See the [documentation](https://github.com/seanrobmerriam/butter/tree/main/docs) for each component's props, models, events and slots.

## License

MIT
