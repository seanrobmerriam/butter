import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface SidebarMenuSlots {
  children?: ReactNode;
}

export type SidebarMenuAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function SidebarMenu({
  children,
  className,
  style,
  ...attributes
}: SidebarMenuSlots & SidebarMenuAttributes) {
  return (
    <div
      className={cx("flex flex-col gap-0.5", className)}
      data-sidebar-menu="true"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=SidebarMenu.tsx.map
