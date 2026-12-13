import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface AlertDialogFooterSlots {
  children?: ReactNode;
}

export type AlertDialogFooterAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function AlertDialogFooter({
  children,
  className,
  style,
  ...attributes
}: AlertDialogFooterSlots & AlertDialogFooterAttributes) {
  return (
    <div
      className={cx(
        "flex flex-wrap gap-2 justify-center lg:justify-end border-t px-6 py-4",
        className,
      )}
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=AlertDialogFooter.tsx.map
