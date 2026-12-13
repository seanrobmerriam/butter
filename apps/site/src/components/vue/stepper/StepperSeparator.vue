<script setup lang="ts">
import { type StepperState, StepperStateKey } from "./Stepper.vue";
import { computed, inject } from "vue";

export interface StepperSeparatorProps {
  /** The step this separator follows; it shows completed once that step is done. */
  step?: number;
}

const { step = undefined } = defineProps<StepperSeparatorProps>();

const initial = computed((): StepperState => ({ active: 0, total: 0, reached: 0, linear: false }));
const stepper = inject(StepperStateKey, initial);
const completed = computed(() => step !== undefined && step < stepper.value.active);
</script>

<template>
  <div
    class="rounded-full bg-border data-[state=completed]:bg-primary transition-colors [[data-orientation=horizontal]_&amp;]:h-0.5 [[data-orientation=horizontal]_&amp;]:flex-1 [[data-orientation=horizontal]_&amp;]:min-w-3 [[data-orientation=horizontal]_&amp;]:mx-3 [[data-orientation=vertical]_&amp;]:w-0.5 [[data-orientation=vertical]_&amp;]:h-8 [[data-orientation=vertical]_&amp;]:flex-none [[data-orientation=vertical]_&amp;]:my-1 [[data-orientation=vertical]_&amp;]:ml-[15px]"
    data-stepper-separator="true"
    :data-state="completed ? 'completed' : 'upcoming'"
    aria-hidden="true"
  ></div>
</template>
