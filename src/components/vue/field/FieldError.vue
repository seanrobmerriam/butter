<script setup lang="ts">
import { FieldIdsKey, FieldInvalidKey } from "./Field.vue";
import { computed, inject } from "vue";

defineSlots<{ default?(): unknown }>();

const ids = inject(FieldIdsKey, undefined);
const valid = computed(() => false);
const invalid = inject(FieldInvalidKey, valid);
</script>

<template>
  <p
    :id="ids?.error"
    class="text-sm font-medium text-destructive"
    :class="invalid ? null : 'hidden'"
    data-field-error="true"
    role="alert"
  >
    <slot />
  </p>
</template>
