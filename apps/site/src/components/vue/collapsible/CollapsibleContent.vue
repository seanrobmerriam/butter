<script setup lang="ts">
import { CollapsibleContentIdKey, CollapsibleOpenKey } from "./Collapsible.vue";
import { computed, inject } from "vue";

defineSlots<{ default?(): unknown }>();

const closed = computed(() => false);
const open = inject(CollapsibleOpenKey, closed);
const id = inject(CollapsibleContentIdKey, undefined);
</script>

<template>
  <div
    :id="id"
    class="overflow-hidden"
    :class="open ? null : 'hidden'"
    data-collapsible-content="true"
    :data-state="open ? 'open' : 'closed'"
  >
    <slot />
  </div>
</template>
