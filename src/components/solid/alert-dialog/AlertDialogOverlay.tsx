import { cx } from "../_unframework/cx";
import { AlertDialogOpenKey } from "./AlertDialog";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export default function AlertDialogOverlay(
  props: Omit<ComponentProps<"div">, "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["class"]);

  const closed = createMemo(() => false);
  const open = useContext(AlertDialogOpenKey) ?? {
    get value() {
      return closed();
    },
  };

  return (
    <div
      class={cx(
        "fixed inset-0 z-50 bg-overlay/10 backdrop-blur-sm",
        open.value ? null : "hidden",
        props.class,
      )}
      data-alert-dialog-overlay="true"
      data-state={open.value ? "open" : "closed"}
      aria-hidden="true"
      {...others}
    />
  );
}
//# sourceMappingURL=AlertDialogOverlay.tsx.map
