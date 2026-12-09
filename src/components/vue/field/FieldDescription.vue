<script setup lang="ts">
import { FieldIdsKey } from "./Field.vue";
import { inject } from "vue";

defineSlots<{ default?(): unknown }>();

const ids = inject(FieldIdsKey, undefined);
</script>

<template>
  <p :id="ids?.description" class="text-sm text-muted-foreground" data-field-description="true">
    <slot />
  </p>
</template>
