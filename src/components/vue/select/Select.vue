<script setup lang="ts">
export interface SelectOptionData {
  value: string;
  label: string;
}

export interface SelectGroupData {
  label: string;
  options: SelectOptionData[];
}

export interface SelectProps {
  /** Options outside any group. They come before the groups. */
  options?: SelectOptionData[];
  /** Options in an <optgroup> each. */
  groups?: SelectGroupData[];
  name?: string;
  disabled?: boolean;
  required?: boolean;
  /** Shown, disabled, while no option is chosen. */
  placeholder?: string;
}

const classes = [
  "flex h-10 w-full items-center justify-between rounded-lg border border-input bg-background px-3 py-2 text-sm",
  "ring-offset-background",
  "placeholder:text-muted-foreground",
  "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  "aria-invalid:border-destructive aria-invalid:focus:ring-destructive",
  "disabled:cursor-not-allowed disabled:opacity-50",
  "[&>span]:line-clamp-1",
].join(" ");

const {
  options = [],
  groups = [],
  name = undefined,
  disabled = false,
  required = false,
  placeholder = undefined,
} = defineProps<SelectProps>();
const value = defineModel<string>("value", { default: "" });
</script>

<template>
  <select v-model="value" :name="name" :disabled="disabled" :required="required" :class="classes">
    <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
    <option
      v-for="option in options"
      :key="option.value"
      :value="option.value"
    >{{ option.label }}</option>
    <optgroup v-for="group in groups" :key="group.label" :label="group.label">
      <option
        v-for="option in group.options"
        :key="option.value"
        :value="option.value"
      >{{ option.label }}</option>
    </optgroup>
  </select>
</template>
