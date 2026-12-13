import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface CardDescriptionSlots {
  children?: ReactNode;
}

export type CardDescriptionAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function CardDescription({
  children,
  className,
  style,
  ...attributes
}: CardDescriptionSlots & CardDescriptionAttributes) {
  return (
    <div
      className={cx("text-muted-foreground text-sm", className)}
      data-slot="card-description"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=CardDescription.tsx.map
