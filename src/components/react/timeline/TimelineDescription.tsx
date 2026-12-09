import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface TimelineDescriptionSlots {
  children?: ReactNode;
}

export type TimelineDescriptionAttributes = Omit<ComponentPropsWithRef<"p">, "children">;

export default function TimelineDescription({
  children,
  className,
  style,
  ...attributes
}: TimelineDescriptionSlots & TimelineDescriptionAttributes) {
  return (
    <p
      className={cx("text-sm text-muted-foreground", className)}
      data-timeline-description="true"
      style={style}
      {...attributes}
    >
      {children}
    </p>
  );
}
//# sourceMappingURL=TimelineDescription.tsx.map
