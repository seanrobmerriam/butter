<script setup lang="ts">
import { CarouselStateKey } from "./Carousel.vue";
import { emptyCarouselState } from "./scroll";
import { computed, inject } from "vue";

defineSlots<{ default?(): unknown }>();

const initial = computed(() => emptyCarouselState());
const carousel = inject(CarouselStateKey, initial);
const perView = computed(() => carousel.value.layout.slidesPerView);
</script>

<template>
  <div
    class="flex snap-mandatory overscroll-contain [scrollbar-width:none] [&amp;::-webkit-scrollbar]:hidden"
    :class="carousel.vertical ? 'flex-col overflow-y-auto snap-y h-full' : 'overflow-x-auto snap-x'"
    :style="{ gap: `${carousel.layout.spacing}px`, '--carousel-slide': perView === 'auto'
      ? 'auto'
      : `calc((100% - ${(perView - 1) * carousel.layout.spacing}px) / ${perView})` }"
    data-carousel-content="true"
  >
    <slot />
  </div>
</template>
