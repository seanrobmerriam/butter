import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface CardTitleSlots {
  children?: ReactNode;
}

export type CardTitleAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function CardTitle({
  children,
  className,
  style,
  ...attributes
}: CardTitleSlots & CardTitleAttributes) {
  return (
    <div
      className={cx("leading-none font-semibold", className)}
      data-slot="card-title"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=CardTitle.tsx.map
