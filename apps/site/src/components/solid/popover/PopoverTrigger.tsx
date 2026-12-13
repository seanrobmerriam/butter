import { clickTarget } from "../lib/dom";
import { PopoverContentIdKey, PopoverOpenKey } from "./Popover";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface PopoverTriggerSlots {
  children?: JSX.Element;
}

export default function PopoverTrigger(
  props: PopoverTriggerSlots &
    Omit<ComponentProps<"span">, "children" | "style" | "onKeyDown"> & {
      style?: JSX.CSSProperties;
      onKeyDown?: Extract<ComponentProps<"span">["onKeyDown"], (event: never) => void>;
    },
) {
  const [, others] = splitProps(props, ["children", "class", "onKeyDown"]);

  const closed = createMemo(() => false);
  const open = useContext(PopoverOpenKey) ?? {
    get value() {
      return closed();
    },
  };
  const contentId = useContext(PopoverContentIdKey);

  return (
    <span
      class={
        props.class ? `inline-block cursor-pointer ${props.class}` : "inline-block cursor-pointer"
      }
      data-popover-trigger="true"
      role="button"
      tabindex="0"
      aria-haspopup="dialog"
      aria-expanded={open.value ? "true" : "false"}
      aria-controls={contentId}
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
//# sourceMappingURL=PopoverTrigger.tsx.map
