---
title: Table
description: "A data table rendered from column and row data, with optional sorting."
---

## Usage

Mark a column `sortable` to let users sort by it. Each click cycles ascending, descending and back to the original order. Numeric values (currency and percent signs stripped) sort as numbers.

::example{name="table/usage"}

## Sizes

`size` sets the cell padding and text size: `xs`, `sm`, `default`, `lg` or `xl`.

::example{name="table/sizes"}

A data table. Its rows and cells are rendered from `columns` and `rows`, since a table's sections can't hold slotted content (the HTML parser moves it). Customize a cell with the `cell` slot, a head with `head`, and add a footer row with `footer`. Sortable columns sort the rows here, numerically when both values are plain numbers (currency and percent signs stripped), alphabetically otherwise, and emit `sort`. The sort icon follows the head's `aria-sort`.

## Import

:::frameworks

**React**

```ts
import { Table } from "@butterui/react";
```

**Vue**

```ts
import { Table } from "@butterui/vue";
```

**Svelte**

```ts
import { Table } from "@butterui/svelte";
```

**Solid**

```ts
import { Table } from "@butterui/solid";
```

**Qwik**

```ts
import { Table } from "@butterui/qwik";
```

**Angular**

```ts
import { Table } from "@butterui/angular";
```

**Astro**

```ts
import { Table } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Table } from "@butterui/react";

const columns = [
  { key: "invoice", label: "Invoice" },
  { key: "status", label: "Status", sortable: true },
  { key: "amount", label: "Amount", sortable: true, class: "text-right" },
];

const rows = [
  { invoice: "INV001", status: "Paid", amount: "$250.00" },
  { invoice: "INV002", status: "Pending", amount: "$150.00" },
  { invoice: "INV003", status: "Unpaid", amount: "$350.00" },
];

export function Example() {
  return (
    <Table columns={columns} rows={rows} rowKey="invoice" caption="Recent invoices" />
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Table } from "@butterui/vue";

const columns = [
  { key: "invoice", label: "Invoice" },
  { key: "status", label: "Status", sortable: true },
  { key: "amount", label: "Amount", sortable: true, class: "text-right" },
];
const rows = [
  { invoice: "INV001", status: "Paid", amount: "$250.00" },
  { invoice: "INV002", status: "Pending", amount: "$150.00" },
  { invoice: "INV003", status: "Unpaid", amount: "$350.00" },
];
</script>

<template>
  <Table
    :columns="columns"
    :rows="rows"
    rowKey="invoice"
    caption="Recent invoices"
  />
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Table } from "@butterui/svelte";

  const columns = [
    { key: "invoice", label: "Invoice" },
    { key: "status", label: "Status", sortable: true },
    { key: "amount", label: "Amount", sortable: true, class: "text-right" },
  ];
  const rows = [
    { invoice: "INV001", status: "Paid", amount: "$250.00" },
    { invoice: "INV002", status: "Pending", amount: "$150.00" },
    { invoice: "INV003", status: "Unpaid", amount: "$350.00" },
  ];
</script>

<Table columns={columns} rows={rows} rowKey="invoice" caption="Recent invoices" />
```

**Solid**

```tsx
import { Table } from "@butterui/solid";

const columns = [
  { key: "invoice", label: "Invoice" },
  { key: "status", label: "Status", sortable: true },
  { key: "amount", label: "Amount", sortable: true, class: "text-right" },
];

const rows = [
  { invoice: "INV001", status: "Paid", amount: "$250.00" },
  { invoice: "INV002", status: "Pending", amount: "$150.00" },
  { invoice: "INV003", status: "Unpaid", amount: "$350.00" },
];

export function Example() {
  return (
    <Table columns={columns} rows={rows} rowKey="invoice" caption="Recent invoices" />
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Table } from "@butterui/qwik";

const columns = [
  { key: "invoice", label: "Invoice" },
  { key: "status", label: "Status", sortable: true },
  { key: "amount", label: "Amount", sortable: true, class: "text-right" },
];

const rows = [
  { invoice: "INV001", status: "Paid", amount: "$250.00" },
  { invoice: "INV002", status: "Pending", amount: "$150.00" },
  { invoice: "INV003", status: "Unpaid", amount: "$350.00" },
];

export const Example = component$(() => {
  return (
    <Table columns={columns} rows={rows} rowKey="invoice" caption="Recent invoices" />
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Table } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Table],
  template: `
    <uf-table
      [columns]="columns"
      [rows]="rows"
      rowKey="invoice"
      caption="Recent invoices"
    />
  `,
})
export class Example {
  protected readonly columns = [
    { key: "invoice", label: "Invoice" },
    { key: "status", label: "Status", sortable: true },
    { key: "amount", label: "Amount", sortable: true, class: "text-right" },
  ];
  protected readonly rows = [
    { invoice: "INV001", status: "Paid", amount: "$250.00" },
    { invoice: "INV002", status: "Pending", amount: "$150.00" },
    { invoice: "INV003", status: "Unpaid", amount: "$350.00" },
  ];
}
```

**Astro**

```astro
---
import { Table } from "@butterui/astro";

const columns = [
  { key: "invoice", label: "Invoice" },
  { key: "status", label: "Status", sortable: true },
  { key: "amount", label: "Amount", sortable: true, class: "text-right" },
];

const rows = [
  { invoice: "INV001", status: "Paid", amount: "$250.00" },
  { invoice: "INV002", status: "Pending", amount: "$150.00" },
  { invoice: "INV003", status: "Unpaid", amount: "$350.00" },
];
---

<Table columns={columns} rows={rows} rowKey="invoice" caption="Recent invoices" />
```

:::

## Sizes code

