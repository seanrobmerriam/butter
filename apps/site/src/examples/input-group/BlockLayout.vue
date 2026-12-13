<script setup lang="ts">
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupTextarea } from "@/components/vue";
</script>

<template>
  <InputGroup layout="block">
    <InputGroupTextarea placeholder="Write a comment…" :rows="3" />
    <InputGroupAddon align="block-end" class="gap-3">
      <InputGroupText>Markdown supported</InputGroupText>
      <InputGroupButton variant="default" size="sm">Post</InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
</template>
