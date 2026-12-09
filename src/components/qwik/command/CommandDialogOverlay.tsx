import { CommandDialogOpenKey } from "./CommandDialog";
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
  const open = useContext(CommandDialogOpenKey, (provided?) =>
    provided === undefined ? closed : provided,
  );

  return (
    <div
      class={[
        "fixed inset-0 z-50 bg-overlay/10 backdrop-blur-sm",
        open.value ? null : "hidden",
        className,
      ]}
      data-command-dialog-overlay="true"
      data-state={open.value ? "open" : "closed"}
      aria-hidden="true"
      style={style}
      {...attributes}
    />
  );
});
//# sourceMappingURL=CommandDialogOverlay.tsx.map
