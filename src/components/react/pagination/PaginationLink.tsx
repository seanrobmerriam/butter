import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import {
  type ComponentPropsWithoutRef,
  type DOMAttributes,
  type ReactNode,
  type Ref,
  useMemo,
} from "react";

export type PaginationLinkSize = "sm" | "default" | "lg";

export interface PaginationLinkProps {
  /** Renders an anchor when set, a button otherwise (matches Button). */
  href?: string;
  isActive?: boolean;
  size?: PaginationLinkSize;
  /** Square link sized for a single icon or page number (matches Button's iconOnly). */
  iconOnly?: boolean;
}

export interface PaginationLinkSlots {
  children?: ReactNode;
}

export type PaginationLinkAttributes = Omit<
  ComponentPropsWithoutRef<"a"> & ComponentPropsWithoutRef<"button">,
  | "href"
  | "isActive"
  | "size"
  | "iconOnly"
  | "children"
  | keyof DOMAttributes<HTMLAnchorElement | HTMLButtonElement>
> &
  Omit<
    DOMAttributes<HTMLAnchorElement | HTMLButtonElement>,
    "children" | "dangerouslySetInnerHTML"
  > & { ref?: Ref<HTMLAnchorElement | HTMLButtonElement> };

const sizeStyles: Record<PaginationLinkSize, string> = {
  sm: "h-8 px-3 text-xs",
  default: "h-9 px-4 py-2",
  lg: "h-10 px-8",
};
const iconOnlySizeStyles: Record<PaginationLinkSize, string> = {
  sm: "size-8 text-xs",
  default: "size-9",
  lg: "size-10",
};

export default function PaginationLink({
  href,
  isActive = false,
  size = "default",
  iconOnly = true,
  children,
  className,
  style,
  ref,
  ...attributes
}: PaginationLinkProps & PaginationLinkSlots & PaginationLinkAttributes) {
  const rootRef = useMemo(() => mergeRefs(ref), [ref]);

  const Tag = href ? "a" : "button";

  return (
    <Tag
      href={Tag === "a" ? href : undefined}
      type={href ? undefined : "button"}
      aria-current={isActive ? "page" : undefined}
      className={cx(
        "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium cursor-pointer",
        "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        isActive
          ? "border border-input bg-background hover:bg-accent hover:text-accent-foreground"
          : "hover:bg-accent hover:text-accent-foreground",
        iconOnly ? iconOnlySizeStyles[size] : sizeStyles[size],
        className,
      )}
      style={style}
      ref={rootRef}
      {...attributes}
    >
      {children}
    </Tag>
  );
}
//# sourceMappingURL=PaginationLink.tsx.map