:::frameworks

**React**

```tsx
import { Table } from "@butterui/react";

const columns = [
  { key: "name", label: "Name" },
  { key: "role", label: "Role" },
];

const rows = [
  { name: "Ada", role: "Engineer" },
  { name: "Grace", role: "Admiral" },
];

export function Example() {
  return (
    <div className="flex w-full flex-col gap-6">
      <Table columns={columns} rows={rows} size="xs" />
      <Table columns={columns} rows={rows} size="default" />
      <Table columns={columns} rows={rows} size="xl" />
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Table } from "@butterui/vue";

const columns = [
  { key: "name", label: "Name" },
  { key: "role", label: "Role" },
];
const rows = [
  { name: "Ada", role: "Engineer" },
  { name: "Grace", role: "Admiral" },
];
</script>

<template>
  <div class="flex w-full flex-col gap-6">
    <Table :columns="columns" :rows="rows" size="xs" />
    <Table :columns="columns" :rows="rows" size="default" />
    <Table :columns="columns" :rows="rows" size="xl" />
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Table } from "@butterui/svelte";

  const columns = [
    { key: "name", label: "Name" },
    { key: "role", label: "Role" },
  ];
  const rows = [
    { name: "Ada", role: "Engineer" },
    { name: "Grace", role: "Admiral" },
  ];
</script>

<div class="flex w-full flex-col gap-6">
  <Table columns={columns} rows={rows} size="xs" />
  <Table columns={columns} rows={rows} size="default" />
  <Table columns={columns} rows={rows} size="xl" />
</div>
```

**Solid**

```tsx
import { Table } from "@butterui/solid";

const columns = [
  { key: "name", label: "Name" },
  { key: "role", label: "Role" },
];

const rows = [
  { name: "Ada", role: "Engineer" },
  { name: "Grace", role: "Admiral" },
];

export function Example() {
  return (
    <div class="flex w-full flex-col gap-6">
      <Table columns={columns} rows={rows} size="xs" />
      <Table columns={columns} rows={rows} size="default" />
      <Table columns={columns} rows={rows} size="xl" />
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Table } from "@butterui/qwik";

const columns = [
  { key: "name", label: "Name" },
  { key: "role", label: "Role" },
];

const rows = [
  { name: "Ada", role: "Engineer" },
  { name: "Grace", role: "Admiral" },
];

export const Example = component$(() => {
  return (
    <div class="flex w-full flex-col gap-6">
      <Table columns={columns} rows={rows} size="xs" />
      <Table columns={columns} rows={rows} size="default" />
      <Table columns={columns} rows={rows} size="xl" />
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Table } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Table],
  template: `
    <div class="flex w-full flex-col gap-6">
      <uf-table [columns]="columns" [rows]="rows" size="xs" />
      <uf-table [columns]="columns" [rows]="rows" size="default" />
      <uf-table [columns]="columns" [rows]="rows" size="xl" />
    </div>
  `,
})
export class Example {
  protected readonly columns = [
    { key: "name", label: "Name" },
    { key: "role", label: "Role" },
  ];
  protected readonly rows = [
    { name: "Ada", role: "Engineer" },
    { name: "Grace", role: "Admiral" },
  ];
}
```

**Astro**

```astro
---
import { Table } from "@butterui/astro";

const columns = [
  { key: "name", label: "Name" },
  { key: "role", label: "Role" },
];

const rows = [
  { name: "Ada", role: "Engineer" },
  { name: "Grace", role: "Admiral" },
];
---

<div class="flex w-full flex-col gap-6">
  <Table columns={columns} rows={rows} size="xs" />
  <Table columns={columns} rows={rows} size="default" />
  <Table columns={columns} rows={rows} size="xl" />
</div>
```

:::

Customize cells with the `cell` slot (`{ row, column, value }`), heads with `head` (`{ column }`), and add a footer row with `footer` (`{ columns }`). In React and Solid these are the `renderCell`, `renderHead` and `renderFooter` props. See [slots](/docs/framework-conventions/#slots).

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island. Its events are DOM events on the component's root element, such as `addEventListener("sort", …)`.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-size`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="table"][data-size="sm"] {
  /* your styles */
}
```

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` * | `TableColumn[]` | — | The columns to show, in order. |
| `rows` * | `T[]` | — | The data, one object per row. |
| `rowKey` | `string` | — | The row field that identifies a row, for keyed updates. Defaults to the row's index. |
| `caption` | `string` | — | A caption shown below the table. |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Cell padding and text size. |

\* Required.

### Events

| Event | React / Solid prop | Payload | Description |
| --- | --- | --- | --- |
| `sort` | `onSort` | `TableSort \| null` | Fires after a sort button is clicked, with the sorted column and direction, or `null` when the rows go back to their original order. |

### Slots

| Slot | React / Solid prop | Slot props | Description |
| --- | --- | --- | --- |
| `cell` | `renderCell` | `{ row: T; column: TableColumn; value: unknown }` | Replaces a body cell's content. |
| `head` | `renderHead` | `{ column: TableColumn }` | Replaces a column head's content. |
| `footer` | `renderFooter` | `{ columns: TableColumn[] }` | The content of a footer cell that spans every column. |

### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"table"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |

Angular selector: `<uf-table>`

### Types

```ts
export interface TableColumn {
  /** The row field this column shows. */
  key: string;
  label: string;
  /** Renders a sort button in the head. Clicking it cycles ascending, descending and back to the original order. */
  sortable?: boolean;
  /** Classes for the column's head and cells. */
  class?: string;
}

export interface TableSort {
  column: string;
  direction: SortDirection;
}

export type SortDirection = "ascending" | "descending";
```
