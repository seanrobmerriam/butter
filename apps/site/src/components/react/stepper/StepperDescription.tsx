import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface StepperDescriptionSlots {
  children?: ReactNode;
}

export type StepperDescriptionAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function StepperDescription({
  children,
  className,
  style,
  ...attributes
}: StepperDescriptionSlots & StepperDescriptionAttributes) {
  return (
    <div className={cx("text-xs text-muted-foreground", className)} style={style} {...attributes}>
      {children}
    </div>
  );
}
//# sourceMappingURL=StepperDescription.tsx.map
