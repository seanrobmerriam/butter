import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { cellText, cellValue, compareCells } from "./sort";
import { NgTemplateOutlet } from "@angular/common";
import {
  Component,
  Directive,
  ElementRef,
  TemplateRef,
  computed,
  contentChild,
  inject,
  input,
  output,
  signal,
  viewChild,
} from "@angular/core";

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

/** What a template of `Table`'s `cell` slot reads: the slot's props. */
export type TableCellContext = { row: any; column: TableColumn; value: unknown };

/** A template of `Table`'s `cell` slot, its `let-` variables typed (ADR-0056). */
@Directive({ selector: "ng-template[ufTableCell]" })
export class TableCell {
  static ngTemplateContextGuard(
    _directive: TableCell,
    _context: unknown,
  ): _context is TableCellContext & { $implicit: TableCellContext } {
    return true;
  }
}

/** What a template of `Table`'s `head` slot reads: the slot's props. */
export type TableHeadContext = { column: TableColumn };

/** A template of `Table`'s `head` slot, its `let-` variables typed (ADR-0056). */
@Directive({ selector: "ng-template[ufTableHead]" })
export class TableHead {
  static ngTemplateContextGuard(
    _directive: TableHead,
    _context: unknown,
  ): _context is TableHeadContext & { $implicit: TableHeadContext } {
    return true;
  }
}

/** What a template of `Table`'s `footer` slot reads: the slot's props. */
export type TableFooterContext = { columns: TableColumn[] };

/** A template of `Table`'s `footer` slot, its `let-` variables typed (ADR-0056). */
@Directive({ selector: "ng-template[ufTableFooter]" })
export class TableFooter {
  static ngTemplateContextGuard(
    _directive: TableFooter,
    _context: unknown,
  ): _context is TableFooterContext & { $implicit: TableFooterContext } {
    return true;
  }
}

@Component({
  selector: "uf-table",
  imports: [NgTemplateOutlet, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let columns = this.columns();
    @let caption = this.caption();
    @let currentSort = this.currentSort();
    @let sortedRows = this.sortedRows();
    <div
      class="relative w-full overflow-auto"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <table class="w-full caption-bottom text-sm">
        @if (caption) {
          <caption class="mt-4 text-sm text-muted-foreground">{{ caption }}</caption>
        }
        <thead class="[&amp;_tr]:border-b">
          <tr class="border-b transition-colors hover:bg-muted/50">
            @for (column of columns; track column.key) {
              <th
                class="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0"
                [class]="column.class"
                [attr.aria-sort]="currentSort?.column === column.key ? currentSort.direction : undefined"
              >
                @if (column.sortable) {
                  <button
                    type="button"
                    class="inline-flex items-center gap-1.5 rounded-md transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    (click)="toggleSort(column.key)"
                  >
                    @if (this.headTemplate(); as template) {<ng-container
                      [ngTemplateOutlet]="template"
                      [ngTemplateOutletContext]="{ $implicit: { column: column }, column: column }"
                    />} @else {{{ column.label }}}
                    @if (currentSort?.column !== column.key) {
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
                    } @else if (currentSort.direction === "ascending") {
                      <svg
                        [class]="sortIcon"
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
                    } @else {
                      <svg
                        [class]="sortIcon"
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
                  </button>
                } @else {
                  @if (this.headTemplate(); as template) {<ng-container
                    [ngTemplateOutlet]="template"
                    [ngTemplateOutletContext]="{ $implicit: { column: column }, column: column }"
                  />} @else {{{ column.label }}}
                }
              </th>
            }
          </tr>
        </thead>
        <tbody class="[&amp;_tr:last-child]:border-0">
          @for (entry of sortedRows; track entry.key) {
            <tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
              @for (column of columns; track column.key) {
                <td
                  class="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0"
                  [class]="column.class"
                >
                  @if (this.cellTemplate(); as template) {<ng-container
                    [ngTemplateOutlet]="template"
                    [ngTemplateOutletContext]="{ $implicit: { row: entry.row, column: column, value: cellValue(entry.row, column.key) }, row: entry.row, column: column, value: cellValue(entry.row, column.key) }"
                  />} @else {{{ cellText(cellValue(entry.row, column.key)) }}}
                </td>
              }
            </tr>
          }
        </tbody>
        @if (this.footerTemplate()) {
          <tfoot class="border-t bg-muted/50 font-medium [&amp;>tr]:last:border-b-0">
            <tr>
              <td class="p-4 align-middle" [attr.colspan]="columns.length">
                @if (this.footerTemplate(); as template) {
                  <ng-container
                    [ngTemplateOutlet]="template"
                    [ngTemplateOutletContext]="{ $implicit: { columns: columns }, columns: columns }"
                  />
                }
              </td>
            </tr>
          </tfoot>
        }
      </table>
    </div>
    <ng-content select="[ufTableCell]" />
    <ng-content select="[ufTableHead]" />
    <ng-content select="[ufTableFooter]" />
  `,
})
export default class Table<T> {
  readonly columns = input.required<TableColumn[]>();
  readonly rows = input.required<T[]>();
  readonly rowKey = input<string>();
  readonly caption = input<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly sort = output<TableSort>();
  protected readonly cellTemplate = contentChild(TableCell, { read: TemplateRef });
  protected readonly headTemplate = contentChild(TableHead, { read: TemplateRef });
  protected readonly footerTemplate = contentChild(TableFooter, { read: TemplateRef });
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly currentSort = signal<TableSort | null>(null);
  protected readonly sortedRows = computed(() => {
    const current = this.currentSort();
    const indexed = this.rows().map((row, index) => ({
      row,
      key: this.rowKey() ? String(cellValue(row, this.rowKey()!)) : String(index),
    }));
    if (!current) return indexed;
    const factor = current.direction === "ascending" ? 1 : -1;
    return [...indexed].sort(
      (a, b) =>
        compareCells(cellValue(a.row, current.column), cellValue(b.row, current.column)) * factor,
    );
  });
  protected readonly cellText = cellText;
  protected readonly cellValue = cellValue;
  protected readonly sortIcon = sortIcon;

  protected toggleSort(column: string) {
    const current = this.currentSort();
    const direction: SortDirection =
      current?.column === column && current.direction === "ascending" ? "descending" : "ascending";
    this.currentSort.set({ column, direction });
    this.sort.emit({ column, direction });
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=table.ts.map
