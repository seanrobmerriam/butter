import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface MenubarShortcutSlots {
  children?: ReactNode;
}

export type MenubarShortcutAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function MenubarShortcut({
  children,
  className,
  style,
  ...attributes
}: MenubarShortcutSlots & MenubarShortcutAttributes) {
  return (
    <span
      className={cx("ml-auto text-xs tracking-widest text-muted-foreground", className)}
      style={style}
      {...attributes}
    >
      {children}
    </span>
  );
}
//# sourceMappingURL=MenubarShortcut.tsx.map
