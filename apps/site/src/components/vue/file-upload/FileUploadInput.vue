<script setup lang="ts">
import { type FileUploadOptions, FileUploadOptionsKey } from "./FileUpload.vue";
import { computed, inject } from "vue";

export interface FileUploadInputProps {
  name?: string;
}

const { name = undefined } = defineProps<FileUploadInputProps>();

const alone = computed((): FileUploadOptions | undefined => undefined);
const options = inject(FileUploadOptionsKey, alone);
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
