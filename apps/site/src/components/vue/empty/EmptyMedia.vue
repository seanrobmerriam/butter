<script setup lang="ts">
export interface EmptyMediaProps {
  variant?: "default" | "icon";
}

const { variant = "default" } = defineProps<EmptyMediaProps>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div
    class="flex items-center justify-center"
    :class="variant === 'icon'
      ? 'rounded-full bg-muted/60 p-2.5 [&_svg]:size-5 [&_svg]:text-muted-foreground'
      : null"
  >
    <slot />
  </div>
</template>
