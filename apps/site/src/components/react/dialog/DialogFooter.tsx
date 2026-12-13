import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface DialogFooterSlots {
  children?: ReactNode;
}

export type DialogFooterAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function DialogFooter({
  children,
  className,
  style,
  ...attributes
}: DialogFooterSlots & DialogFooterAttributes) {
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
//# sourceMappingURL=DialogFooter.tsx.map
