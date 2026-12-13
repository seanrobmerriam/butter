import { cx } from "../_unframework/cx";
import { SheetDurationKey, SheetOpenKey } from "./Sheet";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export default function SheetOverlay(
  props: Omit<ComponentProps<"div">, "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["class", "style"]);

  const closed = createMemo(() => false);
  const open = useContext(SheetOpenKey) ?? {
    get value() {
      return closed();
    },
  };
  const standard = createMemo(() => 500);
  const duration = useContext(SheetDurationKey) ?? {
    get value() {
      return standard();
    },
  };

  return (
    <div
      class={cx(
        "fixed inset-0 z-50 bg-overlay/10 backdrop-blur-sm",
        "transition-[opacity,display] transition-discrete motion-reduce:transition-none",
        open.value ? "opacity-100 starting:opacity-0" : "hidden opacity-0",
        props.class,
      )}
      style={{ ...{ "transition-duration": `${duration.value}ms` }, ...props.style }}
      data-sheet-overlay="true"
      data-state={open.value ? "open" : "closed"}
      aria-hidden="true"
      {...others}
    />
  );
}
//# sourceMappingURL=SheetOverlay.tsx.map
