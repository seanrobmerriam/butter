<script setup lang="ts">
import { CarouselStateKey } from "./Carousel.vue";
import { emptyCarouselState } from "./scroll";
import { computed, inject } from "vue";

export interface CarouselThumbnailProps {
  /** The slide it shows, from 0. */
  index: number;
}

const { index } = defineProps<CarouselThumbnailProps>();
defineSlots<{ default?(): unknown }>();

const none = computed(() => emptyCarouselState());
const carousel = inject(CarouselStateKey, none);
const active = computed(() => carousel.value.index === index);
</script>

<template>
  <button
    type="button"
    class="overflow-hidden rounded-md border-2 border-transparent transition-colors hover:border-muted-foreground/50 data-[active]:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    data-carousel-thumbnail="true"
    :data-index="index"
    :data-active="active ? 'true' : undefined"
    :aria-label="`Go to slide ${index + 1}`"
    :aria-current="active ? 'true' : undefined"
  >
    <slot />
  </button>
</template>
