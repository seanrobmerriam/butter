import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface CardActionSlots {
  children?: ReactNode;
}

export type CardActionAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function CardAction({
  children,
  className,
  style,
  ...attributes
}: CardActionSlots & CardActionAttributes) {
  return (
    <div
      className={cx("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      data-slot="card-action"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=CardAction.tsx.map
