<script setup lang="ts">
import { FileUploadOptionsKey } from "./FileUpload.vue";
import { inject } from "vue";

export interface FileUploadInputProps {
  name?: string;
}

const { name = undefined } = defineProps<FileUploadInputProps>();

const options = inject(FileUploadOptionsKey, undefined);
</script>

<template>
  <input
    type="file"
    :name="name"
    :multiple="options?.multiple ?? false"
    :accept="options?.accept || undefined"
    :disabled="options?.disabled ?? false"
    class="sr-only"
    tabindex="-1"
    data-file-upload-input="true"
  />
</template>
