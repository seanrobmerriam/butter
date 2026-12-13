import { cx } from "../_unframework/cx";
import { CommandDialogOpenKey } from "./CommandDialog";
import { type ComponentPropsWithRef, use, useMemo } from "react";

export type CommandDialogOverlayAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function CommandDialogOverlay({
  className,
  style,
  ...attributes
}: CommandDialogOverlayAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(CommandDialogOpenKey) ?? refObject(closed);

  return (
    <div
      className={cx(
        "fixed inset-0 z-50 bg-overlay/10 backdrop-blur-sm",
        open.value ? null : "hidden",
        className,
      )}
      data-command-dialog-overlay="true"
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
//# sourceMappingURL=CommandDialogOverlay.tsx.map
