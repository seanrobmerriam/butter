<script setup lang="ts">
import { type ButtonSize, type ButtonVariant, buttonClasses } from "./styles";
import type { IntrinsicElementAttributes } from "vue";

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconOnly?: boolean;
  pill?: boolean;
  href?: string;
  disabled?: boolean;
}

const {
  variant = "default",
  size = "default",
  iconOnly = false,
  pill = false,
  href = undefined,
  disabled = false,
} = defineProps<
  ButtonProps &
    /* @vue-ignore */ Omit<
      IntrinsicElementAttributes["a"] & IntrinsicElementAttributes["button"],
      "variant" | "size" | "iconOnly" | "pill" | "href" | "disabled"
    >
>();
defineSlots<{ default?(): unknown; leftIcon?(): unknown; rightIcon?(): unknown }>();
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="(href ? 'a' : 'button') === 'a' ? href : undefined"
    :type="href ? undefined : 'button'"
    :disabled="(href ? 'a' : 'button') === 'button' ? href ? undefined : disabled : undefined"
    :class="buttonClasses(variant, size, iconOnly, pill)"
  >
    <slot name="leftIcon" />
    <slot />
    <slot name="rightIcon" />
  </component>
</template>
