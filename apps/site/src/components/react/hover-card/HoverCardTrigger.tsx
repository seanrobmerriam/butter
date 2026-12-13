import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface HoverCardTriggerSlots {
  children?: ReactNode;
}

export type HoverCardTriggerAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function HoverCardTrigger({
  children,
  className,
  style,
  ...attributes
}: HoverCardTriggerSlots & HoverCardTriggerAttributes) {
  return (
    <span
      className={cx("cursor-pointer", className)}
      data-hover-card-trigger="true"
      style={style}
      {...attributes}
    >
      {children}
    </span>
  );
}
//# sourceMappingURL=HoverCardTrigger.tsx.map
