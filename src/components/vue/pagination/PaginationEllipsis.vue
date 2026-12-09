<script setup lang="ts">
import HugeIcon from "../icon/HugeIcon.vue";
import { MoreHorizontalIcon } from "../icon/icons";
</script>

<template>
  <span class="flex size-9 items-center justify-center">
    <HugeIcon :icon="MoreHorizontalIcon" class="size-4" />
    <span class="sr-only">More pages</span>
  </span>
</template>
