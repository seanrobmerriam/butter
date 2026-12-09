import { cx } from "../_unframework/cx";
import { clickTarget } from "../lib/dom";
import { SheetIdsKey, SheetOpenKey } from "./Sheet";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface SheetTriggerSlots {
  children?: ReactNode;
}

export type SheetTriggerAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function SheetTrigger({
  children,
  className,
  style,
  onKeyDown,
  ...attributes
}: SheetTriggerSlots & SheetTriggerAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(SheetOpenKey) ?? refObject(closed);
  const ids = use(SheetIdsKey);

  return (
    <span
      data-sheet-trigger="true"
      className={cx("inline-block cursor-pointer", className)}
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-expanded={open.value ? "true" : "false"}
      aria-controls={ids?.content}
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
//# sourceMappingURL=SheetTrigger.tsx.map
