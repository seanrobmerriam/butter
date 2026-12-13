import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import {
  type ComponentPropsWithoutRef,
  type DOMAttributes,
  type ReactNode,
  type Ref,
  useMemo,
} from "react";

export type BadgeVariant =
  | "default"
  | "secondary"
  | "destructive"
  | "outline"
  | "success"
  | "warning"
  | "info";

export interface BadgeProps {
  variant?: BadgeVariant;
  /** Renders the badge as a link. */
  href?: string;
}

export interface BadgeSlots {
  children?: ReactNode;
}

export type BadgeAttributes = Omit<
  ComponentPropsWithoutRef<"a"> & ComponentPropsWithoutRef<"div">,
  "variant" | "href" | "children" | keyof DOMAttributes<HTMLAnchorElement | HTMLDivElement>
> &
  Omit<
    DOMAttributes<HTMLAnchorElement | HTMLDivElement>,
    "children" | "dangerouslySetInnerHTML"
  > & { ref?: Ref<HTMLAnchorElement | HTMLDivElement> };

const baseStyles = [
  "inline-flex items-center gap-1 rounded-sm px-2.5 py-0.5 text-xs font-medium transition-colors",
  "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  "[&_svg]:pointer-events-none [&_svg]:size-3 [&_svg]:shrink-0",
  "[&>[data-icon=inline-start]]:order-first [&>[data-icon=inline-end]]:order-last",
].join(" ");
const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-primary text-primary-foreground hover:bg-primary/80",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  destructive: "bg-destructive/10 text-destructive-foreground hover:bg-destructive/20",
  outline:
    "border border-input bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
  success: "bg-success/10 text-success-foreground hover:bg-success/20",
  warning: "bg-warning/10 text-warning-foreground hover:bg-warning/20",
  info: "bg-info/10 text-info-foreground hover:bg-info/20",
};

export default function Badge({
  variant = "default",
  href,
  children,
  className,
  style,
  ref,
  ...attributes
}: BadgeProps & BadgeSlots & BadgeAttributes) {
  const rootRef = useMemo(() => mergeRefs(ref), [ref]);

  const Tag = href ? "a" : "div";

  return (
    <Tag
      href={Tag === "a" ? href : undefined}
      className={cx(baseStyles, variantStyles[variant], className)}
      style={style}
      ref={rootRef}
      {...attributes}
    >
      {children}
    </Tag>
  );
}
//# sourceMappingURL=Badge.tsx.map
