import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface SidebarGroupSlots {
  children?: ReactNode;
}

export type SidebarGroupAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function SidebarGroup({
  children,
  className,
  style,
  ...attributes
}: SidebarGroupSlots & SidebarGroupAttributes) {
  return (
    <div
      className={cx("flex flex-col gap-1", className)}
      data-sidebar-group="true"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=SidebarGroup.tsx.map
