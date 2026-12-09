import { clickTarget } from "../lib/dom";
import { CollapsibleContentIdKey, CollapsibleOpenKey } from "./Collapsible";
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
  const open = useContext(CollapsibleOpenKey, (provided?) =>
    provided === undefined ? closed : provided,
  );
  const contentId = useContext(CollapsibleContentIdKey, (provided?) => provided);

  return (
    <span
      class={["cursor-pointer", className]}
      data-collapsible-trigger="true"
      data-state={open.value ? "open" : "closed"}
      role="button"
      tabIndex={0}
      aria-expanded={open.value ? "true" : "false"}
      aria-controls={contentId}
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
//# sourceMappingURL=CollapsibleTrigger.tsx.map
