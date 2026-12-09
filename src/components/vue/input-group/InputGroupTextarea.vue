<script setup lang="ts">
export interface InputGroupTextareaProps {
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  rows?: number;
}

const {
  placeholder = undefined,
  disabled = false,
  required = false,
  name = undefined,
  rows = 4,
} = defineProps<InputGroupTextareaProps>();
const value = defineModel<string>("value", { default: "" });

const vTextCaret = {
  mounted(element: HTMLTextAreaElement) {
    const text = element.value;
    element.value = "";
    element.value = text;
  },
};
</script>

<template>
  <textarea
    v-model="value"
    v-text-caret
    class="flex-1 min-w-0 w-full px-3 py-2 text-sm bg-transparent resize-none placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
    :placeholder="placeholder"
    :disabled="disabled"
    :required="required"
    :name="name"
    :rows="rows"
    data-slot="input-group-control"
  ></textarea>
</template>
