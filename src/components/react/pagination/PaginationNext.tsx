import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import HugeIcon from "../icon/HugeIcon";
import { ArrowRight01Icon } from "../icon/icons";
import {
  type ComponentPropsWithoutRef,
  type DOMAttributes,
  type ReactNode,
  type Ref,
  useMemo,
} from "react";

export interface PaginationNextProps {
  /** Renders an anchor when set, a button otherwise (matches Button). */
  href?: string;
}

export interface PaginationNextSlots {
  children?: ReactNode;
}

export type PaginationNextAttributes = Omit<
  ComponentPropsWithoutRef<"a"> & ComponentPropsWithoutRef<"button">,
  "href" | "children" | keyof DOMAttributes<HTMLAnchorElement | HTMLButtonElement>
> &
  Omit<
    DOMAttributes<HTMLAnchorElement | HTMLButtonElement>,
    "children" | "dangerouslySetInnerHTML"
  > & { ref?: Ref<HTMLAnchorElement | HTMLButtonElement> };

export default function PaginationNext({
  href,
  children,
  className,
  style,
  ref,
  ...attributes
}: PaginationNextProps & PaginationNextSlots & PaginationNextAttributes) {
  const rootRef = useMemo(() => mergeRefs(ref), [ref]);

  const Tag = href ? "a" : "button";

  return (
    <Tag
      href={Tag === "a" ? href : undefined}
      type={href ? undefined : "button"}
      aria-label="Go to next page"
      className={cx(
        "inline-flex items-center justify-center gap-1 pl-4 pr-2.5 h-9 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 hover:bg-accent hover:text-accent-foreground",
        className,
      )}
      style={style}
      ref={rootRef}
      {...attributes}
    >
      <span>{children ?? "Next"}</span>
      <HugeIcon icon={ArrowRight01Icon} className="size-4" />
    </Tag>
  );
}
//# sourceMappingURL=PaginationNext.tsx.map
