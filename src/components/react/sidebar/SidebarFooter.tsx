import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface SidebarFooterSlots {
  children?: ReactNode;
}

export type SidebarFooterAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function SidebarFooter({
  children,
  className,
  style,
  ...attributes
}: SidebarFooterSlots & SidebarFooterAttributes) {
  return (
    <div
      className={cx("flex flex-col gap-2 p-4", className)}
      data-sidebar-footer="true"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=SidebarFooter.tsx.map
