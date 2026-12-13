<script setup lang="ts">
import { computed } from "vue";

export interface ProgressProps {
  value?: number;
  max?: number;
}

const { value = 0, max = 100 } = defineProps<ProgressProps>();

const percentage = computed(() => Math.min(Math.max((value / max) * 100, 0), 100));
</script>

<template>
  <div
    class="relative h-1 w-full overflow-hidden rounded-full bg-secondary"
    role="progressbar"
    :aria-valuenow="value"
    aria-valuemin="0"
    :aria-valuemax="max"
  >
    <div
      class="h-full w-full flex-1 bg-primary transition-all"
      :style="{ transform: `translateX(-${100 - percentage}%)` }"
    ></div>
  </div>
</template>
