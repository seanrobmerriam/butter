<script setup lang="ts">
import { computed } from "vue";

export interface RatingProps {
  /** Rating value; fractions render partially filled stars (e.g. 4.5). */
  value: number;
  max?: number;
  /** Custom accessible label. Defaults to "Rated {value} out of {max}". */
  label?: string;
}

const starPath =
  "M12 2l2.917 6.256 6.855.834-5.056 4.702 1.325 6.774L12 17.207l-6.041 3.359 1.325-6.774-5.056-4.702 6.855-.834L12 2z";

const { value, max = 5, label = undefined } = defineProps<RatingProps>();

const clamped = computed(() => Math.max(0, Math.min(value, max)));
const stars = computed(() =>
  Array.from({ length: max }, (_, index) => ({
    index,
    fill: Math.max(0, Math.min(1, clamped.value - index)),
  })),
);
</script>

<template>
  <div
    class="inline-flex items-center gap-0.5 [&amp;_svg]:size-4"
    role="img"
    :aria-label="label ?? `Rated ${clamped} out of ${max}`"
    data-rating="true"
  >
    <span v-for="star in stars" :key="star.index" class="relative shrink-0">
      <svg
        class="text-muted-foreground/40"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path :d="starPath" />
      </svg>
      <span
        v-if="star.fill > 0"
        class="absolute inset-0 overflow-hidden"
        :style="{ width: `${star.fill * 100}%` }"
      >
        <svg class="text-primary" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
          <path :d="starPath" />
        </svg>
      </span>
    </span>
  </div>
</template>
