import { cx } from "../_unframework/cx";
import { scopeAttributes } from "../_unframework/scopeAttributes";
import HugeIcon from "../icon/HugeIcon";
import { Search01Icon } from "../icon/icons";
import { CommandIdKey, type CommandState, CommandStateKey } from "./Command";
import { itemId } from "./match";
import { type ComponentPropsWithoutRef, type Ref, use, useMemo } from "react";

export interface CommandInputProps {
  placeholder?: string;
}

export type CommandInputAttributes = Omit<
  ComponentPropsWithoutRef<"input">,
  "placeholder" | "children"
> & { ref?: Ref<HTMLDivElement> };

export default function CommandInput({
  placeholder = "Search...",
  className,
  style,
  ref,
  ...attributes
}: CommandInputProps & CommandInputAttributes) {
  const empty = useMemo((): CommandState => ({ query: "", active: "", matches: 0 }), []);
  const state = use(CommandStateKey) ?? refObject(empty);
  const base = use(CommandIdKey) ?? "";

  return (
    <div
      className="flex items-center gap-2 border-b px-3"
      {...scopeAttributes(attributes)}
      ref={ref}
    >
      <HugeIcon icon={Search01Icon} className="size-4 shrink-0 text-muted-foreground" />
      <input
        type="text"
        data-command-input="true"
        role="combobox"
        aria-expanded="true"
        aria-autocomplete="list"
        aria-haspopup="listbox"
        aria-controls={`${base}-list`}
        aria-activedescendant={state.value.active ? itemId(base, state.value.active) : undefined}
        autoComplete="off"
        autoCorrect="off"
        spellCheck="false"
        className={cx(
          "flex h-10 w-full border-0 bg-transparent text-sm outline-none focus:ring-0 placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        placeholder={placeholder}
        style={style}
        {...restAttributes(attributes)}
      />
    </div>
  );
}

/** What the consumer passes, but the scope attributes of its styled parents, which the root keeps. */
function restAttributes<T extends object>(props: T): T {
  const rest = { ...props };
  for (const key of Object.keys(rest)) {
    if (key.startsWith("data-uf-")) Reflect.deleteProperty(rest, key);
  }
  return rest;
}

/** A provided ref as its consumers read it: a `value` getter over the state. */
function refObject<T>(value: T): { readonly value: T } {
  return {
    get value() {
      return value;
    },
  };
}
//# sourceMappingURL=CommandInput.tsx.map
