<script setup lang="ts">
import { HugeIcon, Toggle } from "@/components/vue";
import { TextBoldIcon } from "@/components/vue/icon/icons";
</script>

<template>
  <Toggle aria-label="Bold"><HugeIcon :icon="TextBoldIcon" size="sm" /></Toggle>
</template>
