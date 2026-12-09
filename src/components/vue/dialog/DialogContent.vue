<script setup lang="ts">
import HugeIcon from "../icon/HugeIcon.vue";
import { Cancel01Icon } from "../icon/icons";
import { focusEdge } from "../lib/dom";
import { DialogIdsKey, DialogOpenKey } from "./Dialog.vue";
import { computed, inject, useTemplateRef } from "vue";

defineSlots<{ default?(): unknown }>();

const closed = computed(() => false);
const open = inject(DialogOpenKey, closed);
const ids = inject(DialogIdsKey, undefined);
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
    data-dialog-content="true"
    :data-state="open ? 'open' : 'closed'"
    class="fixed left-[50%] top-[50%] z-50 w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 sm:rounded-lg focus:outline-none"
    :class="open ? 'grid' : 'hidden'"
  >
    <span tabindex="0" aria-hidden="true" data-focus-guard="true" @focus="wrapTo('last')"></span>
    <slot />
    <button
      type="button"
      data-dialog-close="true"
      class="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
    >
      <HugeIcon :icon="Cancel01Icon" :size="16" />
      <span class="sr-only">Close</span>
    </button>
    <span tabindex="0" aria-hidden="true" data-focus-guard="true" @focus="wrapTo('first')"></span>
  </div>
</template>
