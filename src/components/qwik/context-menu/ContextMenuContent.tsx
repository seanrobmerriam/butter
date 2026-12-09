import { moveMenuFocus } from "../lib/menu";
import { contentBase } from "../lib/menu-styles";
import {
  ContextMenuOpenKey,
  type ContextMenuPosition,
  ContextMenuPositionKey,
} from "./ContextMenu";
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
  const open = useContext(ContextMenuOpenKey, (provided?) =>
    provided === undefined ? closed : provided,
  );
  const origin = useComputed$((): ContextMenuPosition => ({ x: 0, y: 0 }));
  const position = useContext(ContextMenuPositionKey, (provided?) =>
    provided === undefined ? origin : provided,
  );

  return (
    <div
      role="menu"
      tabIndex={-1}
      class={[contentBase, "fixed", open.value ? null : "hidden", className]}
      style={{ left: `${position.value.x}px`, top: `${position.value.y}px`, ...style }}
      data-menu-content="true"
      data-state={open.value ? "open" : "closed"}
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
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=ContextMenuContent.tsx.map
