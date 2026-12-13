import PaginationEllipsis from "./PaginationEllipsis";
import PaginationLink from "./PaginationLink";
import PaginationNext from "./PaginationNext";
import PaginationPrevious from "./PaginationPrevious";
import { pageHref, pageItems } from "./pages";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type QRL,
  component$,
  useComputed$,
  useSignal,
} from "@qwik.dev/core";

export interface PaginationProps {
  /** The number of pages. */
  total: number;
  /** How many pages show on each side of the current one before an ellipsis. */
  siblings?: number;
  /** Links each page: `{page}` is replaced by its number. Without it, pages are buttons that set `page`. */
  href?: string;
}

export interface PaginationModels {
  page?: number;
  onPageChange$?: QRL<(page: number) => void>;
}

export default component$<
  PaginationProps &
    PaginationModels &
    Omit<
      PropsOf<"nav">,
      "total" | "siblings" | "href" | "page" | "onPageChange$" | "class" | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    total,
    siblings = 1,
    href,
    page: pageProp,
    onPageChange$,
    class: className,
    style,
    ...attributes
  }) => {
    const pageLocal = useSignal<number>(1);
    const page = useComputed$(() => (pageProp === undefined ? pageLocal.value : pageProp));

    const setPage = $(async (next: number) => {
      if (pageProp === undefined) pageLocal.value = next;
      await onPageChange$?.(next);
    });

    const items = useComputed$(() => pageItems(page.value, total, siblings));

    const selectPage = $(async (next: number | null) => {
      if (next !== null) await setPage(next);
    });

    return (
      <nav
        aria-label="pagination"
        class={["mx-auto flex w-full justify-center", className]}
        style={style}
        {...attributes}
      >
        <ul class="flex flex-row items-center gap-1">
          <li>
            <PaginationPrevious
              href={
                href !== undefined && page.value > 1 ? pageHref(href, page.value - 1) : undefined
              }
              aria-disabled={page.value <= 1 ? "true" : undefined}
              onClick$={() => setPage(Math.max(1, page.value - 1))}
            />
          </li>
          {items.value.map((item) => (
            <li key={item.key}>
              {item.page === null ? (
                <PaginationEllipsis />
              ) : (
                <PaginationLink
                  href={href !== undefined ? pageHref(href, item.page) : undefined}
                  isActive={item.page === page.value}
                  onClick$={() => selectPage(item.page)}
                >
                  {item.page}
                </PaginationLink>
              )}
            </li>
          ))}
          <li>
            <PaginationNext
              href={
                href !== undefined && page.value < total
                  ? pageHref(href, page.value + 1)
                  : undefined
              }
              aria-disabled={page.value >= total ? "true" : undefined}
              onClick$={() => setPage(Math.min(total, page.value + 1))}
            />
          </li>
        </ul>
      </nav>
    );
  },
);
//# sourceMappingURL=Pagination.tsx.map
