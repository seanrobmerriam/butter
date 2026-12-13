<script setup lang="ts">
import { Field, FieldLabel, NumberInput } from "@/components/vue";
</script>

<template>
  <Field>
    <FieldLabel>Quantity</FieldLabel>
    <NumberInput name="quantity" :min="1" :max="10" :step="1" />
  </Field>
</template>
