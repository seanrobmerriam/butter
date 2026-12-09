<script setup lang="ts">
import HugeIcon from "../icon/HugeIcon.vue";
import { PanelLeftIcon } from "../icon/icons";
import { requestSidebarToggle } from "./toggle";

export interface SidebarTriggerProps {
  /** The id of the sidebar it toggles; without it, the nearest one. */
  target?: string;
}

const { target = undefined } = defineProps<SidebarTriggerProps>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <button
    type="button"
    class="inline-flex size-8 items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    data-sidebar-trigger="true"
    aria-label="Toggle sidebar"
    :aria-controls="target"
    @click="(event) => requestSidebarToggle(event.currentTarget, target)"
  >
    <slot>
      <HugeIcon :icon="PanelLeftIcon" class="size-4" />
    </slot>
  </button>
</template>
