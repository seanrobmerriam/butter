import { KeyedFor } from "../_unframework/KeyedFor";
import PaginationEllipsis from "./PaginationEllipsis";
import PaginationLink from "./PaginationLink";
import PaginationNext from "./PaginationNext";
import PaginationPrevious from "./PaginationPrevious";
import { pageHref, pageItems } from "./pages";
import {
  type ComponentProps,
  type JSX,
  Show,
  createMemo,
  createSignal,
  mergeProps,
  splitProps,
} from "solid-js";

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
  onPageChange?: (value: number) => void;
}

export default function Pagination(
  rawProps: PaginationProps &
    PaginationModels &
    Omit<ComponentProps<"nav">, "total" | "siblings" | "href" | "page" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const props = mergeProps({ siblings: 1 } satisfies Partial<PaginationProps>, rawProps);
  const [, others] = splitProps(props, [
    "total",
    "siblings",
    "href",
    "page",
    "onPageChange",
    "class",
  ]);

  const [localPage, setLocalPage] = createSignal<number>(1);
  const page = () => (props.page === undefined ? localPage() : props.page);

  function setPage(next: number) {
    setLocalPage(next);
    props.onPageChange?.(next);
  }

  const items = createMemo(() => pageItems(page(), props.total, props.siblings));

  function selectPage(next: number | null) {
    if (next !== null) setPage(next);
  }

  return (
    <nav
      aria-label="pagination"
      class={
        props.class
          ? `mx-auto flex w-full justify-center ${props.class}`
          : "mx-auto flex w-full justify-center"
      }
      {...others}
    >
      <ul class="flex flex-row items-center gap-1">
        <li>
          <PaginationPrevious
            href={
              props.href !== undefined && page() > 1 ? pageHref(props.href, page() - 1) : undefined
            }
            aria-disabled={page() <= 1 ? "true" : undefined}
            onClick={() => setPage(Math.max(1, page() - 1))}
          />
        </li>
        <KeyedFor each={items()} by={(item) => item.key}>
          {(item) => (
            <li>
              <Show
                when={item.value.page === null}
                fallback={
                  <PaginationLink
                    href={
                      props.href !== undefined ? pageHref(props.href, item.value.page) : undefined
                    }
                    isActive={item.value.page === page()}
                    onClick={() => selectPage(item.value.page)}
                  >
                    {item.value.page}
                  </PaginationLink>
                }
              >
                <PaginationEllipsis />
              </Show>
            </li>
          )}
        </KeyedFor>
        <li>
          <PaginationNext
            href={
              props.href !== undefined && page() < props.total
                ? pageHref(props.href, page() + 1)
                : undefined
            }
            aria-disabled={page() >= props.total ? "true" : undefined}
            onClick={() => setPage(Math.min(props.total, page() + 1))}
          />
        </li>
      </ul>
    </nav>
  );
}
//# sourceMappingURL=Pagination.tsx.map
