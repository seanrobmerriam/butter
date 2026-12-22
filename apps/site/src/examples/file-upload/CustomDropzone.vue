<script setup lang="ts">
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview } from "@butterui/vue";
</script>

<template>
  <FileUpload accept=".pdf">
    <FileUploadDropzone>
      <p class="text-sm font-medium">Drop your CV here</p>
      <p class="text-xs text-muted-foreground">PDF only</p>
    </FileUploadDropzone>
    <FileUploadInput name="cv" />
    <FileUploadPreview />
  </FileUpload>
</template>
