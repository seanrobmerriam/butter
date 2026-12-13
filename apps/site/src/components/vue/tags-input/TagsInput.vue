<script setup lang="ts">
import { addTag } from "./tags";
import { computed, ref, useTemplateRef } from "vue";

export interface TagsInputProps {
  /** Form field name — a hidden input carries each tag. */
  name?: string;
  /** Initial tags, when `v-model:value` isn't bound. */
  defaultValue?: string[];
  placeholder?: string;
  /** Maximum number of tags */
  max?: number;
  disabled?: boolean;
}

const {
  name = undefined,
  defaultValue = [],
  placeholder = "Add tag…",
  max = undefined,
  disabled = false,
} = defineProps<TagsInputProps>();
const value = defineModel<string[] | undefined>("value", { default: undefined });

const draft = ref("");
const field = useTemplateRef<HTMLInputElement>("field");
const tags = computed(() => value.value ?? defaultValue);
const full = computed(() => max !== undefined && tags.value.length >= max);

function commit() {
  const next = addTag(tags.value, draft.value, max);
  if (next !== tags.value) value.value = next;
  draft.value = "";
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Enter" || event.key === ",") commit();
  else if (event.key === "Backspace" && draft.value === "" && tags.value.length > 0)
    value.value = tags.value.slice(0, -1);
}

function remove(index: number) {
  value.value = tags.value.filter((_, i) => i !== index);
  field.value?.focus();
}

function onKeydown_1(event: KeyboardEvent) {
  if (event.key === "Enter" || event.key === ",") event.preventDefault();
  onKeydown(event);
}
</script>

<template>
  <div
    role="presentation"
    class="flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-md border border-input bg-transparent px-2 py-1.5 text-sm transition duration-300 ease-in-out focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/5 aria-invalid:border-destructive"
    :class="disabled ? 'pointer-events-none cursor-not-allowed bg-input/50 opacity-50' : null"
    data-tags-input="true"
    @click="field?.focus()"
  >
    <span
      v-for="(tag, index) in tags"
      :key="tag"
      class="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
      data-tags-input-tag="true"
    >
      <span>{{ tag }}</span>
      <button
        type="button"
        class="inline-flex items-center justify-center rounded-sm text-secondary-foreground/70 transition-colors hover:text-secondary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        :aria-label="`Remove ${tag}`"
        @click="remove(index)"
      >
        <svg
          class="size-3"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
      <input v-if="name" type="hidden" :name="name" :value="tag" />
    </span>
    <input
      ref="field"
      v-model="draft"
      type="text"
      class="min-w-24 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
      :placeholder="full ? '' : placeholder"
      :disabled="disabled || full"
      data-tags-input-field="true"
      @keydown="onKeydown_1"
      @blur="commit()"
    />
  </div>
</template>
