---
title: File Tree
description: "Files and folders, such as the ones an agent changed."
---

The files are data: one with `children` is a folder. `change` marks a file as `added`, `modified`, `deleted` or `renamed`. Bind the `selected` model to follow the file that's picked, and `expanded` for the open folders.

::example{name="file-tree/usage"}

Files and folders, such as the ones an agent changed. Clicking a folder opens or closes it (the `expanded` model), and clicking a file selects it (the `selected` model). It's a Tree, so it has the same keyboard control.

## Import

:::frameworks

**React**

```ts
import { FileTree } from "@butterui/react";
```

**Vue**

```ts
import { FileTree } from "@butterui/vue";
```

**Svelte**

```ts
import { FileTree } from "@butterui/svelte";
```

**Solid**

```ts
import { FileTree } from "@butterui/solid";
```

**Qwik**

```ts
import { FileTree } from "@butterui/qwik";
```

**Angular**

```ts
import { FileTree } from "@butterui/angular";
```

**Astro**

```ts
import { FileTree } from "@butterui/astro";
```

:::

## Code

:::frameworks

**React**

```tsx
import { FileTree } from "@butterui/react";

const files = [
  {
    id: "src",
    label: "src",
    children: [
      {
        id: "src/routes",
        label: "routes",
        children: [
          { id: "src/routes/index.ts", label: "index.ts", change: "modified" },
          { id: "src/routes/search.ts", label: "search.ts", change: "added" },
        ],
      },
      { id: "src/legacy.ts", label: "legacy.ts", change: "deleted" },
      { id: "src/server.ts", label: "server.ts" },
    ],
  },
  { id: "package.json", label: "package.json" },
];

export function Example() {
  return (
    <FileTree
      files={files}
      defaultExpanded={["src", "src/routes"]}
      defaultSelected="src/routes/search.ts"
      className="max-w-xs"
    />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { FileTree } from "@butterui/vue";

const files = [
  {
    id: "src",
    label: "src",
    children: [
      {
        id: "src/routes",
        label: "routes",
        children: [
          { id: "src/routes/index.ts", label: "index.ts", change: "modified" },
          { id: "src/routes/search.ts", label: "search.ts", change: "added" },
        ],
      },
      { id: "src/legacy.ts", label: "legacy.ts", change: "deleted" },
      { id: "src/server.ts", label: "server.ts" },
    ],
  },
  { id: "package.json", label: "package.json" },
];
</script>

<template>
  <FileTree
    :files="files"
    :defaultExpanded="['src', 'src/routes']"
    defaultSelected="src/routes/search.ts"
    class="max-w-xs"
  />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { FileTree } from "@butterui/svelte";

  const files = [
    {
      id: "src",
      label: "src",
      children: [
        {
          id: "src/routes",
          label: "routes",
          children: [
            { id: "src/routes/index.ts", label: "index.ts", change: "modified" },
            { id: "src/routes/search.ts", label: "search.ts", change: "added" },
          ],
        },
        { id: "src/legacy.ts", label: "legacy.ts", change: "deleted" },
        { id: "src/server.ts", label: "server.ts" },
      ],
    },
    { id: "package.json", label: "package.json" },
  ];
</script>

<FileTree
  files={files}
  defaultExpanded={["src", "src/routes"]}
  defaultSelected="src/routes/search.ts"
  class="max-w-xs"
/>
```

**Solid**

