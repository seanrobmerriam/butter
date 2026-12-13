import { cx } from "../_unframework/cx";
import { TooltipContentIdKey } from "./Tooltip";
import { type ComponentPropsWithRef, type ReactNode, use } from "react";

export interface TooltipTriggerSlots {
  children?: ReactNode;
}

export type TooltipTriggerAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function TooltipTrigger({
  children,
  className,
  style,
  ...attributes
}: TooltipTriggerSlots & TooltipTriggerAttributes) {
  const contentId = use(TooltipContentIdKey);

  return (
    <span
      className={cx("cursor-default", className)}
      data-tooltip-trigger="true"
      tabIndex={0}
      aria-describedby={contentId}
      style={style}
      {...attributes}
    >
      {children}
    </span>
  );
}
//# sourceMappingURL=TooltipTrigger.tsx.map
