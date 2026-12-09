import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface DialogCloseSlots {
  children?: ReactNode;
}

export type DialogCloseAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function DialogClose({
  children,
  className,
  style,
  ...attributes
}: DialogCloseSlots & DialogCloseAttributes) {
  return (
    <span
      data-dialog-close="true"
      className={cx("contents", className)}
      style={style}
      {...attributes}
    >
      {children}
    </span>
  );
}
//# sourceMappingURL=DialogClose.tsx.map
