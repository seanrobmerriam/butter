<script setup lang="ts">
import HugeIcon from "../icon/HugeIcon.vue";
import { ArrowRight01Icon } from "../icon/icons";
import type { IntrinsicElementAttributes } from "vue";

export interface PaginationNextProps {
  /** Renders an anchor when set, a button otherwise (matches Button). */
  href?: string;
}

const { href = undefined } = defineProps<
  PaginationNextProps &
    /* @vue-ignore */ Omit<
      IntrinsicElementAttributes["a"] & IntrinsicElementAttributes["button"],
      "href"
    >
>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="(href ? 'a' : 'button') === 'a' ? href : undefined"
    :type="href ? undefined : 'button'"
    aria-label="Go to next page"
    class="inline-flex items-center justify-center gap-1 pl-4 pr-2.5 h-9 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 hover:bg-accent hover:text-accent-foreground"
  >
    <span>
      <slot>Next</slot>
    </span>
    <HugeIcon :icon="ArrowRight01Icon" class="size-4" />
  </component>
</template>
