import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface CardHeaderSlots {
  children?: ReactNode;
}

export type CardHeaderAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function CardHeader({
  children,
  className,
  style,
  ...attributes
}: CardHeaderSlots & CardHeaderAttributes) {
  return (
    <div
      className={cx(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 p-6 has-[data-slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6 [&>[data-slot=card-action]]:self-center [[data-size=sm]_&]:p-4",
        className,
      )}
      data-slot="card-header"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=CardHeader.tsx.map
