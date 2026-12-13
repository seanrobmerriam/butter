import { KeyedFor } from "../_unframework/KeyedFor";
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
  type ComponentProps,
  type JSX,
  Show,
  createMemo,
  createSignal,
  mergeProps,
  splitProps,
} from "solid-js";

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
  onValueChange?: (value: string) => void;
}

export default function Combobox(
  rawProps: ComboboxProps &
    ComboboxModels &
    Omit<
      ComponentProps<"div">,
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
      | "style"
    > & { style?: JSX.CSSProperties },
) {
  const props = mergeProps(
    {
      defaultValue: "",
      placeholder: "Select an option",
      searchPlaceholder: "Search...",
      emptyMessage: "No results found.",
      disabled: false,
      clearable: false,
      inputGroupControl: false,
    } satisfies Partial<ComboboxProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "groups",
    "defaultValue",
    "name",
    "placeholder",
    "searchPlaceholder",
    "emptyMessage",
    "disabled",
    "clearable",
    "inputGroupControl",
    "value",
    "onValueChange",
    "class",
  ]);

  const [localValue, setLocalValue] = createSignal<string>();
  const value = () => (props.value === undefined ? localValue() : props.value);

  function setValue(next: string) {
    setLocalValue(next);
    props.onValueChange?.(next);
  }

  const [open, setOpen] = createSignal(false);
  const current = createMemo(() => value() ?? props.defaultValue);
  const selected = createMemo(() => findOption(props.groups, current()));

  function choose(next: string) {
    setValue(next);
    setOpen(false);
  }

  return (
    <div
      class={props.class ? `w-full ${props.class}` : "w-full"}
      data-combobox="true"
      data-combobox-value={current()}
      {...others}
    >
      <Popover open={open()} onOpenChange={setOpen} class="w-full">
        <ComboboxTrigger
          label={selected()?.label ?? props.placeholder}
          disabled={props.disabled}
          clearable={props.clearable && selected() !== undefined}
          inputGroupControl={props.inputGroupControl}
          onClear={() => choose("")}
        />
        <PopoverContent align="start" side="bottom" class="w-full min-w-[220px] p-0">
          <Command class="rounded-md border-0 shadow-none" onSelect={(next) => choose(next)}>
            <div class="border-b px-3 py-2">
              <input
                type="text"
                data-command-input="true"
                role="combobox"
                aria-expanded="true"
                aria-autocomplete="list"
                aria-haspopup="listbox"
                autocomplete="off"
                autocorrect="off"
                spellcheck="false"
                class="flex h-9 w-full border-0 bg-transparent px-0 text-sm outline-none focus:ring-0 placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
                placeholder={props.searchPlaceholder}
              />
            </div>
            <CommandList>
              <CommandEmpty>{props.emptyMessage}</CommandEmpty>
              <KeyedFor each={props.groups} by={(group, groupIndex) => group.heading ?? groupIndex}>
                {(group) => (
                  <div class="contents">
                    <CommandGroup heading={group.value.heading}>
                      <KeyedFor each={group.value.options} by={(option) => option.value}>
                        {(option) => (
                          <ComboboxItem
                            value={option.value.value}
                            label={option.value.label}
                            description={option.value.description}
                            meta={option.value.meta}
                            disabled={option.value.disabled}
                            checked={option.value.value === current()}
                          />
                        )}
                      </KeyedFor>
                    </CommandGroup>
                    <Show when={group.index < props.groups.length - 1}>
                      <CommandSeparator />
                    </Show>
                  </div>
                )}
              </KeyedFor>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      <Show when={props.name}>
        {(name) => (
          <input type="hidden" name={name()} value={current()} data-combobox-input="true" />
        )}
      </Show>
    </div>
  );
}
//# sourceMappingURL=Combobox.tsx.map
