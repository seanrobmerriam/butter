import { SheetOpenKey } from "./Sheet";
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

  return (
    <div
      class={[
        "fixed inset-0 z-50 bg-overlay/10 backdrop-blur-sm transition-opacity",
        open.value ? null : "hidden",
        className,
      ]}
      data-sheet-overlay="true"
      data-state={open.value ? "open" : "closed"}
      aria-hidden="true"
      style={style}
      {...attributes}
    />
  );
});
//# sourceMappingURL=SheetOverlay.tsx.map
