import { cx } from "../_unframework/cx";
import { cellText, cellValue, compareCells } from "./sort";
import { type ComponentPropsWithRef, type ReactNode, useMemo, useRef, useState } from "react";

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
  renderCell?: (props: { row: T; column: TableColumn; value: unknown }) => ReactNode;
  renderHead?: (props: { column: TableColumn }) => ReactNode;
  renderFooter?: (props: { columns: TableColumn[] }) => ReactNode;
}

export type TableAttributes = Omit<
  ComponentPropsWithRef<"div">,
  | "columns"
  | "rows"
  | "rowKey"
  | "caption"
  | "onSort"
  | "renderCell"
  | "renderHead"
  | "renderFooter"
  | "children"
>;

const sortIcon = "size-3.5";

export default function Table<T>({
  columns,
  rows,
  rowKey,
  caption,
  onSort,
  renderCell,
  renderHead,
  renderFooter,
  className,
  style,
  ...attributes
}: TableProps<T> & TableEvents & TableSlots<T> & TableAttributes) {
  const [sort, setSort] = useState<TableSort | null>(null);
  const sortRef = useRef(sort);
  const sortedRows = useMemo(() => {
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
  }, [sort, rows, rowKey]);

  function toggleSort(column: string) {
    const current = sortRef.current;
    const direction: SortDirection =
      current?.column === column && current.direction === "ascending" ? "descending" : "ascending";
    sortRef.current = { column, direction };
    setSort(sortRef.current);
    onSort?.({ column, direction });
  }

  return (
    <div className={cx("relative w-full overflow-auto", className)} style={style} {...attributes}>
      <table className="w-full caption-bottom text-sm">
        {caption ? (
          <caption className="mt-4 text-sm text-muted-foreground">{caption}</caption>
        ) : null}
        <thead className={"[&_tr]:border-b"}>
          <tr className="border-b transition-colors hover:bg-muted/50">
            {columns.map((column) => (
              <th
                key={column.key}
                className={cx(
                  "h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",
                  column.class,
                )}
                aria-sort={sort?.column === column.key ? sort.direction : undefined}
              >
                {column.sortable ? (
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-md transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    onClick={() => toggleSort(column.key)}
                  >
                    {renderHead?.({ column }) ?? column.label}
                    {sort?.column !== column.key ? (
                      <svg
                        className="size-3.5 opacity-50"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m7 15 5 5 5-5" />
                        <path d="m7 9 5-5 5 5" />
                      </svg>
                    ) : sort.direction === "ascending" ? (
                      <svg
                        className={cx(sortIcon)}
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m5 12 7-7 7 7" />
                        <path d="M12 19V5" />
                      </svg>
                    ) : (
                      <svg
                        className={cx(sortIcon)}
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 5v14" />
                        <path d="m19 12-7 7-7-7" />
                      </svg>
                    )}
                  </button>
                ) : (
                  (renderHead?.({ column }) ?? column.label)
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className={"[&_tr:last-child]:border-0"}>
          {sortedRows.map((entry) => (
            <tr
              key={entry.key}
              className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted"
            >
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={cx("p-4 align-middle [&:has([role=checkbox])]:pr-0", column.class)}
                >
                  {renderCell?.({
                    row: entry.row,
                    column,
                    value: cellValue(entry.row, column.key),
                  }) ?? cellText(cellValue(entry.row, column.key))}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        {renderFooter != null ? (
          <tfoot className={"border-t bg-muted/50 font-medium [&>tr]:last:border-b-0"}>
            <tr>
              <td className="p-4 align-middle" colSpan={columns.length}>
                {renderFooter?.({ columns })}
              </td>
            </tr>
          </tfoot>
        ) : null}
      </table>
    </div>
  );
}
//# sourceMappingURL=Table.tsx.map
