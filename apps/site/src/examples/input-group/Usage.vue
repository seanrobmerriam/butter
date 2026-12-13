<script setup lang="ts">
import { HugeIcon, InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@butterui/vue";
import { Search01Icon } from "@hugeicons/core-free-icons";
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
