import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface StepperTitleSlots {
  children?: ReactNode;
}

export type StepperTitleAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function StepperTitle({
  children,
  className,
  style,
  ...attributes
}: StepperTitleSlots & StepperTitleAttributes) {
  return (
    <div
      className={cx(
        "text-sm font-medium [[data-state=completed]_&]:text-primary [[data-state=active]_&]:text-foreground [[data-state=upcoming]_&]:text-muted-foreground",
        className,
      )}
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=StepperTitle.tsx.map
