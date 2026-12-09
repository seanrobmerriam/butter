<script setup lang="ts">
import HugeIcon from "../icon/HugeIcon.vue";
import { Tick02Icon } from "../icon/icons";
import type { IntrinsicElementAttributes } from "vue";

export interface CheckboxProps {
  disabled?: boolean;
  required?: boolean;
  name?: string;
  /** Submitted with the form when checked (default "on", as the browser does). */
  value?: string;
}

const inputClasses = [
  "peer size-4 shrink-0 appearance-none rounded-sm border border-border bg-background",
  "cursor-pointer transition-colors",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "disabled:cursor-not-allowed disabled:opacity-50",
  "checked:bg-primary checked:border-primary",
  "aria-invalid:border-destructive",
].join(" ");

const {
  disabled = false,
  required = false,
  name = undefined,
  value = "on",
} = defineProps<
  CheckboxProps &
    /* @vue-ignore */ (Omit<
      IntrinsicElementAttributes["input"],
      "disabled" | "required" | "name" | "value" | "checked" | "onUpdate:checked" | "autocomplete"
    > &
      Partial<Record<"autocomplete", string>>)
>();
defineOptions({ inheritAttrs: false });
const checked = defineModel<boolean>("checked", { default: false });

/** The scope attributes of the styled parents that render this component, for its root. */
function scopeAttrs(attrs: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(attrs).filter(([name]) => name.startsWith("data-uf-")));
}

/** What the consumer passes, but the scope attributes its root keeps. */
function restAttrs(attrs: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(attrs).filter(([name]) => !name.startsWith("data-uf-")));
}
</script>

<template>
  <span class="relative inline-flex items-center justify-center" v-bind="scopeAttrs($attrs)">
    <input
      v-model="checked"
      type="checkbox"
      :name="name"
      :value="value"
      :disabled="disabled"
      :required="required"
      :class="inputClasses"
      v-bind="restAttrs($attrs)"
    />
    <HugeIcon
      :icon="Tick02Icon"
      class="pointer-events-none absolute size-3 text-primary-foreground opacity-0 peer-checked:opacity-100 transition-opacity"
    />
  </span>
</template>
