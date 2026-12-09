<script setup lang="ts">
import HugeIcon from "../icon/HugeIcon.vue";
import { Link02Icon } from "../icon/icons";
import { type StepperState, StepperStateKey } from "./Stepper.vue";
import { StepperItemStepKey } from "./StepperItem.vue";
import { stepLabel, stepState } from "./steps";
import { type IntrinsicElementAttributes, computed, inject } from "vue";

export interface StepperTriggerProps {
  /** Renders the trigger as a link. */
  href?: string;
}

const { href = undefined } = defineProps<
  StepperTriggerProps &
    /* @vue-ignore */ Omit<
      IntrinsicElementAttributes["a"] & IntrinsicElementAttributes["button"],
      "href"
    >
>();
defineSlots<{ default?(): unknown }>();

const initial = computed((): StepperState => ({ active: 0, total: 0, reached: 0, linear: false }));
const stepper = inject(StepperStateKey, initial);
const step = inject(StepperItemStepKey, 0);
const state = computed(() => stepState(step, stepper.value.active));
const locked = computed(() => stepper.value.linear && step > stepper.value.reached);
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="(href ? 'a' : 'button') === 'a' ? href : undefined"
    :type="href ? undefined : 'button'"
    data-stepper-trigger="true"
    :aria-label="stepLabel(step, stepper.total, state)"
    :aria-disabled="locked ? 'true' : undefined"
    class="group relative inline-flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-medium transition-colors bg-muted text-muted-foreground [[data-state=completed]_&amp;]:bg-primary [[data-state=completed]_&amp;]:text-primary-foreground [[data-state=active]_&amp;]:bg-primary [[data-state=active]_&amp;]:text-primary-foreground [[data-state=upcoming]_&amp;]:bg-muted [[data-state=upcoming]_&amp;]:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
  >
    <template v-if="href">
      <span class="transition-opacity group-hover:opacity-0">
        <slot />
      </span>
      <HugeIcon
        :icon="Link02Icon"
        class="absolute size-4 opacity-0 transition-opacity group-hover:opacity-100"
      />
    </template>
    <template v-else>
      <slot />
    </template>
  </component>
</template>
