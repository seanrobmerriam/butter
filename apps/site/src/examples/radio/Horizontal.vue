<script setup lang="ts">
import { Label, RadioGroup, RadioGroupItem } from "@butterui/vue";
</script>

<template>
  <RadioGroup
    name="density"
    defaultValue="comfortable"
    orientation="horizontal"
    class="gap-6"
  >
    <div class="flex items-center gap-2">
      <RadioGroupItem value="compact" id="density-compact" size="lg" />
      <Label for="density-compact">Compact</Label>
    </div>
    <div class="flex items-center gap-2">
      <RadioGroupItem value="comfortable" id="density-comfortable" size="lg" />
      <Label for="density-comfortable">Comfortable</Label>
    </div>
  </RadioGroup>
</template>
