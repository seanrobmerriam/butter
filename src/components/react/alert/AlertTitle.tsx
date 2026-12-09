import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface AlertTitleSlots {
  children?: ReactNode;
}

export type AlertTitleAttributes = Omit<ComponentPropsWithRef<"h5">, "children">;

export default function AlertTitle({
  children,
  className,
  style,
  ...attributes
}: AlertTitleSlots & AlertTitleAttributes) {
  return (
    <h5
      className={cx("font-medium text-foreground leading-none tracking-tight", className)}
      style={style}
      {...attributes}
    >
      {children}
    </h5>
  );
}
//# sourceMappingURL=AlertTitle.tsx.map
