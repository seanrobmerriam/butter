<script setup lang="ts">
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview } from "@butterui/vue";
</script>

<template>
  <FileUpload multiple accept="image/*" :maxSize="5242880">
    <FileUploadDropzone />
    <FileUploadInput name="photos" />
    <FileUploadPreview />
  </FileUpload>
</template>
