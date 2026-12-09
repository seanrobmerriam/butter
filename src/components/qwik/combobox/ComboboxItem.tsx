import { CommandIdKey, type CommandState, CommandStateKey } from "../command/Command";
import { itemId, matchesQuery } from "../command/match";
import HugeIcon from "../icon/HugeIcon";
import { Tick02Icon } from "../icon/icons";
import {
  type CSSProperties,
  type ClassList,
  type JSXOutput,
  type PropsOf,
  type QRL,
  Slot,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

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
  leftIcon$?: QRL<() => JSXOutput>;
  rightIcon$?: QRL<() => JSXOutput>;
}

export default component$<
  ComboboxItemProps &
    ComboboxItemSlots &
    Omit<
      PropsOf<"div">,
      | "value"
      | "label"
      | "description"
      | "meta"
      | "disabled"
      | "checked"
      | "leftIcon$"
      | "rightIcon$"
      | "class"
      | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    value,
    label,
    description,
    meta,
    disabled = false,
    checked = false,
    leftIcon$,
    rightIcon$,
    class: className,
    style,
    ...attributes
  }) => {
    const empty = useComputed$((): CommandState => ({ query: "", active: "", matches: 0 }));
    const state = useContext(CommandStateKey, (provided?) =>
      provided === undefined ? empty : provided,
    );
    const base = useContext(CommandIdKey, (provided?) => (provided === undefined ? "" : provided));
    const shown = useComputed$(() => matchesQuery(state.value.query, [value, label]));
    const selected = useComputed$(() => state.value.active === value);

    return (
      <div
        id={itemId(base, value)}
        class={[
          "relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none",
          "hover:bg-accent hover:text-accent-foreground",
          "data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground",
          "data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50",
          shown.value ? null : "hidden",
          className,
        ]}
        data-command-item="true"
        data-combobox-item="true"
        data-value={value}
        data-label={label}
        data-selected={selected.value ? "true" : "false"}
        data-disabled={disabled ? "true" : undefined}
        role="option"
        aria-selected={checked ? "true" : "false"}
        aria-disabled={disabled ? "true" : undefined}
        style={style}
        {...attributes}
      >
        {leftIcon$?.()}
        <div class="flex min-w-0 flex-1 flex-col">
          <>
            {label === undefined ? (
              <span class="truncate">
                <Slot />
              </span>
            ) : (
              <span class="truncate">{label}</span>
            )}
          </>
          {description ? (
            <span class="truncate text-sm text-muted-foreground">{description}</span>
          ) : null}
        </div>
        <>{meta ? <span class="text-xs text-muted-foreground">{meta}</span> : null}</>
        {rightIcon$?.()}
        <HugeIcon
          icon={Tick02Icon}
          size="sm"
          class={["text-current transition-opacity", checked ? "opacity-100" : "opacity-0"]}
        />
      </div>
    );
  },
);
//# sourceMappingURL=ComboboxItem.tsx.map
