import { cx } from "../_unframework/cx";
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
import { type ComponentPropsWithRef, useLayoutEffect, useMemo, useRef, useState } from "react";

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
  onValueChange?: (value: string | undefined) => void;
}

export type ComboboxAttributes = Omit<
  ComponentPropsWithRef<"div">,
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
  | "onValueChange"
  | "children"
>;

export default function Combobox({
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
  onValueChange,
  className,
  style,
  ...attributes
}: ComboboxProps & ComboboxModels & ComboboxAttributes) {
  const [localValue, setLocalValue] = useState<{ value: string | undefined }>({ value: undefined });
  const value = valueProp === undefined ? localValue.value : valueProp;
  const valueRef = useRef(value);

  useLayoutEffect(() => {
    valueRef.current = value;
  });

  const [open, setOpen] = useState(false);
  const openRef = useRef(open);
  const current = useMemo(() => value ?? defaultValue, [value, defaultValue]);
  const selected = useMemo(() => findOption(groups, current), [groups, current]);

  function choose(next: string) {
    valueRef.current = next;
    setLocalValue({ value: valueRef.current });
    onValueChange?.(valueRef.current);
    openRef.current = false;
    setOpen(openRef.current);
  }

  return (
    <div
      className={cx("w-full", className)}
      data-combobox="true"
      data-combobox-value={current}
      style={style}
      {...attributes}
    >
      <Popover
        open={open}
        onOpenChange={(value) => {
          openRef.current = value;
          setOpen(openRef.current);
        }}
        className="w-full"
      >
        <ComboboxTrigger
          label={selected?.label ?? placeholder}
          disabled={disabled}
          clearable={clearable && selected !== undefined}
          inputGroupControl={inputGroupControl}
          onClear={() => choose("")}
        />
        <PopoverContent align="start" side="bottom" className="w-full min-w-[220px] p-0">
          <Command className="rounded-md border-0 shadow-none" onSelect={(next) => choose(next)}>
            <div className="border-b px-3 py-2">
              <input
                type="text"
                data-command-input="true"
                role="combobox"
                aria-expanded="true"
                aria-autocomplete="list"
                aria-haspopup="listbox"
                autoComplete="off"
                autoCorrect="off"
                spellCheck="false"
                className="flex h-9 w-full border-0 bg-transparent px-0 text-sm outline-none focus:ring-0 placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
                placeholder={searchPlaceholder}
              />
            </div>
            <CommandList>
              <CommandEmpty>{emptyMessage}</CommandEmpty>
              {groups.map((group, groupIndex) => (
                <div key={group.heading ?? groupIndex} className="contents">
                  <CommandGroup heading={group.heading}>
                    {group.options.map((option) => (
                      <ComboboxItem
                        key={option.value}
                        value={option.value}
                        label={option.label}
                        description={option.description}
                        meta={option.meta}
                        disabled={option.disabled}
                        checked={option.value === current}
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
      {name ? <input type="hidden" name={name} value={current} data-combobox-input="true" /> : null}
    </div>
  );
}
//# sourceMappingURL=Combobox.tsx.map
