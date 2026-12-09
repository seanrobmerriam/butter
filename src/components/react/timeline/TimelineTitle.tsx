import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface TimelineTitleSlots {
  children?: ReactNode;
}

export type TimelineTitleAttributes = Omit<ComponentPropsWithRef<"h3">, "children">;

export default function TimelineTitle({
  children,
  className,
  style,
  ...attributes
}: TimelineTitleSlots & TimelineTitleAttributes) {
  return (
    <h3
      className={cx("text-sm font-medium leading-snug", className)}
      data-timeline-title="true"
      style={style}
      {...attributes}
    >
      {children}
    </h3>
  );
}
//# sourceMappingURL=TimelineTitle.tsx.map
