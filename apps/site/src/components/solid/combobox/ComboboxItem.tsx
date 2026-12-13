import { cx } from "../_unframework/cx";
import { CommandIdKey, type CommandState, CommandStateKey } from "../command/Command";
import { itemId, matchesQuery } from "../command/match";
import HugeIcon from "../icon/HugeIcon";
import { Tick02Icon } from "../icon/icons";
import {
  type ComponentProps,
  type JSX,
  Match,
  Show,
  Switch,
  createMemo,
  mergeProps,
  splitProps,
  useContext,
} from "solid-js";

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
  children?: JSX.Element;
  leftIcon?: JSX.Element;
  rightIcon?: JSX.Element;
}

export default function ComboboxItem(
  rawProps: ComboboxItemProps &
    ComboboxItemSlots &
    Omit<
      ComponentProps<"div">,
      | "value"
      | "label"
      | "description"
      | "meta"
      | "disabled"
      | "checked"
      | "children"
      | "leftIcon"
      | "rightIcon"
      | "style"
    > & { style?: JSX.CSSProperties },
) {
  const props = mergeProps(
    { disabled: false, checked: false } satisfies Partial<ComboboxItemProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "value",
    "label",
    "description",
    "meta",
    "disabled",
    "checked",
    "children",
    "leftIcon",
    "rightIcon",
    "class",
  ]);

  const empty = createMemo((): CommandState => ({ query: "", active: "", matches: 0 }));
  const state = useContext(CommandStateKey) ?? {
    get value() {
      return empty();
    },
  };
  const base = useContext(CommandIdKey) ?? "";
  const shown = createMemo(() => matchesQuery(state.value.query, [props.value, props.label]));
  const selected = createMemo(() => state.value.active === props.value);

  return (
    <div
      id={itemId(base, props.value)}
      class={cx(
        "relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none",
        "hover:bg-accent hover:text-accent-foreground",
        "data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground",
        "data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50",
        shown() ? null : "hidden",
        props.class,
      )}
      data-command-item="true"
      data-combobox-item="true"
      data-value={props.value}
      data-label={props.label}
      data-selected={selected() ? "true" : "false"}
      data-disabled={props.disabled ? "true" : undefined}
      role="option"
      aria-selected={props.checked ? "true" : "false"}
      aria-disabled={props.disabled ? "true" : undefined}
      {...others}
    >
      {props.leftIcon}
      <div class="flex min-w-0 flex-1 flex-col">
        <Switch>
          <Match when={props.label === undefined}>
            <span class="truncate">{props.children}</span>
          </Match>
          <Match when={props.label === undefined ? undefined : { label: props.label }}>
            {(narrowed) => <span class="truncate">{narrowed().label}</span>}
          </Match>
        </Switch>
        <Show when={props.description}>
          {(description) => (
            <span class="truncate text-sm text-muted-foreground">{description()}</span>
          )}
        </Show>
      </div>
      <Show when={props.meta}>
        {(meta) => <span class="text-xs text-muted-foreground">{meta()}</span>}
      </Show>
      {props.rightIcon}
      <HugeIcon
        icon={Tick02Icon}
        size="sm"
        class={cx("text-current transition-opacity", props.checked ? "opacity-100" : "opacity-0")}
      />
    </div>
  );
}
//# sourceMappingURL=ComboboxItem.tsx.map
