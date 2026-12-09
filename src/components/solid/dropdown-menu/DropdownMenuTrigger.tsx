import { clickTarget } from "../lib/dom";
import { DropdownMenuContentIdKey, DropdownMenuOpenKey } from "./DropdownMenu";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface DropdownMenuTriggerSlots {
  children?: JSX.Element;
}

export default function DropdownMenuTrigger(
  props: DropdownMenuTriggerSlots &
    Omit<ComponentProps<"span">, "children" | "style" | "onKeyDown"> & {
      style?: JSX.CSSProperties;
      onKeyDown?: Extract<ComponentProps<"span">["onKeyDown"], (event: never) => void>;
    },
) {
  const [, others] = splitProps(props, ["children", "class", "onKeyDown"]);

  const closed = createMemo(() => false);
  const open = useContext(DropdownMenuOpenKey) ?? {
    get value() {
      return closed();
    },
  };
  const contentId = useContext(DropdownMenuContentIdKey);

  return (
    <span
      role="button"
      tabindex="0"
      class={
        props.class ? `inline-flex cursor-pointer ${props.class}` : "inline-flex cursor-pointer"
      }
      data-menu-trigger="true"
      data-state={open.value ? "open" : "closed"}
      aria-haspopup="menu"
      aria-expanded={open.value ? "true" : "false"}
      aria-controls={contentId}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown")
          event.preventDefault();
        if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown")
          clickTarget(event.currentTarget);
        props.onKeyDown?.(event);
      }}
      {...others}
    >
      {props.children}
    </span>
  );
}
//# sourceMappingURL=DropdownMenuTrigger.tsx.map
