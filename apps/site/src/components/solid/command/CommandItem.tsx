import { cx } from "../_unframework/cx";
import { CommandIdKey, type CommandState, CommandStateKey } from "./Command";
import { itemId, matchesQuery } from "./match";
import {
  type ComponentProps,
  type JSX,
  createMemo,
  mergeProps,
  splitProps,
  useContext,
} from "solid-js";

export interface CommandItemProps {
  /** What the Command's `select` reports, and what the query matches. */
  value: string;
  /** More words the query matches. */
  keywords?: string[];
  disabled?: boolean;
}

export interface CommandItemSlots {
  children?: JSX.Element;
}

export default function CommandItem(
  rawProps: CommandItemProps &
    CommandItemSlots &
    Omit<ComponentProps<"div">, "value" | "keywords" | "disabled" | "children" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const defaults: Required<Pick<CommandItemProps, "keywords" | "disabled">> = {
    keywords: [],
    disabled: false,
  };
  const props = mergeProps(defaults, rawProps);
  const [, others] = splitProps(props, ["value", "keywords", "disabled", "children", "class"]);

  const empty = createMemo((): CommandState => ({ query: "", active: "", matches: 0 }));
  const state = useContext(CommandStateKey) ?? {
    get value() {
      return empty();
    },
  };
  const base = useContext(CommandIdKey) ?? "";
  const shown = createMemo(() => matchesQuery(state.value.query, [props.value, ...props.keywords]));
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
      data-value={props.value}
      data-selected={selected() ? "true" : "false"}
      data-disabled={props.disabled ? "true" : undefined}
      role="option"
      aria-selected={selected() ? "true" : "false"}
      aria-disabled={props.disabled ? "true" : undefined}
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=CommandItem.tsx.map
