import { clickTarget } from "../lib/dom";
import { CommandDialogIdsKey, CommandDialogOpenKey } from "./CommandDialog";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  sync$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"span">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, onKeyDown$, ...attributes }) => {
  const closed = useComputed$(() => false);
  const open = useContext(CommandDialogOpenKey, (provided?) =>
    provided === undefined ? closed : provided,
  );
  const ids = useContext(CommandDialogIdsKey, (provided?) => provided);

  return (
    <span
      data-command-dialog-trigger="true"
      class={["inline-block cursor-pointer", className]}
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-expanded={open.value ? "true" : "false"}
      aria-controls={ids?.content}
      onKeyDown$={[
        sync$((event: KeyboardEvent) => {
          if (event.key === "Enter" || event.key === " ") event.preventDefault();
        }),
        $((event: KeyboardEvent, element: Element) => {
          if (event.key === "Enter" || event.key === " ") clickTarget(element);
        }),
        onKeyDown$,
      ]}
      style={style}
      {...attributes}
    >
      <Slot />
    </span>
  );
});
//# sourceMappingURL=CommandDialogTrigger.tsx.map
