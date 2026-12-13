import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface DialogHeaderSlots {
  children?: ReactNode;
}

export type DialogHeaderAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function DialogHeader({
  children,
  className,
  style,
  ...attributes
}: DialogHeaderSlots & DialogHeaderAttributes) {
  return (
    <div
      className={cx("flex flex-col space-y-1.5 text-center sm:text-left", className)}
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=DialogHeader.tsx.map
