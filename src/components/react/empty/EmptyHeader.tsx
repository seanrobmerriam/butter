import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface EmptyHeaderSlots {
  children?: ReactNode;
}

export type EmptyHeaderAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function EmptyHeader({
  children,
  className,
  style,
  ...attributes
}: EmptyHeaderSlots & EmptyHeaderAttributes) {
  return (
    <div
      className={cx("flex flex-col items-center gap-1.5", className)}
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=EmptyHeader.tsx.map
