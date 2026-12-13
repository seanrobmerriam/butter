<script setup lang="ts">
import { type TabsContext, TabsContextKey, TabsValueKey } from "./Tabs.vue";
import { tabId } from "./url";
import { computed, inject } from "vue";

export interface TabsTriggerProps {
  value: string;
  disabled?: boolean;
}

const { value, disabled = false } = defineProps<TabsTriggerProps>();
defineSlots<{ default?(): unknown }>();

const none = computed(() => "");
const selected = inject(TabsValueKey, none);
const alone = computed((): TabsContext | undefined => undefined);
const tabs = inject(TabsContextKey, alone);
const active = computed(() => selected.value === value);
</script>

<template>
  <button
    :id="tabs ? tabId(tabs.idBase, 'trigger', value) : undefined"
    type="button"
    role="tab"
    :aria-controls="tabs ? tabId(tabs.idBase, 'panel', value) : undefined"
    :aria-selected="active ? 'true' : 'false'"
    :tabindex="active ? 0 : -1"
    :disabled="disabled"
    data-tabs-trigger="true"
    :data-value="value"
    :data-state="active ? 'active' : 'inactive'"
    :data-orientation="tabs?.orientation"
    class="relative inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground ring-offset-background transition-all hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm"
    :class="tabs?.orientation === 'vertical' ? 'w-full justify-start' : null"
  >
    <slot />
  </button>
</template>
