import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface SheetCloseSlots {
  children?: ReactNode;
}

export type SheetCloseAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function SheetClose({
  children,
  className,
  style,
  ...attributes
}: SheetCloseSlots & SheetCloseAttributes) {
  return (
    <span
      data-sheet-close="true"
      className={cx("contents", className)}
      style={style}
      {...attributes}
    >
      {children}
    </span>
  );
}
//# sourceMappingURL=SheetClose.tsx.map
