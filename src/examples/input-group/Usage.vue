<script setup lang="ts">
import { HugeIcon, InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/vue";
import { Search01Icon } from "@/components/vue/icon/icons";
</script>

<template>
  <InputGroup>
    <InputGroupAddon><HugeIcon :icon="Search01Icon" size="sm" /></InputGroupAddon>
    <InputGroupInput placeholder="Search…" />
    <InputGroupAddon align="inline-end">
      <InputGroupButton>Go</InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
</template>
