import { cx } from "../_unframework/cx";
import { clickTarget } from "../lib/dom";
import { PopoverContentIdKey, PopoverOpenKey } from "./Popover";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface PopoverTriggerSlots {
  children?: ReactNode;
}

export type PopoverTriggerAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function PopoverTrigger({
  children,
  className,
  style,
  onKeyDown,
  ...attributes
}: PopoverTriggerSlots & PopoverTriggerAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(PopoverOpenKey) ?? refObject(closed);
  const contentId = use(PopoverContentIdKey);

  return (
    <span
      className={cx("inline-block cursor-pointer", className)}
      data-popover-trigger="true"
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-expanded={open.value ? "true" : "false"}
      aria-controls={contentId}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") event.preventDefault();
        if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
        onKeyDown?.(event);
      }}
      style={style}
      {...attributes}
    >
      {children}
    </span>
  );
}

/** A provided ref as its consumers read it: a `value` getter over the state. */
function refObject<T>(value: T): { readonly value: T } {
  return {
    get value() {
      return value;
    },
  };
}
//# sourceMappingURL=PopoverTrigger.tsx.map
