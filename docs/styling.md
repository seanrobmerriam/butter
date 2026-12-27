---
title: Styling
description: Map Butter UI color names to your Tailwind palette, and style parts with data attributes.
---

## Use the default theme

The components use Tailwind utilities like `bg-primary`, `border-input` and `text-muted-foreground`. The quickest way to define those colors is the package's `theme.css`, imported after Tailwind as shown in [Installation](/docs/installation/#add-the-styles). It sets every token below, for light and dark.

## Define your colors

To use your own palette, leave out `theme.css` and set the same tokens in your stylesheet's `@theme` block. Each surface color has a `-foreground` partner for the text on it; keep the two readable together.

```css
@import "tailwindcss";
@import "@butterui/react/styles.css";

@theme {
  --color-background: #ffffff;
  --color-foreground: #191916;
  --color-card: #ffffff;
  --color-card-foreground: #191916;
  --color-popover: #ffffff;
  --color-popover-foreground: #191916;

  --color-primary: #fcd748;
  --color-primary-foreground: #191916;
  --color-secondary: #f4f4f2;
  --color-secondary-foreground: #191916;
  --color-muted: #f4f4f2;
  --color-muted-foreground: #6b6b63;
  --color-accent: #fff4bf;
  --color-accent-foreground: #191916;

  --color-destructive: #fee2e2;
  --color-destructive-foreground: #b91c1c;
  --color-success: #dcfce7;
  --color-success-foreground: #15803d;
  --color-warning: #fef3c7;
  --color-warning-foreground: #b45309;
  --color-info: #dbeafe;
  --color-info-foreground: #1d4ed8;

  --color-border: #e5e5e2;
  --color-input: #d4d4d4;
  --color-ring: #775300;

  --color-sidebar: #fafaf9;
  --color-sidebar-foreground: #191916;
  --color-sidebar-border: #e5e5e2;
  --color-sidebar-accent: #fff4bf;
  --color-sidebar-accent-foreground: #191916;
  --color-sidebar-ring: #775300;
}
```

Use your framework's package name in the `styles.css` import. The `sidebar-*` tokens are only used by [Sidebar](/docs/components/sidebar/).

## Support dark mode

`theme.css` switches to dark colors under `[data-theme="dark"]`. With your own palette, override the tokens on whichever element controls your theme.

```css
[data-theme="dark"] {
  --color-background: #171717;
  --color-foreground: #fafaf9;
  --color-card: #171717;
  --color-card-foreground: #fafaf9;
  --color-popover: #1f1f1e;
  --color-popover-foreground: #fafaf9;

  --color-primary: #fcd748;
  --color-primary-foreground: #191916;
  --color-secondary: #262625;
  --color-secondary-foreground: #fafaf9;
  --color-muted: #262625;
  --color-muted-foreground: #a3a39b;
  --color-accent: #423819;
  --color-accent-foreground: #ffffff;

  --color-destructive: #450a0a;
  --color-destructive-foreground: #fca5a5;
  --color-success: #052e16;
  --color-success-foreground: #86efac;
  --color-warning: #451a03;
  --color-warning-foreground: #fcd34d;
  --color-info: #172554;
  --color-info-foreground: #93c5fd;

  --color-border: #333331;
  --color-input: #525252;
  --color-ring: #fcd748;

  --color-sidebar: #1c1c1b;
  --color-sidebar-foreground: #fafaf9;
  --color-sidebar-border: #333331;
  --color-sidebar-accent: #423819;
  --color-sidebar-accent-foreground: #ffffff;
  --color-sidebar-ring: #fcd748;
}
```

To override only a few colors, keep `theme.css` and redefine just those tokens after it.

## Style with data attributes

Every component marks its parts and their state with data attributes, so a stylesheet can reach any part without passing it a class. Each component's page lists its attributes in the API reference, under "Data attributes".

| Attribute | What it holds | Example |
| --- | --- | --- |
| `data-slot` | The part's name, in kebab case, on its root element. | `data-slot="card-header"` |
| `data-variant`, `data-size`, `data-orientation`, `data-side`, `data-align` | The value of the prop with the same name. | `data-variant="outline"` |
| `data-state` | The part's current state, such as `open` or `closed`, `on` or `off`, `active` or `inactive`. | `data-state="open"` |
| `data-disabled`, `data-invalid`, `data-loading`, … | Flags, present when true and absent when false. | `data-disabled` |

Select a flag by its presence, `[data-disabled]`, since its value can be empty. A few attributes that came before this scheme always hold `"true"` or `"false"` instead: `data-checked` on menu items, `data-selected` on command and combobox items, and `data-active` on carousel thumbnails and sidebar buttons. Their pages say so.

Plain CSS works anywhere. Rules outside a cascade layer, like these, win over the components' own Tailwind classes:

```css
[data-slot="button"][data-variant="outline"] {
  border-style: dashed;
}

[data-slot="dialog-overlay"][data-state="open"] {
  backdrop-filter: blur(4px);
}

[data-slot="card"][data-size="sm"] [data-slot="card-title"] {
  font-size: var(--text-sm);
}
```

In Tailwind, the same attributes work as variants: `data-[variant=outline]:border-dashed` and `data-disabled:opacity-40` on a component, or `**:data-[slot=button]:rounded-full` on a parent to style every button inside it.

:::frameworks

**React**

```tsx
<div className="**:data-[slot=button]:rounded-full">
  <Button>Save</Button>
  <Button variant="outline">Cancel</Button>
</div>
```

**Vue**

```vue
<div class="**:data-[slot=button]:rounded-full">
  <Button>Save</Button>
  <Button variant="outline">Cancel</Button>
</div>
```

**Svelte**

```svelte
<div class="**:data-[slot=button]:rounded-full">
  <Button>Save</Button>
  <Button variant="outline">Cancel</Button>
</div>
```

**Solid**

```tsx
<div class="**:data-[slot=button]:rounded-full">
  <Button>Save</Button>
  <Button variant="outline">Cancel</Button>
</div>
```

**Qwik**

```tsx
<div class="**:data-[slot=button]:rounded-full">
  <Button>Save</Button>
  <Button variant="outline">Cancel</Button>
</div>
```

**Angular**

```html
<div class="**:data-[slot=button]:rounded-full">
  <uf-button>Save</uf-button>
  <uf-button variant="outline">Cancel</uf-button>
</div>
```

**Astro**

```astro
<div class="**:data-[slot=button]:rounded-full">
  <Button>Save</Button>
  <Button variant="outline">Cancel</Button>
</div>
```

:::

Other `data-*` attributes you may see in the markup, such as `data-dialog-trigger` or `data-menu-item`, are hooks for the components' own scripts. They aren't listed on the component pages and can change in any release, so don't style with them.

## Check interactive states

Use Tab to check the focus ring, which uses `ring`. Hover over an outline button to see the `accent` background. To change one component rather than the whole palette, see [Customization](/docs/customization/#change-a-default).
