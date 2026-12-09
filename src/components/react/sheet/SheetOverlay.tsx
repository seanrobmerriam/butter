import { cx } from "../_unframework/cx";
import { SheetOpenKey } from "./Sheet";
import { type ComponentPropsWithRef, use, useMemo } from "react";

export type SheetOverlayAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function SheetOverlay({ className, style, ...attributes }: SheetOverlayAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(SheetOpenKey) ?? refObject(closed);

  return (
    <div
      className={cx(
        "fixed inset-0 z-50 bg-overlay/10 backdrop-blur-sm transition-opacity",
        open.value ? null : "hidden",
        className,
      )}
      data-sheet-overlay="true"
      data-state={open.value ? "open" : "closed"}
      aria-hidden="true"
      style={style}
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
