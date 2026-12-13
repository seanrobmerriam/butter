import { cx } from "../_unframework/cx";
import { type FloatingAlign, floatingClasses } from "../lib/floating";
import { moveMenuFocus } from "../lib/menu";
import { contentBase } from "../lib/menu-styles";
import { DropdownMenuContentIdKey, DropdownMenuOpenKey } from "./DropdownMenu";
import {
  type ComponentProps,
  type JSX,
  createMemo,
  mergeProps,
  splitProps,
  useContext,
} from "solid-js";

export interface DropdownMenuContentProps {
  align?: FloatingAlign;
  side?: "bottom" | "left" | "right";
}

export interface DropdownMenuContentSlots {
  children?: JSX.Element;
}

export default function DropdownMenuContent(
  rawProps: DropdownMenuContentProps &
    DropdownMenuContentSlots &
    Omit<ComponentProps<"div">, "align" | "side" | "children" | "style" | "onKeyDown"> & {
      style?: JSX.CSSProperties;
      onKeyDown?: Extract<ComponentProps<"div">["onKeyDown"], (event: never) => void>;
    },
) {
  const props = mergeProps(
    { align: "end", side: "bottom" } satisfies Partial<DropdownMenuContentProps>,
    rawProps,
  );
  const [, others] = splitProps(props, ["align", "side", "children", "class", "onKeyDown"]);

  const closed = createMemo(() => false);
  const open = useContext(DropdownMenuOpenKey) ?? {
    get value() {
      return closed();
    },
  };
  const id = useContext(DropdownMenuContentIdKey);

  return (
    <div
      id={id}
      role="menu"
      tabindex="-1"
      class={cx(
        contentBase,
        floatingClasses(props.side, props.align),
        "m-1",
        open.value ? null : "hidden",
        props.class,
      )}
      data-menu-content="true"
      data-side={props.side}
      data-align={props.align}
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
//# sourceMappingURL=DropdownMenuContent.tsx.map
