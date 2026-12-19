<script setup lang="ts">
import { FileUpload, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/vue";
</script>

<template>
  <FileUpload>
    <FileUploadTrigger>Choose file</FileUploadTrigger>
    <FileUploadInput name="attachment" />
    <FileUploadPreview />
  </FileUpload>
</template>
