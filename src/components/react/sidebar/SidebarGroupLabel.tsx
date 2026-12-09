import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface SidebarGroupLabelSlots {
  children?: ReactNode;
}

export type SidebarGroupLabelAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function SidebarGroupLabel({
  children,
  className,
  style,
  ...attributes
}: SidebarGroupLabelSlots & SidebarGroupLabelAttributes) {
  return (
    <div
      className={cx("px-2 py-1 text-xs font-medium text-sidebar-foreground/70", className)}
      data-sidebar-group-label="true"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=SidebarGroupLabel.tsx.map
