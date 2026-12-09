import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface BreadcrumbPageSlots {
  children?: ReactNode;
}

export type BreadcrumbPageAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function BreadcrumbPage({
  children,
  className,
  style,
  ...attributes
}: BreadcrumbPageSlots & BreadcrumbPageAttributes) {
  return (
    <span
      className={cx("font-normal text-foreground", className)}
      role="link"
      aria-disabled="true"
      aria-current="page"
      style={style}
      {...attributes}
    >
      {children}
    </span>
  );
}
//# sourceMappingURL=BreadcrumbPage.tsx.map
