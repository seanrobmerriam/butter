<script setup lang="ts">
import { CommandIdKey, type CommandState, CommandStateKey } from "./Command.vue";
import { itemId, matchesQuery } from "./match";
import { computed, inject } from "vue";

export interface CommandItemProps {
  /** What the Command's `select` reports, and what the query matches. */
  value: string;
  /** More words the query matches. */
  keywords?: string[];
  disabled?: boolean;
}

const { value, keywords = [], disabled = false } = defineProps<CommandItemProps>();
defineSlots<{ default?(): unknown }>();

const empty = computed((): CommandState => ({ query: "", active: "", matches: 0 }));
const state = inject(CommandStateKey, empty);
const base = inject(CommandIdKey, "");
const shown = computed(() => matchesQuery(state.value.query, [value, ...keywords]));
const selected = computed(() => state.value.active === value);
</script>

<template>
  <div
    :id="itemId(base, value)"
    class="relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50"
    :class="shown ? null : 'hidden'"
    data-command-item="true"
    :data-value="value"
    :data-selected="selected ? 'true' : 'false'"
    :data-disabled="disabled ? 'true' : undefined"
    role="option"
    :aria-selected="selected ? 'true' : 'false'"
    :aria-disabled="disabled ? 'true' : undefined"
  >
    <slot />
  </div>
</template>
