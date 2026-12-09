<script setup lang="ts">
import Command from "../command/Command.vue";
import CommandEmpty from "../command/CommandEmpty.vue";
import CommandGroup from "../command/CommandGroup.vue";
import CommandList from "../command/CommandList.vue";
import CommandSeparator from "../command/CommandSeparator.vue";
import Popover from "../popover/Popover.vue";
import PopoverContent from "../popover/PopoverContent.vue";
import ComboboxItem from "./ComboboxItem.vue";
import ComboboxTrigger from "./ComboboxTrigger.vue";
import { type ComboboxGroup, findOption } from "./options";
import { computed, ref } from "vue";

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

const {
  groups,
  defaultValue = "",
  name = undefined,
  placeholder = "Select an option",
  searchPlaceholder = "Search...",
  emptyMessage = "No results found.",
  disabled = false,
  clearable = false,
  inputGroupControl = false,
} = defineProps<ComboboxProps>();
const value = defineModel<string | undefined>("value", { default: undefined });

const open = ref(false);
const current = computed(() => value.value ?? defaultValue);
const selected = computed(() => findOption(groups, current.value));

function choose(next: string) {
  value.value = next;
  open.value = false;
}
</script>

<template>
  <div class="w-full" data-combobox="true" :data-combobox-value="current">
    <Popover v-model:open="open" class="w-full">
      <ComboboxTrigger
        :label="selected?.label ?? placeholder"
        :disabled="disabled"
        :clearable="clearable && selected !== undefined"
        :input-group-control="inputGroupControl"
        @clear="() => choose('')"
      />
      <PopoverContent align="start" side="bottom" class="w-full min-w-[220px] p-0">
        <Command class="rounded-md border-0 shadow-none" @select="(next) => choose(next)">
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
              :placeholder="searchPlaceholder"
            />
          </div>
          <CommandList>
            <CommandEmpty>{{ emptyMessage }}</CommandEmpty>
            <div
              v-for="(group, groupIndex) in groups"
              :key="group.heading ?? groupIndex"
              class="contents"
            >
              <CommandGroup :heading="group.heading">
                <ComboboxItem
                  v-for="option in group.options"
                  :key="option.value"
                  :value="option.value"
                  :label="option.label"
                  :description="option.description"
                  :meta="option.meta"
                  :disabled="option.disabled"
                  :checked="option.value === current"
                />
              </CommandGroup>
              <CommandSeparator v-if="groupIndex < groups.length - 1" />
            </div>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
    <input v-if="name" type="hidden" :name="name" :value="current" data-combobox-input="true" />
  </div>
</template>
