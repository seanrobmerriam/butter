import { cx } from "../_unframework/cx";
import { clickTarget } from "../lib/dom";
import { CollapsibleContentIdKey, CollapsibleOpenKey } from "./Collapsible";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface CollapsibleTriggerSlots {
  children?: ReactNode;
}

export type CollapsibleTriggerAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function CollapsibleTrigger({
  children,
  className,
  style,
  onKeyDown,
  ...attributes
}: CollapsibleTriggerSlots & CollapsibleTriggerAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(CollapsibleOpenKey) ?? refObject(closed);
  const contentId = use(CollapsibleContentIdKey);

  return (
    <span
      className={cx("cursor-pointer", className)}
      data-collapsible-trigger="true"
      data-state={open.value ? "open" : "closed"}
      role="button"
      tabIndex={0}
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
//# sourceMappingURL=CollapsibleTrigger.tsx.map
