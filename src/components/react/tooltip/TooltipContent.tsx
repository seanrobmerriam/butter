import { cx } from "../_unframework/cx";
import { type FloatingSide, floatingClasses } from "../lib/floating";
import { TooltipContentIdKey, TooltipOpenKey } from "./Tooltip";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface TooltipContentProps {
  side?: FloatingSide;
}

export interface TooltipContentSlots {
  children?: ReactNode;
}

export type TooltipContentAttributes = Omit<ComponentPropsWithRef<"div">, "side" | "children">;

export default function TooltipContent({
  side = "top",
  children,
  className,
  style,
  ...attributes
}: TooltipContentProps & TooltipContentSlots & TooltipContentAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(TooltipOpenKey) ?? refObject(closed);
  const id = use(TooltipContentIdKey);

  return (
    <div
      id={id}
      className={cx(
        "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md whitespace-nowrap m-1",
        floatingClasses(side, "center"),
        open.value ? null : "invisible",
        className,
      )}
      data-tooltip-content="true"
      data-side={side}
      data-state={open.value ? "open" : "closed"}
      role="tooltip"
      style={style}
      {...attributes}
    >
      {children}
    </div>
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
//# sourceMappingURL=TooltipContent.tsx.map
