<script setup lang="ts">
import HugeIcon from "../icon/HugeIcon.vue";
import { Cancel01Icon } from "../icon/icons";
import { focusEdge } from "../lib/dom";
import { SheetDurationKey, SheetIdsKey, SheetOpenKey } from "./Sheet.vue";
import { computed, inject, useTemplateRef } from "vue";

export type SheetSide = "top" | "right" | "bottom" | "left";

export interface SheetContentProps {
  side?: SheetSide;
  /** Detach the panel from the screen edges with margins and rounded corners */
  floating?: boolean;
  showCloseButton?: boolean;
}

const sideStyles: Record<SheetSide, string> = {
  top: "inset-x-0 top-0 border-b",
  right: "inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
  bottom: "inset-x-0 bottom-0 border-t",
  left: "inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
};
const floatingSideStyles: Record<SheetSide, string> = {
  top: "inset-x-2 top-2 rounded-lg border",
  right: "inset-y-2 right-2 w-3/4 rounded-lg border sm:max-w-sm",
  bottom: "inset-x-2 bottom-2 rounded-lg border",
  left: "inset-y-2 left-2 w-3/4 rounded-lg border sm:max-w-sm",
};
const closedStyles: Record<SheetSide, string> = {
  top: "hidden -translate-y-full",
  right: "hidden translate-x-full",
  bottom: "hidden translate-y-full",
  left: "hidden -translate-x-full",
};
const openStyles: Record<SheetSide, string> = {
  top: "translate-y-0 starting:-translate-y-full",
  right: "translate-x-0 starting:translate-x-full",
  bottom: "translate-y-0 starting:translate-y-full",
  left: "translate-x-0 starting:-translate-x-full",
};

const {
  side = "right",
  floating = false,
  showCloseButton = true,
} = defineProps<SheetContentProps>();
defineSlots<{ default?(): unknown }>();

const closed = computed(() => false);
const open = inject(SheetOpenKey, closed);
const standard = computed(() => 500);
const duration = inject(SheetDurationKey, standard);
const ids = inject(SheetIdsKey, undefined);
const content = useTemplateRef<HTMLDivElement>("content");

function wrapTo(edge: "first" | "last") {
  focusEdge(content.value, edge);
}
</script>

<template>
  <div
    :id="ids?.content"
    ref="content"
    role="dialog"
    aria-modal="true"
    :aria-labelledby="ids?.title"
    :aria-describedby="ids?.description"
    tabindex="-1"
    :inert="!open"
    data-sheet-content="true"
    :data-side="side"
    :data-state="open ? 'open' : 'closed'"
    class="fixed z-50 gap-4 bg-background p-6 shadow-lg focus:outline-none transition-[translate,display] transition-discrete ease-in-out motion-reduce:transition-none"
    :class="[floating ? floatingSideStyles[side] : sideStyles[side], open ? openStyles[side] : closedStyles[side]]"
    :style="{ 'transition-duration': `${duration}ms` }"
  >
    <span tabindex="0" aria-hidden="true" data-focus-guard="true" @focus="wrapTo('last')"></span>
    <slot />
    <button
      v-if="showCloseButton"
      type="button"
      data-sheet-close="true"
      class="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
    >
      <HugeIcon :icon="Cancel01Icon" class="size-4" />
      <span class="sr-only">Close</span>
    </button>
    <span tabindex="0" aria-hidden="true" data-focus-guard="true" @focus="wrapTo('first')"></span>
  </div>
</template>
