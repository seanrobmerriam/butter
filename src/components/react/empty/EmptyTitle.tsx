import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface EmptyTitleSlots {
  children?: ReactNode;
}

export type EmptyTitleAttributes = Omit<ComponentPropsWithRef<"h3">, "children">;

export default function EmptyTitle({
  children,
  className,
  style,
  ...attributes
}: EmptyTitleSlots & EmptyTitleAttributes) {
  return (
    <h3 className={cx("text-sm font-medium", className)} style={style} {...attributes}>
      {children}
    </h3>
  );
}
//# sourceMappingURL=EmptyTitle.tsx.map
