import { clickTarget } from "../lib/dom";
import { CollapsibleContentIdKey, CollapsibleOpenKey } from "./Collapsible";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface CollapsibleTriggerSlots {
  children?: JSX.Element;
}

export default function CollapsibleTrigger(
  props: CollapsibleTriggerSlots &
    Omit<ComponentProps<"span">, "children" | "style" | "onKeyDown"> & {
      style?: JSX.CSSProperties;
      onKeyDown?: Extract<ComponentProps<"span">["onKeyDown"], (event: never) => void>;
    },
) {
  const [, others] = splitProps(props, ["children", "class", "onKeyDown"]);

  const closed = createMemo(() => false);
  const open = useContext(CollapsibleOpenKey) ?? {
    get value() {
      return closed();
    },
  };
  const contentId = useContext(CollapsibleContentIdKey);

  return (
    <span
      class={props.class ? `cursor-pointer ${props.class}` : "cursor-pointer"}
      data-collapsible-trigger="true"
      data-state={open.value ? "open" : "closed"}
      role="button"
      tabindex="0"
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
//# sourceMappingURL=CollapsibleTrigger.tsx.map
