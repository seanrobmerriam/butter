<script setup lang="ts">
export interface CommandGroupProps {
  heading?: string;
}

const { heading = undefined } = defineProps<CommandGroupProps>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div
    class="overflow-hidden p-1 text-foreground [&amp;:not(:has([data-command-item]:not(.hidden)))]:hidden"
    data-command-group="true"
    role="group"
    :aria-label="heading"
  >
    <div
      v-if="heading"
      class="px-2 py-1.5 text-xs font-medium text-muted-foreground"
    >{{ heading }}</div>
    <slot />
  </div>
</template>
