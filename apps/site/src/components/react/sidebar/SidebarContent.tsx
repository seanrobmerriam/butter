import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface SidebarContentSlots {
  children?: ReactNode;
}

export type SidebarContentAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function SidebarContent({
  children,
  className,
  style,
  ...attributes
}: SidebarContentSlots & SidebarContentAttributes) {
  return (
    <div
      className={cx("flex flex-1 flex-col gap-4 overflow-y-auto p-4", className)}
      data-sidebar-content="true"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=SidebarContent.tsx.map
