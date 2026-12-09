<script setup lang="ts">
import { ref } from "vue";

export interface AvatarImageProps {
  src: string;
  alt: string;
}

const { src, alt } = defineProps<AvatarImageProps>();

const failed = ref(false);
</script>

<template>
  <img
    :src="src"
    :alt="alt"
    class="absolute inset-0 aspect-square h-full w-full object-cover z-10"
    :class="failed ? 'hidden' : null"
    @error="failed = true"
  />
</template>
