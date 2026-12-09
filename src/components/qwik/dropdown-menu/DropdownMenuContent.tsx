import { type FloatingAlign, floatingClasses } from "../lib/floating";
import { moveMenuFocus } from "../lib/menu";
import { contentBase } from "../lib/menu-styles";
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

export interface DropdownMenuContentProps {
  align?: FloatingAlign;
  side?: "bottom" | "left" | "right";
}

export default component$<
  DropdownMenuContentProps &
    Omit<PropsOf<"div">, "align" | "side" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ align = "end", side = "bottom", class: className, style, onKeyDown$, ...attributes }) => {
  const closed = useComputed$(() => false);
  const open = useContext(DropdownMenuOpenKey, (provided?) =>
    provided === undefined ? closed : provided,
  );
  const id = useContext(DropdownMenuContentIdKey, (provided?) => provided);

  return (
    <div
      id={id}
      role="menu"
      tabIndex={-1}
      class={[
        contentBase,
        floatingClasses(side, align),
        "m-1",
        open.value ? null : "hidden",
        className,
      ]}
      data-menu-content="true"
      data-side={side}
      data-align={align}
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
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=DropdownMenuContent.tsx.map
