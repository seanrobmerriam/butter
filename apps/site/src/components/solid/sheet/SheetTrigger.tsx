import { clickTarget } from "../lib/dom";
import { SheetIdsKey, SheetOpenKey } from "./Sheet";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface SheetTriggerSlots {
  children?: JSX.Element;
}

export default function SheetTrigger(
  props: SheetTriggerSlots &
    Omit<ComponentProps<"span">, "children" | "style" | "onKeyDown"> & {
      style?: JSX.CSSProperties;
      onKeyDown?: Extract<ComponentProps<"span">["onKeyDown"], (event: never) => void>;
    },
) {
  const [, others] = splitProps(props, ["children", "class", "onKeyDown"]);

  const closed = createMemo(() => false);
  const open = useContext(SheetOpenKey) ?? {
    get value() {
      return closed();
    },
  };
  const ids = useContext(SheetIdsKey);

  return (
    <span
      data-sheet-trigger="true"
      class={
        props.class ? `inline-block cursor-pointer ${props.class}` : "inline-block cursor-pointer"
      }
      role="button"
      tabindex="0"
      aria-haspopup="dialog"
      aria-expanded={open.value ? "true" : "false"}
      aria-controls={ids?.content}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") event.preventDefault();
        if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
        props.onKeyDown?.(event);
      }}
      {...others}
    >
      {props.children}
    </span>
  );
}
//# sourceMappingURL=SheetTrigger.tsx.map
