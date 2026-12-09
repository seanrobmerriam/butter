import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import HugeIcon from "../icon/HugeIcon";
import { ArrowLeft01Icon } from "../icon/icons";
import {
  type ComponentPropsWithoutRef,
  type DOMAttributes,
  type ReactNode,
  type Ref,
  useMemo,
} from "react";

export interface PaginationPreviousProps {
  /** Renders an anchor when set, a button otherwise (matches Button). */
  href?: string;
}

export interface PaginationPreviousSlots {
  children?: ReactNode;
}

export type PaginationPreviousAttributes = Omit<
  ComponentPropsWithoutRef<"a"> & ComponentPropsWithoutRef<"button">,
  "href" | "children" | keyof DOMAttributes<HTMLAnchorElement | HTMLButtonElement>
> &
  Omit<
    DOMAttributes<HTMLAnchorElement | HTMLButtonElement>,
    "children" | "dangerouslySetInnerHTML"
  > & { ref?: Ref<HTMLAnchorElement | HTMLButtonElement> };

export default function PaginationPrevious({
  href,
  children,
  className,
  style,
  ref,
  ...attributes
}: PaginationPreviousProps & PaginationPreviousSlots & PaginationPreviousAttributes) {
  const rootRef = useMemo(() => mergeRefs(ref), [ref]);

  const Tag = href ? "a" : "button";

  return (
    <Tag
      href={Tag === "a" ? href : undefined}
      type={href ? undefined : "button"}
      aria-label="Go to previous page"
      className={cx(
        "inline-flex items-center justify-center gap-1 pl-2.5 pr-4 h-9 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 hover:bg-accent hover:text-accent-foreground",
        className,
      )}
      style={style}
      ref={rootRef}
      {...attributes}
    >
      <HugeIcon icon={ArrowLeft01Icon} className="size-4" />
      <span>{children ?? "Previous"}</span>
    </Tag>
  );
}
//# sourceMappingURL=PaginationPrevious.tsx.map
