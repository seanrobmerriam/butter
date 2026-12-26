<script setup lang="ts">
import { ModelSelector } from "@butterui/vue";

const models = [
  { value: "swift-2", label: "Swift 2", provider: "Northwind", description: "Quick answers", meta: "128K" },
  { value: "deep-2", label: "Deep 2", provider: "Northwind", description: "Long, careful work", meta: "1M" },
  { value: "atlas", label: "Atlas", provider: "Contoso", description: "Images and text", meta: "200K" },
  { value: "atlas-mini", label: "Atlas Mini", provider: "Contoso", disabled: true },
];
</script>

<template>
  <ModelSelector :models="models" defaultValue="swift-2" />
</template>
