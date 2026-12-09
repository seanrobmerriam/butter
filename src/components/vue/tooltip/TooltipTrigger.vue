<script setup lang="ts">
import { TooltipContentIdKey } from "./Tooltip.vue";
import { inject } from "vue";

defineSlots<{ default?(): unknown }>();

const contentId = inject(TooltipContentIdKey, undefined);
</script>

<template>
  <span
    class="cursor-default"
    data-tooltip-trigger="true"
    tabindex="0"
    :aria-describedby="contentId"
  >
    <slot />
  </span>
</template>
