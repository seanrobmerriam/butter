<script setup lang="ts" generic="T">
import { cellText, cellValue, compareCells } from "./sort";
import { computed, shallowRef } from "vue";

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

const { columns, rows, rowKey = undefined, caption = undefined } = defineProps<TableProps<T>>();
const emit = defineEmits<{ sort: [sort: TableSort] }>();
const slots = defineSlots<{
  cell?(props: { row: T; column: TableColumn; value: unknown }): unknown;
  head?(props: { column: TableColumn }): unknown;
  footer?(props: { columns: TableColumn[] }): unknown;
}>();

const sort = shallowRef<TableSort | null>(null);

const sortedRows = computed(() => {
  const current = sort.value;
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
  const current = sort.value;
  const direction: SortDirection =
    current?.column === column && current.direction === "ascending" ? "descending" : "ascending";
  sort.value = { column, direction };
  emit("sort", { column, direction });
}
</script>

<template>
  <div class="relative w-full overflow-auto">
    <table class="w-full caption-bottom text-sm">
      <caption v-if="caption" class="mt-4 text-sm text-muted-foreground">{{ caption }}</caption>
      <thead class="[&amp;_tr]:border-b">
        <tr class="border-b transition-colors hover:bg-muted/50">
          <th
            v-for="column in columns"
            :key="column.key"
            class="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0"
            :class="column.class"
            :aria-sort="sort?.column === column.key ? sort.direction : undefined"
          >
            <button
              v-if="column.sortable"
              type="button"
              class="inline-flex items-center gap-1.5 rounded-md transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              @click="toggleSort(column.key)"
            >
              <slot name="head" :column="column">{{ column.label }}</slot>
              <svg
                v-if="sort?.column !== column.key"
                class="size-3.5 opacity-50"
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="m7 15 5 5 5-5" />
                <path d="m7 9 5-5 5 5" />
              </svg>
              <svg
                v-else-if="sort.direction === 'ascending'"
                :class="sortIcon"
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="m5 12 7-7 7 7" />
                <path d="M12 19V5" />
              </svg>
              <svg
                v-else
                :class="sortIcon"
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </button>
            <template v-else>
              <slot name="head" :column="column">{{ column.label }}</slot>
            </template>
          </th>
        </tr>
      </thead>
      <tbody class="[&amp;_tr:last-child]:border-0">
        <tr
          v-for="entry in sortedRows"
          :key="entry.key"
          class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted"
        >
          <td
            v-for="column in columns"
            :key="column.key"
            class="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0"
            :class="column.class"
          >
            <slot
              name="cell"
              :row="entry.row"
              :column="column"
              :value="cellValue(entry.row, column.key)"
            >{{ cellText(cellValue(entry.row, column.key)) }}</slot>
          </td>
        </tr>
      </tbody>
      <tfoot
        v-if="slots.footer"
        class="border-t bg-muted/50 font-medium [&amp;>tr]:last:border-b-0"
      >
        <tr>
          <td class="p-4 align-middle" :colspan="columns.length">
            <slot name="footer" :columns="columns" />
          </td>
        </tr>
      </tfoot>
    </table>
  </div>
</template>
