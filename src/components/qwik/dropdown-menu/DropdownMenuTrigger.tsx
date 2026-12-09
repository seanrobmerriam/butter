import { clickTarget } from "../lib/dom";
import { DropdownMenuContentIdKey, DropdownMenuOpenKey } from "./DropdownMenu";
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
  const open = useContext(DropdownMenuOpenKey, (provided?) =>
    provided === undefined ? closed : provided,
  );
  const contentId = useContext(DropdownMenuContentIdKey, (provided?) => provided);

  return (
    <span
      role="button"
      tabIndex={0}
      class={["inline-flex cursor-pointer", className]}
      data-menu-trigger="true"
      data-state={open.value ? "open" : "closed"}
      aria-haspopup="menu"
      aria-expanded={open.value ? "true" : "false"}
      aria-controls={contentId}
      onKeyDown$={[
        sync$((event: KeyboardEvent) => {
          if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown")
            event.preventDefault();
        }),
        $((event: KeyboardEvent, element: Element) => {
          if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown")
            clickTarget(element);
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
//# sourceMappingURL=DropdownMenuTrigger.tsx.map
