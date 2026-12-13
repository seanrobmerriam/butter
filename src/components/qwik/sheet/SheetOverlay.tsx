import { SheetDurationKey, SheetOpenKey } from "./Sheet";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  const closed = useComputed$(() => false);
  const open = useContext(SheetOpenKey, (provided?) =>
    provided === undefined ? closed : provided,
  );
  const standard = useComputed$(() => 500);
  const duration = useContext(SheetDurationKey, (provided?) =>
    provided === undefined ? standard : provided,
  );

  return (
    <div
      class={[
        "fixed inset-0 z-50 bg-overlay/10 backdrop-blur-sm",
        "transition-[opacity,display] transition-discrete motion-reduce:transition-none",
        open.value ? "opacity-100 starting:opacity-0" : "hidden opacity-0",
        className,
      ]}
      style={{ transitionDuration: `${duration.value}ms`, ...style }}
      data-sheet-overlay="true"
      data-state={open.value ? "open" : "closed"}
      aria-hidden="true"
      {...attributes}
    />
  );
});
//# sourceMappingURL=SheetOverlay.tsx.map
