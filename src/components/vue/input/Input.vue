<script setup lang="ts">
import { computed } from "vue";

export type InputType = "text" | "email" | "password" | "search" | "tel" | "url" | "number";

export interface InputProps {
  type?: InputType;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
}

const classes = [
  "block w-full h-9 px-4 py-2 text-sm leading-tight align-middle",
  "bg-transparent border border-input rounded-md",
  "placeholder:text-muted-foreground",
  "transition duration-300 ease-in-out",
  "focus:z-10 focus:border-primary focus:ring-[3px] focus:ring-primary/5 focus:outline-none",
  "aria-invalid:border-destructive focus:aria-invalid:border-destructive focus:aria-invalid:ring-destructive/10",
  "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
  "disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50",
].join(" ");

const {
  type = "text",
  placeholder = undefined,
  disabled = false,
  required = false,
  name = undefined,
} = defineProps<InputProps>();
const value = defineModel<string>("value", { default: "" });
const numberValue = defineModel<number | undefined>("numberValue", { default: undefined });

const textType = computed((): "text" | "email" | "password" | "search" | "tel" | "url" => {
  const current = type;
  return current === "number" ? "text" : current;
});
</script>

<template>
  <input
    v-if="type === 'number'"
    v-model="numberValue"
    type="number"
    :class="classes"
    :placeholder="placeholder"
    :disabled="disabled"
    :required="required"
    :name="name"
  />
  <input
    v-else
    v-model="value"
    :type="textType"
    :class="classes"
    :placeholder="placeholder"
    :disabled="disabled"
    :required="required"
    :name="name"
  />
</template>
