<script setup lang="ts">
import { type FloatingAlign, floatingClasses } from "../lib/floating";
import { HoverCardContentIdKey, HoverCardOpenKey } from "./HoverCard.vue";
import { computed, inject } from "vue";

export interface HoverCardContentProps {
  align?: FloatingAlign;
  side?: "top" | "bottom";
  /** Pixels between the trigger and the card. */
  sideOffset?: number;
}

const { align = "center", side = "bottom", sideOffset = 4 } = defineProps<HoverCardContentProps>();
defineSlots<{ default?(): unknown }>();

const closed = computed(() => false);
const open = inject(HoverCardOpenKey, closed);
const id = inject(HoverCardContentIdKey, undefined);
</script>

<template>
  <div
    :id="id"
    class="z-50 w-64 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none"
    :class="[floatingClasses(side, align), open ? null : 'hidden']"
    :style="{ margin: `${sideOffset}px 0` }"
    data-hover-card-content="true"
    :data-side="side"
    :data-align="align"
    :data-state="open ? 'open' : 'closed'"
  >
    <slot />
  </div>
</template>
