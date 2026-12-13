import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface CardFooterSlots {
  children?: ReactNode;
}

export type CardFooterAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function CardFooter({
  children,
  className,
  style,
  ...attributes
}: CardFooterSlots & CardFooterAttributes) {
  return (
    <div
      className={cx(
        "flex items-center p-6 pt-0 [[data-size=sm]_&]:p-4 [[data-size=sm]_&]:pt-0",
        className,
      )}
      data-slot="card-footer"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=CardFooter.tsx.map
