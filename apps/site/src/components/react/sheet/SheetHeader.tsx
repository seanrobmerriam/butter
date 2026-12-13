import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface SheetHeaderSlots {
  children?: ReactNode;
}

export type SheetHeaderAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function SheetHeader({
  children,
  className,
  style,
  ...attributes
}: SheetHeaderSlots & SheetHeaderAttributes) {
  return (
    <div
      className={cx("flex flex-col space-y-2 text-center sm:text-left", className)}
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=SheetHeader.tsx.map
