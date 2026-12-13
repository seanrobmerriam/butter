<script setup lang="ts">
import { focusEdge } from "../lib/dom";
import { CommandDialogIdsKey, CommandDialogOpenKey } from "./CommandDialog.vue";
import { computed, inject, useTemplateRef } from "vue";

defineSlots<{ default?(): unknown }>();

const closed = computed(() => false);
const open = inject(CommandDialogOpenKey, closed);
const ids = inject(CommandDialogIdsKey, undefined);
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
    aria-label="Command palette"
    tabindex="-1"
    data-command-dialog-content="true"
    :data-state="open ? 'open' : 'closed'"
    class="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg border bg-popover shadow-lg focus:outline-none"
    :class="open ? null : 'hidden'"
  >
    <span tabindex="0" aria-hidden="true" data-focus-guard="true" @focus="wrapTo('last')"></span>
    <slot />
    <span tabindex="0" aria-hidden="true" data-focus-guard="true" @focus="wrapTo('first')"></span>
  </div>
</template>
