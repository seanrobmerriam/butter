<script setup lang="ts">
import { atLimit, stepValue } from "./step";
import { computed } from "vue";

export interface NumberInputProps {
  name?: string;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
}

const buttonClasses =
  "flex w-8 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";

const {
  name = undefined,
  min = undefined,
  max = undefined,
  step = 1,
  disabled = false,
} = defineProps<NumberInputProps>();
const value = defineModel<number | undefined>("value", { default: undefined });

const atMin = computed(() => atLimit(value.value, min, -1));
const atMax = computed(() => atLimit(value.value, max, 1));

function stepBy(direction: 1 | -1) {
  value.value = stepValue(value.value, direction * step, min, max);
}
</script>

<template>
  <div
    class="flex h-9 w-fit items-stretch overflow-hidden rounded-md border border-input transition duration-300 ease-in-out focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/5"
    :class="disabled ? 'pointer-events-none cursor-not-allowed bg-input/50 opacity-50' : null"
    data-number-input="true"
  >
    <button
      type="button"
      aria-label="Decrease"
      tabindex="-1"
      class="border-r border-input"
      :class="buttonClasses"
      :disabled="disabled || atMin"
      data-number-input-decrement="true"
      @click="stepBy(-1)"
    >
      <svg
        class="size-3.5"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M5 12h14" />
      </svg>
    </button>
    <input
      v-model="value"
      type="number"
      class="w-16 bg-transparent text-center text-sm outline-none [appearance:textfield] [&amp;::-webkit-inner-spin-button]:appearance-none [&amp;::-webkit-outer-spin-button]:appearance-none"
      :name="name"
      :min="min"
      :max="max"
      :step="step"
      :disabled="disabled"
      data-number-input-field="true"
    />
    <button
      type="button"
      aria-label="Increase"
      tabindex="-1"
      class="border-l border-input"
      :class="buttonClasses"
      :disabled="disabled || atMax"
      data-number-input-increment="true"
      @click="stepBy(1)"
    >
      <svg
        class="size-3.5"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M12 5v14M5 12h14" />
      </svg>
    </button>
  </div>
</template>
