import { scopeAttributes } from "../_unframework/scopeAttributes";
import HugeIcon from "../icon/HugeIcon";
import { Search01Icon } from "../icon/icons";
import { CommandIdKey, type CommandState, CommandStateKey } from "./Command";
import { itemId } from "./match";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type Signal,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export interface CommandInputProps {
  placeholder?: string;
}

export default component$<
  CommandInputProps &
    Omit<PropsOf<"input">, "placeholder" | "class" | "style" | "ref"> & {
      class?: ClassList;
      style?: CSSProperties;
      ref?: Signal<Element | undefined>;
    }
>(({ placeholder = "Search...", class: className, style, ref, ...attributes }) => {
  const empty = useComputed$((): CommandState => ({ query: "", active: "", matches: 0 }));
  const state = useContext(CommandStateKey, (provided?) =>
    provided === undefined ? empty : provided,
  );
  const base = useContext(CommandIdKey, (provided?) => (provided === undefined ? "" : provided));

  return (
    <div class="flex items-center gap-2 border-b px-3" {...scopeAttributes(attributes)} ref={ref}>
      <HugeIcon icon={Search01Icon} class={["size-4 shrink-0 text-muted-foreground"]} />
      <input
        type="text"
        data-command-input="true"
        role="combobox"
        aria-expanded="true"
        aria-autocomplete="list"
        aria-haspopup="listbox"
        aria-controls={`${base}-list`}
        aria-activedescendant={state.value.active ? itemId(base, state.value.active) : undefined}
        autocomplete="off"
        autoCorrect="off"
        spellcheck={false}
        class={[
          "flex h-10 w-full border-0 bg-transparent text-sm outline-none focus:ring-0 placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
          className,
        ]}
        placeholder={placeholder}
        style={style}
        {...restAttributes(attributes)}
      />
    </div>
  );
});

/** What the consumer passes, but the scope attributes its root keeps. */
function restAttributes(attributes: PropsOf<"input">): PropsOf<"input"> {
  return Object.fromEntries(
    Object.entries(attributes).filter(([key]) => !key.startsWith("data-uf-")),
  );
}
//# sourceMappingURL=CommandInput.tsx.map
