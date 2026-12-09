import { cx } from "../_unframework/cx";
import { clickTarget } from "../lib/dom";
import { DropdownMenuContentIdKey, DropdownMenuOpenKey } from "./DropdownMenu";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface DropdownMenuTriggerSlots {
  children?: ReactNode;
}

export type DropdownMenuTriggerAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function DropdownMenuTrigger({
  children,
  className,
  style,
  onKeyDown,
  ...attributes
}: DropdownMenuTriggerSlots & DropdownMenuTriggerAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(DropdownMenuOpenKey) ?? refObject(closed);
  const contentId = use(DropdownMenuContentIdKey);

  return (
    <span
      role="button"
      tabIndex={0}
      className={cx("inline-flex cursor-pointer", className)}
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
//# sourceMappingURL=DropdownMenuTrigger.tsx.map
