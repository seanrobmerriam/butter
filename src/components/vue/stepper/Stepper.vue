<script lang="ts">
import type { ComputedRef, InjectionKey } from "vue";

export interface StepperState {
  /** The active step, from 0. */
  active: number;
  /** How many steps there are. */
  total: number;
  /** The furthest step reached, in linear mode; the steps past it are locked. */
  reached: number;
  linear: boolean;
}

export interface StepperProps {
  orientation?: "horizontal" | "vertical";
  /**
   * Gate navigation: steps beyond the furthest step reached so far can't be
   * clicked. Advance by setting `v-model:step` (from a Next button) instead.
   */
  linear?: boolean;
}

export const StepperStateKey: InjectionKey<ComputedRef<StepperState>> = Symbol(
  "astroaccess.stepper.state",
);
</script>

<script setup lang="ts">
import { ownParts, ownTarget } from "../lib/dom";
import { computed, onMounted, provide, ref, shallowRef, useTemplateRef, watch } from "vue";

const scope = "[data-stepper]";

const { orientation = "horizontal", linear = false } = defineProps<StepperProps>();
defineSlots<{ default?(): unknown }>();
const step = defineModel<number>("step", { default: 0 });

const root = useTemplateRef<HTMLDivElement>("root");
const total = ref(0);
const reached = shallowRef(step.value);
const state = computed((): StepperState => ({
  active: step.value,
  total: total.value,
  reached: reached.value,
  linear,
}));

provide(StepperStateKey, state);

onMounted(() => {
  total.value = ownParts(root.value, "[data-stepper-item]", scope).length;
});

watch(
  () => step.value,
  (next) => {
    reached.value = Math.max(reached.value, next);
  },
);

function onClick(event: MouseEvent) {
  const trigger = ownTarget(event.target, event.currentTarget, "[data-stepper-trigger]", scope);
  const item = trigger?.closest<HTMLElement>("[data-stepper-item]");
  const next = Number(item?.dataset["step"] ?? "-1");
  if (next < 0 || (linear && next > reached.value)) return;
  step.value = next;
}
</script>

<template>
  <div
    ref="root"
    class="stepper flex"
    :class="orientation === 'horizontal' ? 'w-full flex-row items-center' : 'flex-col'"
    data-stepper="true"
    :data-orientation="orientation"
    :data-active-step="step"
    :data-linear="linear ? 'true' : undefined"
    aria-label="Progress"
  >
    <nav role="presentation" class="contents" @click="(event) => onClick(event)">
      <slot />
    </nav>
  </div>
</template>
