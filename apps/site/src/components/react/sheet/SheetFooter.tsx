import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface SheetFooterSlots {
  children?: ReactNode;
}

export type SheetFooterAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function SheetFooter({
  children,
  className,
  style,
  ...attributes
}: SheetFooterSlots & SheetFooterAttributes) {
  return (
    <div
      className={cx("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=SheetFooter.tsx.map
