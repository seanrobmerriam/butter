<script setup lang="ts">
import { computed, onMounted, ref, useTemplateRef } from "vue";

export type AvatarGroupSize = "sm" | "default" | "lg";

export interface AvatarGroupProps {
  /** Shows at most this many avatars (1 to 12), then a "+N" for the rest. */
  max?: number;
  size?: AvatarGroupSize;
}

const overflowSizes: Record<AvatarGroupSize, string> = {
  sm: "size-8 text-xs",
  default: "size-10 text-sm",
  lg: "size-12 text-base",
};

const { max = undefined, size = "default" } = defineProps<AvatarGroupProps>();
defineSlots<{ default?(): unknown }>();

const root = useTemplateRef<HTMLDivElement>("root");
const count = ref(0);
const overflow = computed(() =>
  max !== undefined && max > 0 ? Math.max(0, count.value - max) : 0,
);

onMounted(() => {
  const avatars = root.value?.querySelectorAll(":scope > :not([data-avatar-overflow])");
  count.value = avatars?.length ?? 0;
});
</script>

<template>
  <div
    ref="root"
    class="flex -space-x-3"
    data-avatar-group="true"
    :data-max="max"
    :data-size="size"
    data-uf-ca572059=""
  >
    <slot />
    <span
      v-if="overflow > 0"
      data-avatar-overflow="true"
      class="relative flex shrink-0 items-center justify-center rounded-full border-2 border-background bg-muted text-muted-foreground font-medium"
      :class="overflowSizes[size]"
      data-uf-ca572059=""
    >+{{ overflow }}</span>
  </div>
</template>

<style src="./AvatarGroup.uf.tsx.css"></style>
