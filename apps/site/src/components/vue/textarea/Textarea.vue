<script setup lang="ts">
export interface TextareaProps {
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  invalid?: boolean;
  name?: string;
  rows?: number;
}

const {
  placeholder = undefined,
  disabled = false,
  required = false,
  invalid = false,
  name = undefined,
  rows = 4,
} = defineProps<TextareaProps>();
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
    class="flex min-h-[80px] w-full rounded-lg border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive"
    :class="invalid ? 'border-destructive focus-visible:ring-destructive' : 'border-input focus-visible:ring-ring'"
    :placeholder="placeholder"
    :disabled="disabled"
    :required="required"
    :aria-invalid="invalid ? 'true' : undefined"
    :name="name"
    :rows="rows"
  ></textarea>
</template>
