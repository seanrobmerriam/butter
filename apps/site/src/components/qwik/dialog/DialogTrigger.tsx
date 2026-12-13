import { clickTarget } from "../lib/dom";
import { DialogIdsKey, DialogOpenKey } from "./Dialog";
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
  const open = useContext(DialogOpenKey, (provided?) =>
    provided === undefined ? closed : provided,
  );
  const ids = useContext(DialogIdsKey, (provided?) => provided);

  return (
    <span
      data-dialog-trigger="true"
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
//# sourceMappingURL=DialogTrigger.tsx.map
