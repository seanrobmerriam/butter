import { CommandIdKey, type CommandState, CommandStateKey } from "./Command";
import { itemId, matchesQuery } from "./match";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export interface CommandItemProps {
  /** What the Command's `select` reports, and what the query matches. */
  value: string;
  /** More words the query matches. */
  keywords?: string[];
  disabled?: boolean;
}

export default component$<
  CommandItemProps &
    Omit<PropsOf<"div">, "value" | "keywords" | "disabled" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ value, keywords = [], disabled = false, class: className, style, ...attributes }) => {
  const empty = useComputed$((): CommandState => ({ query: "", active: "", matches: 0 }));
  const state = useContext(CommandStateKey, (provided?) =>
    provided === undefined ? empty : provided,
  );
  const base = useContext(CommandIdKey, (provided?) => (provided === undefined ? "" : provided));
  const shown = useComputed$(() => matchesQuery(state.value.query, [value, ...keywords]));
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
      data-value={value}
      data-selected={selected.value ? "true" : "false"}
      data-disabled={disabled ? "true" : undefined}
      role="option"
      aria-selected={selected.value ? "true" : "false"}
      aria-disabled={disabled ? "true" : undefined}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=CommandItem.tsx.map
