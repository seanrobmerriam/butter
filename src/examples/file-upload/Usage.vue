<script setup lang="ts">
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@/components/vue";
</script>

<template>
  <FileUpload multiple accept="image/*" :maxSize="5000000">
    <FileUploadDropzone>
      <p>Drag images here, or</p>
      <FileUploadTrigger>Browse files</FileUploadTrigger>
    </FileUploadDropzone>
    <FileUploadInput name="photos" />
    <FileUploadPreview />
  </FileUpload>
</template>
