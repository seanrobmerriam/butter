import { cx } from "../_unframework/cx";
import { moveMenuFocus } from "../lib/menu";
import { contentBase } from "../lib/menu-styles";
import {
  ContextMenuOpenKey,
  type ContextMenuPosition,
  ContextMenuPositionKey,
} from "./ContextMenu";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface ContextMenuContentSlots {
  children?: JSX.Element;
}

export default function ContextMenuContent(
  props: ContextMenuContentSlots &
    Omit<ComponentProps<"div">, "children" | "style" | "onKeyDown"> & {
      style?: JSX.CSSProperties;
      onKeyDown?: Extract<ComponentProps<"div">["onKeyDown"], (event: never) => void>;
    },
) {
  const [, others] = splitProps(props, ["children", "class", "style", "onKeyDown"]);

  const closed = createMemo(() => false);
  const open = useContext(ContextMenuOpenKey) ?? {
    get value() {
      return closed();
    },
  };
  const origin = createMemo((): ContextMenuPosition => ({ x: 0, y: 0 }));
  const position = useContext(ContextMenuPositionKey) ?? {
    get value() {
      return origin();
    },
  };

  return (
    <div
      role="menu"
      tabindex="-1"
      class={cx(contentBase, "fixed", open.value ? null : "hidden", props.class)}
      style={{ ...{ left: `${position.value.x}px`, top: `${position.value.y}px` }, ...props.style }}
      data-menu-content="true"
      data-state={open.value ? "open" : "closed"}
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
//# sourceMappingURL=ContextMenuContent.tsx.map
