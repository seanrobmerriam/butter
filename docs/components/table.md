---
title: Table
description: "A data table rendered from column and row data, with optional sorting."
---

Mark a column `sortable` to let users sort by it. Numeric values (currency and percent signs stripped) sort as numbers.

::example{name="table/usage"}

A data table. Its rows and cells are rendered from `columns` and `rows`, since a table's sections can't hold slotted content (the HTML parser moves it). Customize a cell with the `cell` slot, a head with `head`, and add a footer row with `footer`. Sortable columns sort the rows here, numerically when both values are plain numbers (currency and percent signs stripped), alphabetically otherwise, and emit `sort`.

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

## Code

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

Customize cells with the `cell` slot (`{ row, column, value }`), heads with `head` (`{ column }`), and add a footer row with `footer` (`{ columns }`). In React and Solid these are the `renderCell`, `renderHead` and `renderFooter` props. See [slots](/docs/framework-conventions/#slots).

:::note
The Astro version renders this component's initial state as static markup and ships no client script. For interactivity in an Astro page, render another framework's version as an island; see [Astro](/docs/framework-conventions/#astro).
:::

## API reference

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` * | `TableColumn[]` | — | The columns to show, in order. |
| `rows` * | `T[]` | — | The data, one object per row. |
| `rowKey` | `string` | — | The row field that identifies a row, for keyed updates. Defaults to the row's index. |
| `caption` | `string` | — | A caption shown below the table. |

\* Required.

### Events

| Event | React / Solid prop | Payload | Description |
| --- | --- | --- | --- |
| `sort` | `onSort` | `TableSort` | Fires with the sorted column and direction after a sort button is clicked. |

### Slots

| Slot | React / Solid prop | Slot props | Description |
| --- | --- | --- | --- |
| `cell` | `renderCell` | `{ row: T; column: TableColumn; value: unknown }` | Replaces a body cell's content. |
| `head` | `renderHead` | `{ column: TableColumn }` | Replaces a column head's content. |
| `footer` | `renderFooter` | `{ columns: TableColumn[] }` | The content of a footer cell that spans every column. |

Angular selector: `<uf-table>`

### Types

```ts
export interface TableColumn {
  /** The row field this column shows. */
  key: string;
  label: string;
  /** Renders a sort button in the head; clicking cycles ascending/descending. */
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
