import { moveMenuFocus } from "../lib/menu";
import { subContentBase } from "../lib/menu-styles";
import { DropdownMenuSubContentIdKey, DropdownMenuSubOpenKey } from "./DropdownMenuSub";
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
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, onKeyDown$, ...attributes }) => {
  const closed = useComputed$(() => false);
  const open = useContext(DropdownMenuSubOpenKey, (provided?) =>
    provided === undefined ? closed : provided,
  );
  const id = useContext(DropdownMenuSubContentIdKey, (provided?) => provided);

  return (
    <div
      id={id}
      role="menu"
      tabIndex={-1}
      data-menu-sub-content="true"
      data-state={open.value ? "open" : "closed"}
      class={[subContentBase, open.value ? null : "hidden", className]}
      onKeyDown$={[
        sync$((event: KeyboardEvent) => {
          if (
            event.key === "ArrowDown" ||
            event.key === "ArrowUp" ||
            event.key === "Home" ||
            event.key === "End"
          )
            event.preventDefault();
        }),
        $((event: KeyboardEvent, element: Element) => {
          moveMenuFocus(element, event.key, event.target);
        }),
        onKeyDown$,
      ]}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=DropdownMenuSubContent.tsx.map
