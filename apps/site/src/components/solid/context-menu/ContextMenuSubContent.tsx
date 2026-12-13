import { cx } from "../_unframework/cx";
import { moveMenuFocus } from "../lib/menu";
import { subContentBase } from "../lib/menu-styles";
import { ContextMenuSubContentIdKey, ContextMenuSubOpenKey } from "./ContextMenuSub";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface ContextMenuSubContentSlots {
  children?: JSX.Element;
}

export default function ContextMenuSubContent(
  props: ContextMenuSubContentSlots &
    Omit<ComponentProps<"div">, "children" | "style" | "onKeyDown"> & {
      style?: JSX.CSSProperties;
      onKeyDown?: Extract<ComponentProps<"div">["onKeyDown"], (event: never) => void>;
    },
) {
  const [, others] = splitProps(props, ["children", "class", "onKeyDown"]);

  const closed = createMemo(() => false);
  const open = useContext(ContextMenuSubOpenKey) ?? {
    get value() {
      return closed();
    },
  };
  const id = useContext(ContextMenuSubContentIdKey);

  return (
    <div
      id={id}
      role="menu"
      tabindex="-1"
      data-menu-sub-content="true"
      data-state={open.value ? "open" : "closed"}
      class={cx(subContentBase, open.value ? null : "hidden", props.class)}
      onKeyDown={(event) => {
        if (
          event.key === "ArrowDown" ||
          event.key === "ArrowUp" ||
          event.key === "Home" ||
          event.key === "End"
        )
          event.preventDefault();
        moveMenuFocus(event.currentTarget, event.key, event.target);
        props.onKeyDown?.(event);
      }}
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=ContextMenuSubContent.tsx.map
