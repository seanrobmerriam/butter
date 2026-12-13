import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface NavigationMenuListSlots {
  children?: ReactNode;
}

export type NavigationMenuListAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function NavigationMenuList({
  children,
  className,
  style,
  ...attributes
}: NavigationMenuListSlots & NavigationMenuListAttributes) {
  return (
    <div
      className={cx("flex flex-1 items-center justify-center gap-1", className)}
      data-navigation-menu-list="true"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=NavigationMenuList.tsx.map
