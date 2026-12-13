<script setup lang="ts">
import HugeIcon from "../icon/HugeIcon.vue";
import { CircleIcon } from "../icon/icons";

defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div
    class="flex items-center justify-center text-muted-foreground"
    role="separator"
    aria-orientation="vertical"
    data-otp-separator="true"
  >
    <slot>
      <HugeIcon :icon="CircleIcon" class="size-4" />
    </slot>
  </div>
</template>
