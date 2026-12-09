<script setup lang="ts">
import { NumberInput } from "@/components/vue";
</script>

<template>
  <NumberInput name="quantity" :min="1" :max="10" :step="1" />
</template>
