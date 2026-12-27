---
title: Tree
description: "A keyboard-navigable tree view of nested items, such as a file browser."
---

Nodes are data; a node with `children` is a branch and one with `href` is a link. Every `id` must be unique. Up and Down move between visible items, Right opens a branch or steps into it, Left closes it or steps out, and Enter or Space toggles a branch or follows a link.

::example{name="tree/usage"}

A tree view of `nodes` (the `expanded` model holds the open branches' ids). Its items are data rather than child components, since a tree item must be the tree's or group's own child. Clicking a branch toggles it; Up and Down move between visible items, Right opens a branch or enters it, Left closes it or goes to its parent (both follow right-to-left text), Home and End go to the ends, and Enter or Space toggles a branch or follows a link. Customize an item's content with the `node` slot.

One level of a Tree: the tree itself at level 1, a group of a branch's children below.

## Import

:::frameworks

**React**

```ts
import { Tree, TreeBranch } from "@butterui/react";
```

**Vue**

```ts
import { Tree, TreeBranch } from "@butterui/vue";
```

**Svelte**

```ts
import { Tree, TreeBranch } from "@butterui/svelte";
```

**Solid**

```ts
import { Tree, TreeBranch } from "@butterui/solid";
```

**Qwik**

```ts
import { Tree, TreeBranch } from "@butterui/qwik";
```

**Angular**

```ts
import { Tree, TreeBranch } from "@butterui/angular";
```

**Astro**

```ts
import { Tree, TreeBranch } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { Tree } from "@butterui/react";

const nodes = [
  {
    id: "src",
    label: "src",
    children: [
      { id: "components", label: "components", children: [{ id: "button", label: "Button.tsx" }] },
      { id: "main", label: "main.ts" },
    ],
  },
  { id: "readme", label: "README.md", href: "/readme" },
];

export function Example() {
  return (
    <Tree nodes={nodes} label="Files" defaultExpanded={["src"]} />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Tree } from "@butterui/vue";

const nodes = [
  {
    id: "src",
    label: "src",
    children: [
      { id: "components", label: "components", children: [{ id: "button", label: "Button.tsx" }] },
      { id: "main", label: "main.ts" },
    ],
  },
  { id: "readme", label: "README.md", href: "/readme" },
];
</script>

<template>
  <Tree :nodes="nodes" label="Files" :defaultExpanded="['src']" />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Tree } from "@butterui/svelte";

  const nodes = [
    {
      id: "src",
      label: "src",
      children: [
        { id: "components", label: "components", children: [{ id: "button", label: "Button.tsx" }] },
        { id: "main", label: "main.ts" },
      ],
    },
    { id: "readme", label: "README.md", href: "/readme" },
  ];
</script>

<Tree nodes={nodes} label="Files" defaultExpanded={["src"]} />
```

**Solid**

```tsx
import { Tree } from "@butterui/solid";

const nodes = [
  {
    id: "src",
    label: "src",
    children: [
      { id: "components", label: "components", children: [{ id: "button", label: "Button.tsx" }] },
      { id: "main", label: "main.ts" },
    ],
  },
  { id: "readme", label: "README.md", href: "/readme" },
];

export function Example() {
  return (
    <Tree nodes={nodes} label="Files" defaultExpanded={["src"]} />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Tree } from "@butterui/qwik";

const nodes = [
  {
    id: "src",
    label: "src",
    children: [
      { id: "components", label: "components", children: [{ id: "button", label: "Button.tsx" }] },
      { id: "main", label: "main.ts" },
    ],
  },
  { id: "readme", label: "README.md", href: "/readme" },
];

export const Example = component$(() => {
  return (
    <Tree nodes={nodes} label="Files" defaultExpanded={["src"]} />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Tree } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Tree],
  template: `
    <uf-tree [nodes]="nodes" label="Files" [defaultExpanded]="['src']" />
  `,
})
export class Example {
  protected readonly nodes = [
    {
      id: "src",
      label: "src",
      children: [
        { id: "components", label: "components", children: [{ id: "button", label: "Button.tsx" }] },
        { id: "main", label: "main.ts" },
      ],
    },
    { id: "readme", label: "README.md", href: "/readme" },
  ];
}
```

**Astro**

```astro
---
import { Tree } from "@butterui/astro";

const nodes = [
  {
    id: "src",
    label: "src",
    children: [
      { id: "components", label: "components", children: [{ id: "button", label: "Button.tsx" }] },
      { id: "main", label: "main.ts" },
    ],
  },
  { id: "readme", label: "README.md", href: "/readme" },
];
---

<Tree nodes={nodes} label="Files" defaultExpanded={["src"]} />
```

:::

Customize a row with the `node` slot, which receives `{ node, open }` (the `renderNode` prop in React and Solid). `TreeBranch` is the level the Tree renders for each set of children; you don't use it directly.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot` and data attributes for its variant, size and state, listed in the API reference below. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="tree"] {
  /* your styles */
}
```

## API reference

### Tree

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` * | `TreeNodeData[]` | — | The tree's top-level nodes. |
| `label` | `string` | `"Tree navigation"` | The tree's accessible name. |
| `defaultExpanded` | `string[]` | `[]` | The branches open at first, when the `expanded` model isn't bound. |
| `selectable` | `boolean` | `false` | Lets a click, Enter or Space pick an item without children (the `selected` model). |
| `defaultSelected` | `string` | `""` | The id of the item selected at first, when the `selected` model isn't bound. |

\* Required.

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `expanded` | `string[]` | `onExpandedChange` | The ids of the open branches. |
| `selected` | `string` | `onSelectedChange` | The id of the selected item. |

#### Slots

| Slot | React / Solid prop | Slot props | Description |
| --- | --- | --- | --- |
| `node` | `renderNode` | `{ node: TreeNodeData; open: boolean }` | Replaces a node's row content. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"tree"` | Names the part, on its root element. |

Inside it:

- `[data-slot="tree-item"]`: Each node. A branch carries `data-state` (`open` or `closed`).
- `[data-slot="tree-row"]`: A node's row.

Angular selector: `<uf-tree>`

### TreeBranch

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` * | `TreeNodeData[]` | — | The nodes to show at this level. |
| `level` * | `number` | — | 1 for the tree's top level. |
| `label` | `string` | — | The tree's accessible name, at the top level. |

\* Required.

#### Slots

| Slot | React / Solid prop | Slot props | Description |
| --- | --- | --- | --- |
| `node` | `renderNode` | `{ node: TreeNodeData; open: boolean }` | Replaces a node's row content. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"tree-root"` | Names the part, on its root element. |

Angular selector: `<uf-tree-branch>`

### Types

```ts
export interface TreeNodeData {
  /** Unique within the tree. */
  id: string;
  label: string;
  children?: TreeNodeData[];
  /** Renders a leaf as a link. */
  href?: string;
}
```
