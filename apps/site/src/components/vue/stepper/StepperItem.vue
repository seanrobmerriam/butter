<script lang="ts">
import type { StepperState } from "./Stepper.vue";
import type { InjectionKey } from "vue";

export interface StepperItemProps {
  /** The step's index, from 0. */
  step: number;
}

export const StepperItemStepKey: InjectionKey<number> = Symbol("astroaccess.stepper.item-step");
</script>

<script setup lang="ts">
import { StepperStateKey } from "./Stepper.vue";
import { stepState } from "./steps";
import { computed, inject, provide } from "vue";

const { step } = defineProps<StepperItemProps>();
defineSlots<{ default?(): unknown }>();

const initial = computed((): StepperState => ({ active: 0, total: 0, reached: 0, linear: false }));
const stepper = inject(StepperStateKey, initial);
const state = computed(() => stepState(step, stepper.value.active));

provide(StepperItemStepKey, step);
</script>

<template>
  <div
    class="stepper-item flex min-w-0 items-center gap-3 [&amp;>:not([data-stepper-trigger])]:min-w-0"
    data-stepper-item="true"
    :data-step="step"
    :data-state="state"
    :aria-current="state === 'active' ? 'step' : undefined"
  >
    <slot />
  </div>
</template>
