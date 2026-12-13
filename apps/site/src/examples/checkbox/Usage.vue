<script setup lang="ts">
import { Checkbox, Label } from "@/components/vue";
</script>

<template>
  <div class="flex items-center gap-2">
    <Checkbox id="terms" name="terms" />
    <Label for="terms">Accept the terms and conditions</Label>
  </div>
</template>
