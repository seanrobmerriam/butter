import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface CommandShortcutSlots {
  children?: ReactNode;
}

export type CommandShortcutAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function CommandShortcut({
  children,
  className,
  style,
  ...attributes
}: CommandShortcutSlots & CommandShortcutAttributes) {
  return (
    <span
      className={cx("ml-auto text-xs tracking-widest text-muted-foreground", className)}
      data-command-shortcut="true"
      style={style}
      {...attributes}
    >
      {children}
    </span>
  );
}
//# sourceMappingURL=CommandShortcut.tsx.map
