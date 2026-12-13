import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { pageHref, pageItems } from "./pages";
import PaginationEllipsis from "./pagination-ellipsis";
import PaginationLink from "./pagination-link";
import PaginationNext from "./pagination-next";
import PaginationPrevious from "./pagination-previous";
import { Component, ElementRef, computed, inject, input, model, viewChild } from "@angular/core";

export interface PaginationProps {
  /** The number of pages. */
  total: number;
  /** How many pages show on each side of the current one before an ellipsis. */
  siblings?: number;
  /** Links each page: `{page}` is replaced by its number. Without it, pages are buttons that set `page`. */
  href?: string;
}

@Component({
  selector: "uf-pagination",
  imports: [
    PaginationPrevious,
    PaginationEllipsis,
    PaginationLink,
    PaginationNext,
    ScopeAttributes,
    Fallthrough,
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let total = this.total();
    @let href = this.href();
    @let page = this.page();
    @let items = this.items();
    <nav
      aria-label="pagination"
      class="mx-auto flex w-full justify-center"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ul class="flex flex-row items-center gap-1">
        <li>
          <uf-pagination-previous
            [href]="href !== undefined && page > 1 ? pageHref(href, page - 1) : undefined"
            [ufAttributes]="{ 'aria-disabled': page <= 1 ? 'true' : undefined }"
            [ufListeners]="{ click: () => onClick() }"
          />
        </li>
        @for (item of items; track item.key) {
          <li>
            @if (item.page === null) {
              <uf-pagination-ellipsis />
            } @else {
              <uf-pagination-link
                [href]="href !== undefined ? pageHref(href, item.page) : undefined"
                [isActive]="item.page === page"
                [ufListeners]="{ click: () => selectPage(item.page) }"
              >{{ item.page }}</uf-pagination-link>
            }
          </li>
        }
        <li>
          <uf-pagination-next
            [href]="href !== undefined && page < total ? pageHref(href, page + 1) : undefined"
            [ufAttributes]="{ 'aria-disabled': page >= total ? 'true' : undefined }"
            [ufListeners]="{ click: () => onClick_1() }"
          />
        </li>
      </ul>
    </nav>
  `,
})
export default class Pagination {
  readonly total = input.required<number>();
  readonly siblings = input<number, number | undefined>(1, {
    transform: (value) => (value === undefined ? 1 : value),
  });
  readonly href = input<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly page = model<number>(1);
  readonly ufElement = viewChild<ElementRef<HTMLElement>>("ufElement");
  protected readonly items = computed(() => pageItems(this.page(), this.total(), this.siblings()));
  protected readonly pageHref = pageHref;

  protected selectPage(next: number | null) {
    if (next !== null) this.page.set(next);
  }

  protected onClick() {
    this.page.set(Math.max(1, this.page() - 1));
  }

  protected onClick_1() {
    this.page.set(Math.min(this.total(), this.page() + 1));
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=pagination.ts.map
