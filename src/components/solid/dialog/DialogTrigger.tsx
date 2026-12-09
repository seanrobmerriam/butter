import { clickTarget } from "../lib/dom";
import { DialogIdsKey, DialogOpenKey } from "./Dialog";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface DialogTriggerSlots {
  children?: JSX.Element;
}

export default function DialogTrigger(
  props: DialogTriggerSlots &
    Omit<ComponentProps<"span">, "children" | "style" | "onKeyDown"> & {
      style?: JSX.CSSProperties;
      onKeyDown?: Extract<ComponentProps<"span">["onKeyDown"], (event: never) => void>;
    },
) {
  const [, others] = splitProps(props, ["children", "class", "onKeyDown"]);

  const closed = createMemo(() => false);
  const open = useContext(DialogOpenKey) ?? {
    get value() {
      return closed();
    },
  };
  const ids = useContext(DialogIdsKey);

  return (
    <span
      data-dialog-trigger="true"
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
//# sourceMappingURL=DialogTrigger.tsx.map
