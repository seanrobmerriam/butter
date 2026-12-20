<script setup lang="ts">
import { Field, FieldLabel, Input, Popover, PopoverContent, PopoverTrigger } from "@butterui/vue";
</script>

<template>
  <Popover>
    <PopoverTrigger>Dimensions</PopoverTrigger>
    <PopoverContent side="bottom" align="start" label="Dimensions">
      <Field>
        <FieldLabel for="width">Width</FieldLabel>
        <Input id="width" placeholder="100%" />
      </Field>
    </PopoverContent>
  </Popover>
</template>
