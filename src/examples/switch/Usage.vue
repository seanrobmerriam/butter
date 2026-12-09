<script setup lang="ts">
import { Label, Switch } from "@/components/vue";
</script>

<template>
  <div class="flex items-center gap-2">
    <Switch id="airplane" name="airplane" />
    <Label for="airplane">Airplane mode</Label>
  </div>
</template>
