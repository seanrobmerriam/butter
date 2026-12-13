import { CollapsibleContentIdKey, CollapsibleOpenKey } from "./Collapsible";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  const closed = useComputed$(() => false);
  const open = useContext(CollapsibleOpenKey, (provided?) =>
    provided === undefined ? closed : provided,
  );
  const id = useContext(CollapsibleContentIdKey, (provided?) => provided);

  return (
    <div
      id={id}
      class={["overflow-hidden", open.value ? null : "hidden", className]}
      data-collapsible-content="true"
      data-state={open.value ? "open" : "closed"}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=CollapsibleContent.tsx.map
