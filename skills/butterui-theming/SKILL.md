---
name: butterui-theming
description: Change the colors, dark mode or look of Butter UI (@butterui) components through theme tokens, variants and classes. Use when asked to apply brand colors, restyle, add or fix dark mode, or override a Butter UI component's styles.
license: MIT
---

# Theme Butter UI

Make the smallest change that does the job, in this order:

1. **A prop.** Many looks already exist as `variant`, `size` or `pill`. Check the component's page, `https://butterui.cc/<framework>/components/<name>.md`.
2. **A theme token**, to change a color everywhere.
3. **A class** on one instance, for a one-off.
4. **A data attribute selector**, to restyle every instance of a part, or one variant or state of it.

## Tokens

The components use Tailwind utilities such as `bg-primary` and `border-input`, which read `--color-*` variables. For the full, current list with default values, read `node_modules/@butterui/<framework>/theme.css`.

To change some colors, keep `theme.css` and redefine those tokens after it:

```css
@import "tailwindcss";
@import "@butterui/react/styles.css";
@import "@butterui/react/theme.css";

@theme {
  --color-primary: #1d4ed8;
  --color-primary-foreground: #ffffff;
  --color-ring: #1d4ed8;
}

[data-theme="dark"] {
  --color-primary: #93c5fd;
  --color-primary-foreground: #172554;
  --color-ring: #93c5fd;
}
```

- Use the `--color-` prefix. `--primary`, as in shadcn/ui themes, has no effect.
- Change each color together with its `-foreground` partner, which is the text on it. Aim for a contrast of at least 4.5:1.
- `theme.css` sets most tokens again for dark mode, so a token you change needs a dark value too.
- In `destructive`, `success`, `warning` and `info`, the plain token is a pale tint and `-foreground` is the strong color.

## Dark mode

Dark colors apply under `[data-theme="dark"]`, usually on `<html>`. If the app switches themes with a `dark` class instead, set the attribute in the same place as the class. For the app's own `dark:` utilities to follow the attribute, add:

```css
@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));
```

## One instance

Pass `class` (`className` in React). Butter UI doesn't merge conflicting Tailwind classes, so mark a class that replaces one of the component's own as important: `bg-sky-600!`. Spacing and width classes that don't conflict need no `!`.

If the same override shows up in several places, wrap the component in one of the app's own.

## Every instance of a part

Each part has a `data-slot` on its root, and mirrors its look and state in `data-variant`, `data-size`, `data-orientation`, `data-state` and flags such as `data-disabled` (present when true). The "Data attributes" table on each component page lists them. Put the rule outside any cascade layer so it wins over the components' Tailwind classes:

```css
[data-slot="button"][data-variant="outline"] {
  border-style: dashed;
}
```

In markup, Tailwind variants reach them too: `**:data-[slot=button]:rounded-full` on a parent. Don't style with other `data-*` attributes, such as `data-dialog-trigger`: they are internal and can change.

## Check it

Look at the changed components in light and dark, with hover and keyboard focus. Outline buttons use `accent` on hover, and focus rings use `ring`.
