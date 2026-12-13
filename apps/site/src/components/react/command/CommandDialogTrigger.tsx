import { cx } from "../_unframework/cx";
import { clickTarget } from "../lib/dom";
import { CommandDialogIdsKey, CommandDialogOpenKey } from "./CommandDialog";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface CommandDialogTriggerSlots {
  children?: ReactNode;
}

export type CommandDialogTriggerAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function CommandDialogTrigger({
  children,
  className,
  style,
  onKeyDown,
  ...attributes
}: CommandDialogTriggerSlots & CommandDialogTriggerAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(CommandDialogOpenKey) ?? refObject(closed);
  const ids = use(CommandDialogIdsKey);

  return (
    <span
      data-command-dialog-trigger="true"
      className={cx("inline-block cursor-pointer", className)}
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-expanded={open.value ? "true" : "false"}
      aria-controls={ids?.content}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") event.preventDefault();
        if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
        onKeyDown?.(event);
      }}
      style={style}
      {...attributes}
    >
      {children}
    </span>
  );
}

/** A provided ref as its consumers read it: a `value` getter over the state. */
function refObject<T>(value: T): { readonly value: T } {
  return {
    get value() {
      return value;
    },
  };
}
//# sourceMappingURL=CommandDialogTrigger.tsx.map
