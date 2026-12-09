import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface EmptyContentSlots {
  children?: ReactNode;
}

export type EmptyContentAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function EmptyContent({
  children,
  className,
  style,
  ...attributes
}: EmptyContentSlots & EmptyContentAttributes) {
  return (
    <div
      className={cx("flex flex-col items-center gap-2 sm:flex-row", className)}
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=EmptyContent.tsx.map
