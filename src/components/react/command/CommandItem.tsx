import { cx } from "../_unframework/cx";
import { CommandIdKey, type CommandState, CommandStateKey } from "./Command";
import { itemId, matchesQuery } from "./match";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface CommandItemProps {
  /** What the Command's `select` reports, and what the query matches. */
  value: string;
  /** More words the query matches. */
  keywords?: string[];
  disabled?: boolean;
}

export interface CommandItemSlots {
  children?: ReactNode;
}

export type CommandItemAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "value" | "keywords" | "disabled" | "children"
>;

export default function CommandItem({
  value,
  keywords = [],
  disabled = false,
  children,
  className,
  style,
  ...attributes
}: CommandItemProps & CommandItemSlots & CommandItemAttributes) {
  const empty = useMemo((): CommandState => ({ query: "", active: "", matches: 0 }), []);
  const state = use(CommandStateKey) ?? refObject(empty);
  const base = use(CommandIdKey) ?? "";
  const shown = useMemo(
    () => matchesQuery(state.value.query, [value, ...keywords]),
    [state, value, keywords],
  );
  const selected = useMemo(() => state.value.active === value, [state, value]);

  return (
    <div
      id={itemId(base, value)}
      className={cx(
        "relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none",
        "hover:bg-accent hover:text-accent-foreground",
        "data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground",
        "data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50",
        shown ? null : "hidden",
        className,
      )}
      data-command-item="true"
      data-value={value}
      data-selected={selected ? "true" : "false"}
      data-disabled={disabled ? "true" : undefined}
      role="option"
      aria-selected={selected ? "true" : "false"}
      aria-disabled={disabled ? "true" : undefined}
      style={style}
      {...attributes}
    >
      {children}
    </div>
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
//# sourceMappingURL=CommandItem.tsx.map
