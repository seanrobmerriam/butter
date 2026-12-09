import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface ContextMenuShortcutSlots {
  children?: ReactNode;
}

export type ContextMenuShortcutAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function ContextMenuShortcut({
  children,
  className,
  style,
  ...attributes
}: ContextMenuShortcutSlots & ContextMenuShortcutAttributes) {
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
//# sourceMappingURL=ContextMenuShortcut.tsx.map
