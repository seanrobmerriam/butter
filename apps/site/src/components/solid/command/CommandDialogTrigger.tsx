import { clickTarget } from "../lib/dom";
import { CommandDialogIdsKey, CommandDialogOpenKey } from "./CommandDialog";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface CommandDialogTriggerSlots {
  children?: JSX.Element;
}

export default function CommandDialogTrigger(
  props: CommandDialogTriggerSlots &
    Omit<ComponentProps<"span">, "children" | "style" | "onKeyDown"> & {
      style?: JSX.CSSProperties;
      onKeyDown?: Extract<ComponentProps<"span">["onKeyDown"], (event: never) => void>;
    },
) {
  const [, others] = splitProps(props, ["children", "class", "onKeyDown"]);

  const closed = createMemo(() => false);
  const open = useContext(CommandDialogOpenKey) ?? {
    get value() {
      return closed();
    },
  };
  const ids = useContext(CommandDialogIdsKey);

  return (
    <span
      data-command-dialog-trigger="true"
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
//# sourceMappingURL=CommandDialogTrigger.tsx.map
