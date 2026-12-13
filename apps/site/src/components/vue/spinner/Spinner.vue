<script setup lang="ts">
import HugeIcon from "../icon/HugeIcon.vue";
import { Loading03Icon } from "../icon/icons";
import { type IntrinsicElementAttributes, computed, useTemplateRef } from "vue";

export type SpinnerSize = "sm" | "default" | "lg";

export interface SpinnerProps {
  size?: SpinnerSize;
  /** Accessible loading announcement for screen readers */
  label?: string;
  color?: string;
}

const sizeStyles: Record<SpinnerSize, string> = { sm: "size-4", default: "size-6", lg: "size-8" };

const {
  size = "default",
  label = "Loading",
  color = undefined,
} = defineProps<
  SpinnerProps &
    /* @vue-ignore */ Omit<IntrinsicElementAttributes["svg"], "size" | "label" | "color">
>();
defineOptions({ inheritAttrs: false });

/** The consumer's class and style, and the scope attributes of the styled parents, for the root. */
function rootAttrs(attrs: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(attrs).filter(
      ([name]) => name === "class" || name === "style" || name.startsWith("data-uf-"),
    ),
  );
}

/** What the consumer passes, but what the root keeps. */
function restAttrs(attrs: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(attrs).filter(
      ([name]) => !(name === "class" || name === "style" || name.startsWith("data-uf-")),
    ),
  );
}

const hugeIconComponent = useTemplateRef<{ $el: HTMLElementTagNameMap["svg"] }>(
  "hugeIconComponent",
);

defineExpose({ ufElement: computed(() => hugeIconComponent.value?.$el ?? null) });
</script>

<template>
  <span role="status" class="contents" v-bind="rootAttrs($attrs)">
    <HugeIcon
      ref="hugeIconComponent"
      :icon="Loading03Icon"
      :color="color"
      class="animate-spin text-muted-foreground"
      :class="sizeStyles[size]"
      v-bind="restAttrs($attrs)"
    />
    <span class="sr-only">{{ label }}</span>
  </span>
</template>
