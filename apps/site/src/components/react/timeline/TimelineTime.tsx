import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface TimelineTimeProps {
  datetime?: string;
}

export interface TimelineTimeSlots {
  children?: ReactNode;
}

export type TimelineTimeAttributes = Omit<ComponentPropsWithRef<"time">, "datetime" | "children">;

export default function TimelineTime({
  datetime,
  children,
  className,
  style,
  ...attributes
}: TimelineTimeProps & TimelineTimeSlots & TimelineTimeAttributes) {
  return (
    <time
      className={cx("text-xs text-muted-foreground", className)}
      dateTime={datetime}
      data-timeline-time="true"
      style={style}
      {...attributes}
    >
      {children}
    </time>
  );
}
//# sourceMappingURL=TimelineTime.tsx.map
