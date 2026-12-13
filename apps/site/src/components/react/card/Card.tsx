import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export type CardSize = "default" | "sm";

export interface CardProps {
  size?: CardSize;
}

export interface CardSlots {
  children?: ReactNode;
}

export type CardAttributes = Omit<ComponentPropsWithRef<"div">, "size" | "children">;

export default function Card({
  size = "default",
  children,
  className,
  style,
  ...attributes
}: CardProps & CardSlots & CardAttributes) {
  return (
    <div
      className={cx("rounded-lg border bg-card text-card-foreground", className)}
      data-slot="card"
      data-size={size}
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=Card.tsx.map
