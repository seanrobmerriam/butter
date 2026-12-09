import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface AlertDialogHeaderSlots {
  children?: ReactNode;
}

export type AlertDialogHeaderAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function AlertDialogHeader({
  children,
  className,
  style,
  ...attributes
}: AlertDialogHeaderSlots & AlertDialogHeaderAttributes) {
  return (
    <div
      className={cx("flex flex-col gap-2 text-center sm:text-left p-6", className)}
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=AlertDialogHeader.tsx.map
