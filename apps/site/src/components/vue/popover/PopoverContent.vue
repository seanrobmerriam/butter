<script setup lang="ts">
import { type FloatingAlign, type FloatingSide, floatingClasses } from "../lib/floating";
import { PopoverContentIdKey, PopoverOpenKey } from "./Popover.vue";
import { computed, inject } from "vue";

export interface PopoverContentProps {
  align?: FloatingAlign;
  side?: FloatingSide;
  /** Pixels between the trigger and the content. */
  sideOffset?: number;
}

const { align = "center", side = "bottom", sideOffset = 4 } = defineProps<PopoverContentProps>();
defineSlots<{ default?(): unknown }>();

const closed = computed(() => false);
const open = inject(PopoverOpenKey, closed);
const id = inject(PopoverContentIdKey, undefined);
</script>

<template>
  <div
    :id="id"
    class="z-50 w-72 rounded-lg border bg-popover p-4 text-popover-foreground shadow-md outline-none"
    :class="[floatingClasses(side, align), open ? null : 'hidden']"
    :style="{ margin: `${sideOffset}px` }"
    data-popover-content="true"
    :data-side="side"
    :data-align="align"
    :data-state="open ? 'open' : 'closed'"
    role="dialog"
    aria-modal="false"
  >
    <slot />
  </div>
</template>
