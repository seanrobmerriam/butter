<script setup lang="ts">
import { Checkbox, Label } from "@butterui/vue";
</script>

<template>
  <div class="flex items-center gap-2">
    <Checkbox id="all" indeterminate />
    <Label for="all">Select all</Label>
  </div>
</template>
