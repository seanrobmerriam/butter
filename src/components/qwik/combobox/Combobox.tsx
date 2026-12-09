import Command from "../command/Command";
import CommandEmpty from "../command/CommandEmpty";
import CommandGroup from "../command/CommandGroup";
import CommandList from "../command/CommandList";
import CommandSeparator from "../command/CommandSeparator";
import Popover from "../popover/Popover";
import PopoverContent from "../popover/PopoverContent";
import ComboboxItem from "./ComboboxItem";
import ComboboxTrigger from "./ComboboxTrigger";
import { type ComboboxGroup, findOption } from "./options";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type QRL,
  component$,
  useComputed$,
  useSignal,
} from "@qwik.dev/core";

export interface ComboboxProps {
  /** The options, in groups; one group without a heading for a flat list. */
  groups: ComboboxGroup[];
  /** The value chosen at first, when `v-model:value` isn't bound. */
  defaultValue?: string;
  name?: string;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  disabled?: boolean;
  clearable?: boolean;
  inputGroupControl?: boolean;
}

export interface ComboboxModels {
  value?: string;
  onValueChange$?: QRL<(value: string) => void>;
}

export default component$<
  ComboboxProps &
    ComboboxModels &
    Omit<
      PropsOf<"div">,
      | "groups"
      | "defaultValue"
      | "name"
      | "placeholder"
      | "searchPlaceholder"
      | "emptyMessage"
      | "disabled"
      | "clearable"
      | "inputGroupControl"
      | "value"
      | "onValueChange$"
      | "class"
      | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    groups,
    defaultValue = "",
    name,
    placeholder = "Select an option",
    searchPlaceholder = "Search...",
    emptyMessage = "No results found.",
    disabled = false,
    clearable = false,
    inputGroupControl = false,
    value: valueProp,
    onValueChange$,
    class: className,
    style,
    ...attributes
  }) => {
    const valueLocal = useSignal<string>();
    const value = useComputed$(() => (valueProp === undefined ? valueLocal.value : valueProp));

    const setValue = $(async (next: string) => {
      if (valueProp === undefined) valueLocal.value = next;
      await onValueChange$?.(next);
    });

    const open = useSignal(false);
    const current = useComputed$(() => value.value ?? defaultValue);
    const selected = useComputed$(() => findOption(groups, current.value));

    const choose = $(async (next: string) => {
      await setValue(next);
      open.value = false;
    });

    return (
      <div
        class={["w-full", className]}
        data-combobox="true"
        data-combobox-value={current.value}
        style={style}
        {...attributes}
      >
        <Popover
          open={open.value}
          onOpenChange$={(value) => (open.value = value)}
          class={["w-full"]}
        >
          <ComboboxTrigger
            label={selected.value?.label ?? placeholder}
            disabled={disabled}
            clearable={clearable && selected.value !== undefined}
            inputGroupControl={inputGroupControl}
            onClear$={() => choose("")}
          />
          <PopoverContent align="start" side="bottom" class={["w-full min-w-[220px] p-0"]}>
            <Command class={["rounded-md border-0 shadow-none"]} onSelect$={(next) => choose(next)}>
              <div class="border-b px-3 py-2">
                <input
                  type="text"
                  data-command-input="true"
                  role="combobox"
                  aria-expanded="true"
                  aria-autocomplete="list"
                  aria-haspopup="listbox"
                  autocomplete="off"
                  autoCorrect="off"
                  spellcheck={false}
                  class="flex h-9 w-full border-0 bg-transparent px-0 text-sm outline-none focus:ring-0 placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder={searchPlaceholder}
                />
              </div>
              <CommandList>
                <CommandEmpty>{emptyMessage}</CommandEmpty>
                {groups.map((group, groupIndex) => (
                  <div key={group.heading ?? groupIndex} class="contents">
                    <CommandGroup heading={group.heading}>
                      {group.options.map((option) => (
                        <ComboboxItem
                          key={option.value}
                          value={option.value}
                          label={option.label}
                          description={option.description}
                          meta={option.meta}
                          disabled={option.disabled}
                          checked={option.value === current.value}
                        />
                      ))}
                    </CommandGroup>
                    {groupIndex < groups.length - 1 ? <CommandSeparator /> : null}
                  </div>
                ))}
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
        {name ? (
          <input type="hidden" name={name} value={current.value} data-combobox-input="true" />
        ) : null}
      </div>
    );
  },
);
//# sourceMappingURL=Combobox.tsx.map
