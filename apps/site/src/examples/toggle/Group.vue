<script setup lang="ts">
import { HugeIcon, ToggleGroup, ToggleGroupItem } from "@/components/vue";
import { TextBoldIcon, TextItalicIcon, TextUnderlineIcon } from "@/components/vue/icon/icons";
</script>

<template>
  <ToggleGroup type="multiple" variant="outline" :defaultValue="['bold']">
    <ToggleGroupItem value="bold" aria-label="Bold">
      <HugeIcon :icon="TextBoldIcon" size="sm" />
    </ToggleGroupItem>
    <ToggleGroupItem value="italic" aria-label="Italic">
      <HugeIcon :icon="TextItalicIcon" size="sm" />
    </ToggleGroupItem>
    <ToggleGroupItem value="underline" aria-label="Underline">
      <HugeIcon :icon="TextUnderlineIcon" size="sm" />
    </ToggleGroupItem>
  </ToggleGroup>
</template>
