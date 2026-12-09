<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { cellText, cellValue, compareCells } from "./sort";

  export type SortDirection = "ascending" | "descending";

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

  export interface TableProps<T> {
    columns: TableColumn[];
    rows: T[];
    /** The row field that identifies a row, for keyed updates. Defaults to the row's index. */
    rowKey?: string;
    caption?: string;
  }

  const sortIcon = "size-3.5";
</script>

<script lang="ts" generics="T">
  import type { Snippet } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    | "columns"
    | "rows"
    | "rowKey"
    | "caption"
    | "onsort"
    | "cell"
    | "head"
    | "footer"
    | "children"
    | "class"
    | "style"
    | "ref"
  > &
    TableProps<T> & {
      onsort?: (sort: TableSort) => void;
      cell?: Snippet<[{ row: T; column: TableColumn; value: unknown }]>;
      head?: Snippet<[{ column: TableColumn }]>;
      footer?: Snippet<[{ columns: TableColumn[] }]>;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    columns,
    rows,
    rowKey,
    caption,
    onsort,
    cell,
    head,
    footer,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  let sort = $state.raw<TableSort | null>(null);

  const sortedRows = $derived.by(() => {
    const current = sort;
    const indexed = rows.map((row, index) => ({
      row,
      key: rowKey ? String(cellValue(row, rowKey)) : String(index),
    }));
    if (!current) return indexed;
    const factor = current.direction === "ascending" ? 1 : -1;
    return [...indexed].sort(
      (a, b) =>
        compareCells(cellValue(a.row, current.column), cellValue(b.row, current.column)) * factor,
    );
  });

  function toggleSort(column: string) {
    const current = sort;
    const direction: SortDirection =
      current?.column === column && current.direction === "ascending" ? "descending" : "ascending";
    sort = { column, direction };
    onsort?.({ column, direction });
  }
</script>

<div class={["relative w-full overflow-auto", className]} {style} bind:this={ref} {...attributes}>
  <table class="w-full caption-bottom text-sm">
    {#if caption}
      <caption class="mt-4 text-sm text-muted-foreground">{caption}</caption>
    {/if}<thead class="[&amp;_tr]:border-b">
      <tr class="border-b transition-colors hover:bg-muted/50">
        {#each columns as column (column.key)}
          <th
            class={["h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0", column.class]}
            aria-sort={sort?.column === column.key ? sort.direction : undefined}
          >
            {#if column.sortable}
              <button
                type="button"
                class="inline-flex items-center gap-1.5 rounded-md transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                onclick={() => toggleSort(column.key)}
              >
                {#if head}{@render head({ column })}{:else}{column.label}{/if}{#if sort?.column !== column.key}
                  <svg
                    class="size-3.5 opacity-50"
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="m7 15 5 5 5-5" /><path d="m7 9 5-5 5 5" />
                  </svg>
                {:else if sort.direction === "ascending"}
                  <svg
                    class={sortIcon}
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="m5 12 7-7 7 7" /><path d="M12 19V5" />
                  </svg>
                {:else}
                  <svg
                    class={sortIcon}
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M12 5v14" /><path d="m19 12-7 7-7-7" />
                  </svg>
                {/if}
              </button>
            {:else}
              {#if head}{@render head({ column })}{:else}{column.label}{/if}
            {/if}
          </th>
        {/each}
      </tr>
    </thead
    ><tbody class="[&amp;_tr:last-child]:border-0">
      {#each sortedRows as entry (entry.key)}
        <tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
          {#each columns as column (column.key)}
            <td class={["p-4 align-middle [&:has([role=checkbox])]:pr-0", column.class]}>
              {#if cell}{@render cell({ row: entry.row, column, value: cellValue(entry.row, column.key) })}{:else}{cellText(cellValue(entry.row, column.key))}{/if}
            </td>
          {/each}
        </tr>
      {/each}
    </tbody
    >{#if footer}
      <tfoot class="border-t bg-muted/50 font-medium [&amp;>tr]:last:border-b-0">
        <tr>
          <td class="p-4 align-middle" colspan={columns.length}>{@render footer?.({ columns })}</td>
        </tr>
      </tfoot>
    {/if}
  </table>
</div>
