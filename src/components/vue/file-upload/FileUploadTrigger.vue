<script setup lang="ts">
import { type FileUploadOptions, FileUploadOptionsKey } from "./FileUpload.vue";
import { computed, inject } from "vue";

defineSlots<{ default?(): unknown }>();

const alone = computed((): FileUploadOptions | undefined => undefined);
const options = inject(FileUploadOptionsKey, alone);
</script>

<template>
  <button
    type="button"
    :disabled="options?.disabled ?? false"
    class="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
    data-file-upload-trigger="true"
  >
    <slot>Choose File</slot>
  </button>
</template>
