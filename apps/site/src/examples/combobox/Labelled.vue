<script setup lang="ts">
import { Combobox, Field, FieldLabel } from "@butterui/vue";

const groups = [
  {
    options: [
      { value: "light", label: "Light" },
      { value: "dark", label: "Dark" },
      { value: "system", label: "System" },
    ],
  },
];
</script>

<template>
  <Field class="w-56">
    <FieldLabel>Theme</FieldLabel>
    <Combobox :groups="groups" defaultValue="system" size="sm" />
  </Field>
</template>
