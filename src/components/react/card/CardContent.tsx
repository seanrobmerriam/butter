import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface CardContentSlots {
  children?: ReactNode;
}

export type CardContentAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function CardContent({
  children,
  className,
  style,
  ...attributes
}: CardContentSlots & CardContentAttributes) {
  return (
    <div
      className={cx("p-6 pt-0 [[data-size=sm]_&]:p-4 [[data-size=sm]_&]:pt-0", className)}
      data-slot="card-content"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=CardContent.tsx.map
