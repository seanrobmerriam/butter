<script setup lang="ts">
import HugeIcon from "../icon/HugeIcon.vue";
import { Search01Icon } from "../icon/icons";
import { CommandIdKey, type CommandState, CommandStateKey } from "./Command.vue";
import { itemId } from "./match";
import { type IntrinsicElementAttributes, computed, inject } from "vue";

export interface CommandInputProps {
  placeholder?: string;
}

const { placeholder = "Search..." } = defineProps<
  CommandInputProps &
    /* @vue-ignore */ (Omit<IntrinsicElementAttributes["input"], "placeholder" | "autocomplete"> &
      Partial<Record<"autocomplete", string>>)
>();
defineOptions({ inheritAttrs: false });

const empty = computed((): CommandState => ({ query: "", active: "", matches: 0 }));
const state = inject(CommandStateKey, empty);
const base = inject(CommandIdKey, "");

/** The scope attributes of the styled parents that render this component, for its root. */
function scopeAttrs(attrs: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(attrs).filter(([name]) => name.startsWith("data-uf-")));
}

/** What the consumer passes, but the scope attributes its root keeps. */
function restAttrs(attrs: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(attrs).filter(([name]) => !name.startsWith("data-uf-")));
}
</script>

<template>
  <div class="flex items-center gap-2 border-b px-3" v-bind="scopeAttrs($attrs)">
    <HugeIcon :icon="Search01Icon" class="size-4 shrink-0 text-muted-foreground" />
    <input
      type="text"
      data-command-input="true"
      role="combobox"
      aria-expanded="true"
      aria-autocomplete="list"
      aria-haspopup="listbox"
      :aria-controls="`${base}-list`"
      :aria-activedescendant="state.active ? itemId(base, state.active) : undefined"
      autocomplete="off"
      autocorrect="off"
      spellcheck="false"
      class="flex h-10 w-full border-0 bg-transparent text-sm outline-none focus:ring-0 placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
      :placeholder="placeholder"
      v-bind="restAttrs($attrs)"
    />
  </div>
</template>
