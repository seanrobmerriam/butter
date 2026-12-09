<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { type ComboboxGroup, findOption } from "./options";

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
</script>

<script lang="ts">
  import Command from "../command/Command.svelte";
  import CommandEmpty from "../command/CommandEmpty.svelte";
  import CommandGroup from "../command/CommandGroup.svelte";
  import CommandList from "../command/CommandList.svelte";
  import CommandSeparator from "../command/CommandSeparator.svelte";
  import Popover from "../popover/Popover.svelte";
  import PopoverContent from "../popover/PopoverContent.svelte";
  import ComboboxItem from "./ComboboxItem.svelte";
  import ComboboxTrigger from "./ComboboxTrigger.svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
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
    | "children"
    | "class"
    | "style"
    | "ref"
  > &
    ComboboxProps & {
      value?: string;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    groups,
    defaultValue = "",
    name,
    placeholder = "Select an option",
    searchPlaceholder = "Search...",
    emptyMessage = "No results found.",
    disabled = false,
    clearable = false,
    inputGroupControl = false,
    value = $bindable(),
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  let open = $state(false);
  const current = $derived(value ?? defaultValue);
  const selected = $derived(findOption(groups, current));

  function choose(next: string) {
    value = next;
    open = false;
  }
</script>

<div
  class={["w-full", className]}
  data-combobox="true"
  data-combobox-value={current}
  {style}
  bind:this={ref}
  {...attributes}
>
  <Popover bind:open class="w-full">
    <ComboboxTrigger
      label={selected?.label ?? placeholder}
      {disabled}
      clearable={clearable && selected !== undefined}
      {inputGroupControl}
      onclear={() => choose("")}
    /><PopoverContent align="start" side="bottom" class="w-full min-w-[220px] p-0">
      <Command class="rounded-md border-0 shadow-none" onselect={(next) => choose(next)}>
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
            placeholder={searchPlaceholder}
          />
        </div
        ><CommandList>
          <CommandEmpty>{emptyMessage}</CommandEmpty
          >{#each groups as group, groupIndex (group.heading ?? groupIndex)}
            <div class="contents">
              <CommandGroup heading={group.heading}>
                {#each group.options as option (option.value)}
                  <ComboboxItem
                    value={option.value}
                    label={option.label}
                    description={option.description}
                    meta={option.meta}
                    disabled={option.disabled}
                    checked={option.value === current}
                  />
                {/each}
              </CommandGroup
              >{#if groupIndex < groups.length - 1}
                <CommandSeparator />
              {/if}
            </div>
          {/each}
        </CommandList>
      </Command>
    </PopoverContent>
  </Popover
  >{#if name}
    <input type="hidden" {name} {...{ value: current }} data-combobox-input="true" />
  {/if}
</div>
