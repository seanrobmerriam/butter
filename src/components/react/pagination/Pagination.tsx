import { cx } from "../_unframework/cx";
import PaginationEllipsis from "./PaginationEllipsis";
import PaginationLink from "./PaginationLink";
import PaginationNext from "./PaginationNext";
import PaginationPrevious from "./PaginationPrevious";
import { pageHref, pageItems } from "./pages";
import { type ComponentPropsWithRef, useLayoutEffect, useMemo, useRef, useState } from "react";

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

export type PaginationAttributes = Omit<
  ComponentPropsWithRef<"nav">,
  "total" | "siblings" | "href" | "page" | "onPageChange" | "children"
>;

export default function Pagination({
  total,
  siblings = 1,
  href,
  page: pageProp,
  onPageChange,
  className,
  style,
  ...attributes
}: PaginationProps & PaginationModels & PaginationAttributes) {
  const [localPage, setLocalPage] = useState<{ value: number }>({ value: 1 });
  const page = pageProp === undefined ? localPage.value : pageProp;
  const pageRef = useRef(page);

  useLayoutEffect(() => {
    pageRef.current = page;
  });

  const items = useMemo(() => pageItems(page, total, siblings), [page, total, siblings]);

  function selectPage(next: number | null) {
    if (next !== null) {
      pageRef.current = next;
      setLocalPage({ value: pageRef.current });
      onPageChange?.(pageRef.current);
    }
  }

  return (
    <nav
      aria-label="pagination"
      className={cx("mx-auto flex w-full justify-center", className)}
      style={style}
      {...attributes}
    >
      <ul className="flex flex-row items-center gap-1">
        <li>
          <PaginationPrevious
            href={href !== undefined && page > 1 ? pageHref(href, page - 1) : undefined}
            aria-disabled={page <= 1 ? "true" : undefined}
            onClick={() => {
              pageRef.current = Math.max(1, pageRef.current - 1);
              setLocalPage({ value: pageRef.current });
              onPageChange?.(pageRef.current);
            }}
          />
        </li>
        {items.map((item) => (
          <li key={item.key}>
            {item.page === null ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink
                href={href !== undefined ? pageHref(href, item.page) : undefined}
                isActive={item.page === page}
                onClick={() => selectPage(item.page)}
              >
                {item.page}
              </PaginationLink>
            )}
          </li>
        ))}
        <li>
          <PaginationNext
            href={href !== undefined && page < total ? pageHref(href, page + 1) : undefined}
            aria-disabled={page >= total ? "true" : undefined}
            onClick={() => {
              pageRef.current = Math.min(total, pageRef.current + 1);
              setLocalPage({ value: pageRef.current });
              onPageChange?.(pageRef.current);
            }}
          />
        </li>
      </ul>
    </nav>
  );
}
//# sourceMappingURL=Pagination.tsx.map
