import { cx } from "../_unframework/cx";
import { type FloatingAlign, type FloatingSide, floatingClasses } from "../lib/floating";
import { PopoverContentIdKey, PopoverOpenKey } from "./Popover";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface PopoverContentProps {
  align?: FloatingAlign;
  side?: FloatingSide;
  /** Pixels between the trigger and the content. */
  sideOffset?: number;
}

export interface PopoverContentSlots {
  children?: ReactNode;
}

export type PopoverContentAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "align" | "side" | "sideOffset" | "children"
>;

export default function PopoverContent({
  align = "center",
  side = "bottom",
  sideOffset = 4,
  children,
  className,
  style,
  ...attributes
}: PopoverContentProps & PopoverContentSlots & PopoverContentAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(PopoverOpenKey) ?? refObject(closed);
  const id = use(PopoverContentIdKey);

  return (
    <div
      id={id}
      className={cx(
        "z-50 w-72 rounded-lg border bg-popover p-4 text-popover-foreground shadow-md outline-none",
        floatingClasses(side, align),
        open.value ? null : "hidden",
        className,
      )}
      style={{ margin: `${sideOffset}px`, ...style }}
      data-popover-content="true"
      data-side={side}
      data-align={align}
      data-state={open.value ? "open" : "closed"}
      role="dialog"
      aria-modal="false"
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
//# sourceMappingURL=PopoverContent.tsx.map
