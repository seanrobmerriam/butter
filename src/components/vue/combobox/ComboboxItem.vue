<script setup lang="ts">
import { CommandIdKey, type CommandState, CommandStateKey } from "../command/Command.vue";
import { itemId, matchesQuery } from "../command/match";
import HugeIcon from "../icon/HugeIcon.vue";
import { Tick02Icon } from "../icon/icons";
import { computed, inject } from "vue";

export interface ComboboxItemProps {
  value: string;
  label?: string;
  description?: string;
  meta?: string;
  disabled?: boolean;
  /** Marks the chosen option with a check. */
  checked?: boolean;
}

const {
  value,
  label = undefined,
  description = undefined,
  meta = undefined,
  disabled = false,
  checked = false,
} = defineProps<ComboboxItemProps>();
defineSlots<{ default?(): unknown; leftIcon?(): unknown; rightIcon?(): unknown }>();

const empty = computed((): CommandState => ({ query: "", active: "", matches: 0 }));
const state = inject(CommandStateKey, empty);
const base = inject(CommandIdKey, "");
const shown = computed(() => matchesQuery(state.value.query, [value, label]));
const selected = computed(() => state.value.active === value);
</script>

<template>
  <div
    :id="itemId(base, value)"
    class="relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50"
    :class="shown ? null : 'hidden'"
    data-command-item="true"
    data-combobox-item="true"
    :data-value="value"
    :data-label="label"
    :data-selected="selected ? 'true' : 'false'"
    :data-disabled="disabled ? 'true' : undefined"
    role="option"
    :aria-selected="checked ? 'true' : 'false'"
    :aria-disabled="disabled ? 'true' : undefined"
  >
    <slot name="leftIcon" />
    <div class="flex min-w-0 flex-1 flex-col">
      <span v-if="label === undefined" class="truncate">
        <slot />
      </span>
      <span v-else class="truncate">{{ label }}</span>
      <span
        v-if="description"
        class="truncate text-sm text-muted-foreground"
      >{{ description }}</span>
    </div>
    <span v-if="meta" class="text-xs text-muted-foreground">{{ meta }}</span>
    <slot name="rightIcon" />
    <HugeIcon
      :icon="Tick02Icon"
      size="sm"
      class="text-current transition-opacity"
      :class="checked ? 'opacity-100' : 'opacity-0'"
    />
  </div>
</template>
