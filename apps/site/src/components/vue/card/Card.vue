<script setup lang="ts">
export type CardSize = "default" | "sm";

export interface CardProps {
  size?: CardSize;
}

const { size = "default" } = defineProps<CardProps>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div class="rounded-lg border bg-card text-card-foreground" data-slot="card" :data-size="size">
    <slot />
  </div>
</template>
