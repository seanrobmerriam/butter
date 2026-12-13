import { cx } from "../_unframework/cx";
import { SheetDurationKey, SheetOpenKey } from "./Sheet";
import { type ComponentPropsWithRef, use, useMemo } from "react";

export type SheetOverlayAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function SheetOverlay({ className, style, ...attributes }: SheetOverlayAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(SheetOpenKey) ?? refObject(closed);
  const standard = useMemo(() => 500, []);
  const duration = use(SheetDurationKey) ?? refObject(standard);

  return (
    <div
      className={cx(
        "fixed inset-0 z-50 bg-overlay/10 backdrop-blur-sm",
        "transition-[opacity,display] transition-discrete motion-reduce:transition-none",
        open.value ? "opacity-100 starting:opacity-0" : "hidden opacity-0",
        className,
      )}
      style={{ transitionDuration: `${duration.value}ms`, ...style }}
      data-sheet-overlay="true"
      data-state={open.value ? "open" : "closed"}
      aria-hidden="true"
      {...attributes}
    />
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
//# sourceMappingURL=SheetOverlay.tsx.map
