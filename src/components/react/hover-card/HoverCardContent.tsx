import { cx } from "../_unframework/cx";
import { type FloatingAlign, floatingClasses } from "../lib/floating";
import { HoverCardContentIdKey, HoverCardOpenKey } from "./HoverCard";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface HoverCardContentProps {
  align?: FloatingAlign;
  side?: "top" | "bottom";
  /** Pixels between the trigger and the card. */
  sideOffset?: number;
}

export interface HoverCardContentSlots {
  children?: ReactNode;
}

export type HoverCardContentAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "align" | "side" | "sideOffset" | "children"
>;

export default function HoverCardContent({
  align = "center",
  side = "bottom",
  sideOffset = 4,
  children,
  className,
  style,
  ...attributes
}: HoverCardContentProps & HoverCardContentSlots & HoverCardContentAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(HoverCardOpenKey) ?? refObject(closed);
  const id = use(HoverCardContentIdKey);

  return (
    <div
      id={id}
      className={cx(
        "z-50 w-64 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none",
        floatingClasses(side, align),
        open.value ? null : "hidden",
        className,
      )}
      style={{ margin: `${sideOffset}px 0`, ...style }}
      data-hover-card-content="true"
      data-side={side}
      data-align={align}
      data-state={open.value ? "open" : "closed"}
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
//# sourceMappingURL=HoverCardContent.tsx.map
