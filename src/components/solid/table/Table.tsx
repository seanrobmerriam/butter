import { KeyedFor } from "../_unframework/KeyedFor";
import { cx } from "../_unframework/cx";
import { cellText, cellValue, compareCells } from "./sort";
import {
  type ComponentProps,
  type JSX,
  Match,
  Show,
  Switch,
  createMemo,
  createSignal,
  splitProps,
} from "solid-js";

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

export interface TableEvents {
  onSort?: (sort: TableSort) => void;
}

export interface TableSlots<T> {
  cell?: (props: { row: T; column: TableColumn; value: unknown }) => JSX.Element;
  head?: (props: { column: TableColumn }) => JSX.Element;
  footer?: (props: { columns: TableColumn[] }) => JSX.Element;
}

const sortIcon = "size-3.5";

export default function Table<T>(
  props: TableProps<T> &
    TableEvents &
    TableSlots<T> &
    Omit<
      ComponentProps<"div">,
      "columns" | "rows" | "rowKey" | "caption" | "cell" | "head" | "footer" | "style"
    > & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, [
    "columns",
    "rows",
    "rowKey",
    "caption",
    "onSort",
    "cell",
    "head",
    "footer",
    "class",
  ]);

  const [sort, setSort] = createSignal<TableSort | null>(null);
  const sortedRows = createMemo(() => {
    const current = sort();
    const indexed = props.rows.map((row, index) => ({
      row,
      key: props.rowKey ? String(cellValue(row, props.rowKey)) : String(index),
    }));
    if (!current) return indexed;
    const factor = current.direction === "ascending" ? 1 : -1;
    return [...indexed].sort(
      (a, b) =>
        compareCells(cellValue(a.row, current.column), cellValue(b.row, current.column)) * factor,
    );
  });

  function toggleSort(column: string) {
    const current = sort();
    const direction: SortDirection =
      current?.column === column && current.direction === "ascending" ? "descending" : "ascending";
    setSort({ column, direction });
    props.onSort?.({ column, direction });
  }

  return (
    <div
      class={
        props.class
          ? `relative w-full overflow-auto ${props.class}`
          : "relative w-full overflow-auto"
      }
      {...others}
    >
      <table class="w-full caption-bottom text-sm">
        <Show when={props.caption}>
          {(caption) => <caption class="mt-4 text-sm text-muted-foreground">{caption()}</caption>}
        </Show>
        <thead class={"[&_tr]:border-b"}>
          <tr class="border-b transition-colors hover:bg-muted/50">
            <KeyedFor each={props.columns} by={(column) => column.key}>
              {(column) => (
                <th
                  class={cx(
                    "h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",
                    column.value.class,
                  )}
                  aria-sort={sort()?.column === column.value.key ? sort()!.direction : undefined}
                >
                  <Switch>
                    <Match when={column.value.sortable ? { column: column.value } : undefined}>
                      {(narrowed) => (
                        <button
                          type="button"
                          class="inline-flex items-center gap-1.5 rounded-md transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          onClick={() => toggleSort(narrowed().column.key)}
                        >
                          {props.head?.({ column: narrowed().column }) ?? narrowed().column.label}
                          <Switch
                            fallback={
                              <svg
                                class={cx(sortIcon)}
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
                            }
                          >
                            <Match when={sort()?.column !== narrowed().column.key}>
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
                                <path d="m7 15 5 5 5-5" />
                                <path d="m7 9 5-5 5 5" />
                              </svg>
                            </Match>
                            <Match when={sort().direction === "ascending"}>
                              <svg
                                class={cx(sortIcon)}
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
                            </Match>
                          </Switch>
                        </button>
                      )}
                    </Match>
                    <Match when={column.value.sortable ? undefined : { column: column.value }}>
                      {(narrowed) =>
                        props.head?.({ column: narrowed().column }) ?? narrowed().column.label
                      }
                    </Match>
                  </Switch>
                </th>
              )}
            </KeyedFor>
          </tr>
        </thead>
        <tbody class={"[&_tr:last-child]:border-0"}>
          <KeyedFor each={sortedRows()} by={(entry) => entry.key}>
            {(entry) => (
              <tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                <KeyedFor each={props.columns} by={(column) => column.key}>
                  {(column) => (
                    <td
                      class={cx(
                        "p-4 align-middle [&:has([role=checkbox])]:pr-0",
                        column.value.class,
                      )}
                    >
                      {props.cell?.({
                        row: entry.value.row,
                        column: column.value,
                        value: cellValue(entry.value.row, column.value.key),
                      }) ?? cellText(cellValue(entry.value.row, column.value.key))}
                    </td>
                  )}
                </KeyedFor>
              </tr>
            )}
          </KeyedFor>
        </tbody>
        <Show when={props.footer}>
          <tfoot class={"border-t bg-muted/50 font-medium [&>tr]:last:border-b-0"}>
            <tr>
              <td class="p-4 align-middle" colspan={props.columns.length}>
                {props.footer?.({ columns: props.columns })}
              </td>
            </tr>
          </tfoot>
        </Show>
      </table>
    </div>
  );
}
//# sourceMappingURL=Table.tsx.map
