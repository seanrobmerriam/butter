<script setup lang="ts">
export type AvatarSize = "sm" | "default" | "lg";

export interface AvatarProps {
  size?: AvatarSize;
}

const sizeStyles: Record<AvatarSize, string> = { sm: "size-8", default: "size-10", lg: "size-12" };

const { size = "default" } = defineProps<AvatarProps>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <span class="relative flex shrink-0 overflow-hidden rounded-full" :class="sizeStyles[size]">
    <slot />
  </span>
</template>
