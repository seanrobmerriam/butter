<script setup lang="ts">
import { Label, RadioGroup, RadioGroupItem } from "@/components/vue";
</script>

<template>
  <RadioGroup name="plan" defaultValue="pro">
    <div class="flex items-center gap-2">
      <RadioGroupItem value="free" id="plan-free" />
      <Label for="plan-free">Free</Label>
    </div>
    <div class="flex items-center gap-2">
      <RadioGroupItem value="pro" id="plan-pro" />
      <Label for="plan-pro">Pro</Label>
    </div>
  </RadioGroup>
</template>
