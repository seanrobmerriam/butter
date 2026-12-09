import { cx } from "../_unframework/cx";
import { itemBase, subTriggerOpen } from "../lib/menu-styles";
import { ContextMenuSubContentIdKey, ContextMenuSubOpenKey } from "./ContextMenuSub";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface ContextMenuSubTriggerProps {
  disabled?: boolean;
  /** Indents the item to line up with checkbox and radio items. */
  inset?: boolean;
}

export interface ContextMenuSubTriggerSlots {
  children?: ReactNode;
}

export type ContextMenuSubTriggerAttributes = Omit<
  ComponentPropsWithRef<"button">,
  "disabled" | "inset" | "children"
>;

export default function ContextMenuSubTrigger({
  disabled = false,
  inset = false,
  children,
  className,
  style,
  ...attributes
}: ContextMenuSubTriggerProps & ContextMenuSubTriggerSlots & ContextMenuSubTriggerAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(ContextMenuSubOpenKey) ?? refObject(closed);
  const contentId = use(ContextMenuSubContentIdKey);

  return (
    <button
      type="button"
      role="menuitem"
      disabled={disabled}
      tabIndex={-1}
      aria-haspopup="menu"
      aria-expanded={open.value ? "true" : "false"}
      aria-controls={contentId}
      data-menu-item="true"
      data-menu-sub-trigger="true"
      data-state={open.value ? "open" : "closed"}
      data-disabled={disabled ? "" : undefined}
      className={cx(itemBase, subTriggerOpen, inset ? "pl-8" : null, className)}
      style={style}
      {...attributes}
    >
      {children}
      <svg
        className="ml-auto size-4"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </button>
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
//# sourceMappingURL=ContextMenuSubTrigger.tsx.map
