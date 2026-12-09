<script setup lang="ts">
import { TabsContextKey, TabsValueKey } from "./Tabs.vue";
import { tabId } from "./url";
import { computed, inject } from "vue";

export interface TabsContentProps {
  value: string;
}

const { value } = defineProps<TabsContentProps>();
defineSlots<{ default?(): unknown }>();

const none = computed(() => "");
const selected = inject(TabsValueKey, none);
const tabs = inject(TabsContextKey, undefined);
const active = computed(() => selected.value === value);
</script>

<template>
  <div
    :id="tabs ? tabId(tabs.idBase, 'panel', value) : undefined"
    role="tabpanel"
    :aria-labelledby="tabs ? tabId(tabs.idBase, 'trigger', value) : undefined"
    tabindex="0"
    data-tabs-content="true"
    :data-value="value"
    :data-state="active ? 'active' : 'inactive'"
    class="mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    :class="active ? null : 'hidden'"
  >
    <slot />
  </div>
</template>
