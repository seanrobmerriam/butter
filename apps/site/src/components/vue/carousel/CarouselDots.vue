<script setup lang="ts">
import { CarouselStateKey } from "./Carousel.vue";
import { emptyCarouselState } from "./scroll";
import { computed, inject } from "vue";

export interface CarouselDotsProps {
  /** How many dots; defaults to the number of slides. */
  count?: number;
}

const { count = undefined } = defineProps<CarouselDotsProps>();

const none = computed(() => emptyCarouselState());
const carousel = inject(CarouselStateKey, none);
const dots = computed(() =>
  Array.from({ length: count ?? carousel.value.count }, (_, index) => index),
);
</script>

<template>
  <div class="flex items-center justify-center gap-1.5 mt-4" data-carousel-dots="true">
    <button
      v-for="index in dots"
      :key="index"
      type="button"
      class="size-2 rounded-full bg-muted transition-colors data-[active]:bg-primary"
      data-carousel-dot="true"
      :data-index="index"
      :data-active="carousel.index === index ? 'true' : undefined"
      :aria-label="`Go to slide ${index + 1}`"
      :aria-current="carousel.index === index ? 'true' : undefined"
    ></button>
  </div>
</template>