```tsx
import { FileTree } from "@butterui/solid";

const files = [
  {
    id: "src",
    label: "src",
    children: [
      {
        id: "src/routes",
        label: "routes",
        children: [
          { id: "src/routes/index.ts", label: "index.ts", change: "modified" },
          { id: "src/routes/search.ts", label: "search.ts", change: "added" },
        ],
      },
      { id: "src/legacy.ts", label: "legacy.ts", change: "deleted" },
      { id: "src/server.ts", label: "server.ts" },
    ],
  },
  { id: "package.json", label: "package.json" },
];

export function Example() {
  return (
    <FileTree
      files={files}
      defaultExpanded={["src", "src/routes"]}
      defaultSelected="src/routes/search.ts"
      class="max-w-xs"
    />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { FileTree } from "@butterui/qwik";

const files = [
  {
    id: "src",
    label: "src",
    children: [
      {
        id: "src/routes",
        label: "routes",
        children: [
          { id: "src/routes/index.ts", label: "index.ts", change: "modified" },
          { id: "src/routes/search.ts", label: "search.ts", change: "added" },
        ],
      },
      { id: "src/legacy.ts", label: "legacy.ts", change: "deleted" },
      { id: "src/server.ts", label: "server.ts" },
    ],
  },
  { id: "package.json", label: "package.json" },
];

export const Example = component$(() => {
  return (
    <FileTree
      files={files}
      defaultExpanded={["src", "src/routes"]}
      defaultSelected="src/routes/search.ts"
      class="max-w-xs"
    />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { FileTree } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [FileTree],
  template: `
    <uf-file-tree
      [files]="files"
      [defaultExpanded]="['src', 'src/routes']"
      defaultSelected="src/routes/search.ts"
      class="max-w-xs"
    />
  `,
})
export class Example {
  protected readonly files = [
    {
      id: "src",
      label: "src",
      children: [
        {
          id: "src/routes",
          label: "routes",
          children: [
            { id: "src/routes/index.ts", label: "index.ts", change: "modified" },
            { id: "src/routes/search.ts", label: "search.ts", change: "added" },
          ],
        },
        { id: "src/legacy.ts", label: "legacy.ts", change: "deleted" },
        { id: "src/server.ts", label: "server.ts" },
      ],
    },
    { id: "package.json", label: "package.json" },
  ];
}
```

**Astro**

```astro
---
import { FileTree } from "@butterui/astro";

const files = [
  {
    id: "src",
    label: "src",
    children: [
      {
        id: "src/routes",
        label: "routes",
        children: [
          { id: "src/routes/index.ts", label: "index.ts", change: "modified" },
          { id: "src/routes/search.ts", label: "search.ts", change: "added" },
        ],
      },
      { id: "src/legacy.ts", label: "legacy.ts", change: "deleted" },
      { id: "src/server.ts", label: "server.ts" },
    ],
  },
  { id: "package.json", label: "package.json" },
];
---

<FileTree
  files={files}
  defaultExpanded={["src", "src/routes"]}
  defaultSelected="src/routes/search.ts"
  class="max-w-xs"
/>
```

:::

It's a [Tree](/docs/components/tree/) with `selectable` set, so it has the same keyboard control. In Astro, it dispatches `selectedchange` with `{ selected }` and `expandedchange` with `{ expanded }` in the event's `detail`.

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island.
:::

## Styling

Each part has a `data-slot` and data attributes for its variant, size and state, listed in the API reference below. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="file-tree"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `files` * | `FileTreeNode[]` | — | The files and folders. |
| `label` | `string` | `"Files"` | The tree's accessible name. |
| `defaultExpanded` | `string[]` | `[]` | The ids of the folders open at first, when the `expanded` model isn't bound. |
| `defaultSelected` | `string` | `""` | The id of the file selected at first, when the `selected` model isn't bound. |

\* Required.

### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `expanded` | `string[]` | `onExpandedChange` | The ids of the open folders. |
| `selected` | `string` | `onSelectedChange` | The id of the selected file. |

Takes no children.

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"file-tree"` | Names the part, on its root element. |

Angular selector: `<uf-file-tree>`

### Types

```ts
export interface FileTreeNode {
  /** Unique in the tree, such as the path. */
  id: string;
  /** The file's or folder's name. */
  label: string;
  /** What's inside: makes it a folder. */
  children?: FileTreeNode[];
  /** How the file changed, shown as a coloured letter. */
  change?: FileChange;
}

export type FileChange = "added" | "modified" | "deleted" | "renamed";
```
