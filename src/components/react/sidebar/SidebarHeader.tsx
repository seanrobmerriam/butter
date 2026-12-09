import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface SidebarHeaderSlots {
  children?: ReactNode;
}

export type SidebarHeaderAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function SidebarHeader({
  children,
  className,
  style,
  ...attributes
}: SidebarHeaderSlots & SidebarHeaderAttributes) {
  return (
    <div
      className={cx("flex flex-col gap-2 p-4", className)}
      data-sidebar-header="true"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=SidebarHeader.tsx.map
