<script setup lang="ts">
import { type RadioGroupContext, RadioGroupContextKey, RadioGroupValueKey } from "./RadioGroup.vue";
import { computed, inject, shallowRef, watch } from "vue";

export interface RadioGroupItemProps {
  value: string;
  /** Group name for standalone use outside a RadioGroup (which sets it automatically). */
  name?: string;
  disabled?: boolean;
}

const { value, name = undefined, disabled = false } = defineProps<RadioGroupItemProps>();

const none = computed(() => "");
const groupValue = inject(RadioGroupValueKey, none);
const alone = computed((): RadioGroupContext | undefined => undefined);
const group = inject(RadioGroupContextKey, alone);
const picked = shallowRef(groupValue.value);
const isDisabled = computed(() => disabled || (group.value?.disabled ?? false));

watch(
  () => groupValue.value,
  (next) => {
    picked.value = next;
  },
);
</script>

<template>
  <label
    class="aspect-square size-4 shrink-0 rounded-full border border-input cursor-pointer ring-offset-background transition-colors focus-within:outline-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 has-[:checked]:border-primary"
    data-radio-group-item="true"
    :data-disabled="isDisabled ? 'true' : undefined"
  >
    <input
      v-model="picked"
      type="radio"
      :name="group?.name ?? name ?? ''"
      :value="value"
      :disabled="isDisabled"
      class="peer sr-only"
    />
    <span
      class="flex items-center justify-center size-full rounded-full after:content-[''] after:block after:size-2 after:rounded-full after:bg-primary after:scale-0 after:transition-transform peer-checked:after:scale-100"
    ></span>
  </label>
</template>
