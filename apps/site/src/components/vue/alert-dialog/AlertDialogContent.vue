<script setup lang="ts">
import { focusEdge } from "../lib/dom";
import { AlertDialogIdsKey, AlertDialogOpenKey } from "./AlertDialog.vue";
import { computed, inject, useTemplateRef } from "vue";

defineSlots<{ default?(): unknown }>();

const closed = computed(() => false);
const open = inject(AlertDialogOpenKey, closed);
const ids = inject(AlertDialogIdsKey, undefined);
const content = useTemplateRef<HTMLDivElement>("content");

function wrapTo(edge: "first" | "last") {
  focusEdge(content.value, edge);
}
</script>

<template>
  <div
    :id="ids?.content"
    ref="content"
    role="alertdialog"
    aria-modal="true"
    :aria-labelledby="ids?.title"
    :aria-describedby="ids?.description"
    tabindex="-1"
    data-alert-dialog-content="true"
    :data-state="open ? 'open' : 'closed'"
    class="fixed left-1/2 top-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 border bg-background shadow-lg rounded-lg text-balance focus:outline-none"
    :class="open ? 'grid' : 'hidden'"
  >
    <span tabindex="0" aria-hidden="true" data-focus-guard="true" @focus="wrapTo('last')"></span>
    <slot />
    <span tabindex="0" aria-hidden="true" data-focus-guard="true" @focus="wrapTo('first')"></span>
  </div>
</template>
