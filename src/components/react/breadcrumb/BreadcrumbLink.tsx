import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface BreadcrumbLinkProps {
  href: string;
}

export interface BreadcrumbLinkSlots {
  children?: ReactNode;
}

export type BreadcrumbLinkAttributes = Omit<ComponentPropsWithRef<"a">, "href" | "children">;

export default function BreadcrumbLink({
  href,
  children,
  className,
  style,
  ...attributes
}: BreadcrumbLinkProps & BreadcrumbLinkSlots & BreadcrumbLinkAttributes) {
  return (
    <a
      href={href}
      className={cx("transition-colors hover:text-foreground", className)}
      style={style}
      {...attributes}
    >
      {children}
    </a>
  );
}
//# sourceMappingURL=BreadcrumbLink.tsx.map
