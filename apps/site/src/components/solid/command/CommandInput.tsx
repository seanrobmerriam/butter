import { scopeAttributes } from "../_unframework/scopeAttributes";
import HugeIcon from "../icon/HugeIcon";
import { Search01Icon } from "../icon/icons";
import { CommandIdKey, type CommandState, CommandStateKey } from "./Command";
import { itemId } from "./match";
import {
  type ComponentProps,
  type JSX,
  createMemo,
  mergeProps,
  splitProps,
  useContext,
} from "solid-js";

export interface CommandInputProps {
  placeholder?: string;
}

export default function CommandInput(
  rawProps: CommandInputProps &
    Omit<ComponentProps<"input">, "placeholder" | "style" | "ref"> & {
      style?: JSX.CSSProperties;
    } & Pick<ComponentProps<"div">, "ref">,
) {
  const props = mergeProps(
    { placeholder: "Search..." } satisfies Partial<CommandInputProps>,
    rawProps,
  );
  const [, rest] = splitProps(props, ["placeholder", "ref", "class"]);

  const empty = createMemo((): CommandState => ({ query: "", active: "", matches: 0 }));
  const state = useContext(CommandStateKey) ?? {
    get value() {
      return empty();
    },
  };
  const base = useContext(CommandIdKey) ?? "";

  return (
    <div class="flex items-center gap-2 border-b px-3" {...scopeAttributes(props)} ref={props.ref}>
      <HugeIcon icon={Search01Icon} class="size-4 shrink-0 text-muted-foreground" />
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
        autocorrect="off"
        spellcheck="false"
        class={
          props.class
            ? `flex h-10 w-full border-0 bg-transparent text-sm outline-none focus:ring-0 placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 ${props.class}`
            : "flex h-10 w-full border-0 bg-transparent text-sm outline-none focus:ring-0 placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
        }
        placeholder={props.placeholder}
        {...restAttributes(rest)}
      />
    </div>
  );
}

/** What the consumer passes, but the scope attributes of the styled parents, which the root keeps. */
function restAttributes(rest: object): Record<string, unknown> {
  const attributes: Record<string, unknown> = {};
  for (const [name, value] of Object.entries(rest)) {
    if (!name.startsWith("data-uf-")) attributes[name] = value;
  }
  return attributes;
}
//# sourceMappingURL=CommandInput.tsx.map
