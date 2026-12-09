import { cx } from "../_unframework/cx";
import { CommandIdKey, type CommandState, CommandStateKey } from "../command/Command";
import { itemId, matchesQuery } from "../command/match";
import HugeIcon from "../icon/HugeIcon";
import { Tick02Icon } from "../icon/icons";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface ComboboxItemProps {
  value: string;
  label?: string;
  description?: string;
  meta?: string;
  disabled?: boolean;
  /** Marks the chosen option with a check. */
  checked?: boolean;
}

export interface ComboboxItemSlots {
  children?: ReactNode;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export type ComboboxItemAttributes = Omit<
  ComponentPropsWithRef<"div">,
  | "value"
  | "label"
  | "description"
  | "meta"
  | "disabled"
  | "checked"
  | "children"
  | "leftIcon"
  | "rightIcon"
>;

export default function ComboboxItem({
  value,
  label,
  description,
  meta,
  disabled = false,
  checked = false,
  children,
  leftIcon,
  rightIcon,
  className,
  style,
  ...attributes
}: ComboboxItemProps & ComboboxItemSlots & ComboboxItemAttributes) {
  const empty = useMemo((): CommandState => ({ query: "", active: "", matches: 0 }), []);
  const state = use(CommandStateKey) ?? refObject(empty);
  const base = use(CommandIdKey) ?? "";
  const shown = useMemo(
    () => matchesQuery(state.value.query, [value, label]),
    [state, value, label],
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
      data-combobox-item="true"
      data-value={value}
      data-label={label}
      data-selected={selected ? "true" : "false"}
      data-disabled={disabled ? "true" : undefined}
      role="option"
      aria-selected={checked ? "true" : "false"}
      aria-disabled={disabled ? "true" : undefined}
      style={style}
      {...attributes}
    >
      {leftIcon}
      <div className="flex min-w-0 flex-1 flex-col">
        {label === undefined ? (
          <span className="truncate">{children}</span>
        ) : (
          <span className="truncate">{label}</span>
        )}
        {description ? (
          <span className="truncate text-sm text-muted-foreground">{description}</span>
        ) : null}
      </div>
      {meta ? <span className="text-xs text-muted-foreground">{meta}</span> : null}
      {rightIcon}
      <HugeIcon
        icon={Tick02Icon}
        size="sm"
        className={cx("text-current transition-opacity", checked ? "opacity-100" : "opacity-0")}
      />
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
//# sourceMappingURL=ComboboxItem.tsx.map
