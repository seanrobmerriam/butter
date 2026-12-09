<script setup lang="ts">
import { Button, Field, FieldLabel, Input, Popover, PopoverContent, PopoverTrigger } from "@/components/vue";
</script>

<template>
  <Popover>
    <PopoverTrigger><Button variant="outline">Dimensions</Button></PopoverTrigger>
    <PopoverContent side="bottom" align="start">
      <Field>
        <FieldLabel for="width">Width</FieldLabel>
        <Input id="width" placeholder="100%" />
      </Field>
    </PopoverContent>
  </Popover>
</template>
