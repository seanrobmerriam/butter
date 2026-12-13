<script setup lang="ts">
import { SheetDurationKey, SheetOpenKey } from "./Sheet.vue";
import { computed, inject } from "vue";

const closed = computed(() => false);
const open = inject(SheetOpenKey, closed);
const standard = computed(() => 500);
const duration = inject(SheetDurationKey, standard);
</script>

<template>
  <div
    class="fixed inset-0 z-50 bg-overlay/10 backdrop-blur-sm transition-[opacity,display] transition-discrete motion-reduce:transition-none"
    :class="open ? 'opacity-100 starting:opacity-0' : 'hidden opacity-0'"
    :style="{ 'transition-duration': `${duration}ms` }"
    data-sheet-overlay="true"
    :data-state="open ? 'open' : 'closed'"
    aria-hidden="true"
  ></div>
</template>
