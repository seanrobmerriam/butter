import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef } from "react";

export type SidebarSeparatorAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function SidebarSeparator({
  className,
  style,
  ...attributes
}: SidebarSeparatorAttributes) {
  return (
    <div
      className={cx("mx-2 h-px bg-sidebar-border", className)}
      role="separator"
      style={style}
      {...attributes}
    />
  );
}
//# sourceMappingURL=SidebarSeparator.tsx.map
