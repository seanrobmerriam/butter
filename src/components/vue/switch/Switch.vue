<script setup lang="ts">
export interface SwitchProps {
  /** Submits "on" or "off" under this name with a form. */
  name?: string;
  disabled?: boolean;
}

const { name = undefined, disabled = false } = defineProps<SwitchProps>();
const checked = defineModel<boolean>("checked", { default: false });
</script>

<template>
  <button
    type="button"
    role="switch"
    :aria-checked="checked ? 'true' : 'false'"
    :data-state="checked ? 'checked' : 'unchecked'"
    :disabled="disabled"
    data-switch="true"
    class="peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input"
    @click="checked = !checked"
  >
    <span
      class="pointer-events-none block size-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
      :data-state="checked ? 'checked' : 'unchecked'"
    ></span>
    <input v-if="name && checked" type="hidden" :name="name" value="on" data-switch-input="true" />
    <input
      v-if="name && !checked"
      type="hidden"
      :name="name"
      value="off"
      data-switch-input="true"
    />
  </button>
</template>
