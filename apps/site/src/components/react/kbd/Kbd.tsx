import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface KbdSlots {
  children?: ReactNode;
}

export type KbdAttributes = Omit<ComponentPropsWithRef<"kbd">, "children">;

export default function Kbd({
  children,
  className,
  style,
  ...attributes
}: KbdSlots & KbdAttributes) {
  return (
    <kbd
      className={cx(
        "inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded border border-border bg-muted font-mono text-[10px] font-medium text-muted-foreground select-none",
        className,
      )}
      style={style}
      {...attributes}
    >
      {children}
    </kbd>
  );
}
//# sourceMappingURL=Kbd.tsx.map
