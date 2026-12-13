<script setup lang="ts">
import { computed } from "vue";

export type InputGroupInputType =
  | "text"
  | "email"
  | "password"
  | "search"
  | "tel"
  | "url"
  | "number";

export interface InputGroupInputProps {
  type?: InputGroupInputType;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
}

const {
  type = "text",
  placeholder = undefined,
  disabled = false,
  required = false,
  name = undefined,
} = defineProps<InputGroupInputProps>();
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
    class="flex-1 min-w-0 h-9 px-3 py-2 text-sm bg-transparent placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
    :placeholder="placeholder"
    :disabled="disabled"
    :required="required"
    :name="name"
    data-slot="input-group-control"
  />
  <input
    v-else
    v-model="value"
    :type="textType"
    class="flex-1 min-w-0 h-9 px-3 py-2 text-sm bg-transparent placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
    :placeholder="placeholder"
    :disabled="disabled"
    :required="required"
    :name="name"
    data-slot="input-group-control"
  />
</template>
