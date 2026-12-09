<script setup lang="ts">
import HugeIcon from "../icon/HugeIcon.vue";
import { ArrowLeft01Icon } from "../icon/icons";
import { CarouselStateKey } from "./Carousel.vue";
import { emptyCarouselState } from "./scroll";
import { computed, inject } from "vue";

defineSlots<{ default?(): unknown }>();

const none = computed(() => emptyCarouselState());
const carousel = inject(CarouselStateKey, none);
</script>

<template>
  <button
    type="button"
    class="absolute left-2 top-1/2 -translate-y-1/2 z-10 inline-flex size-8 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm border shadow-sm hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 transition-colors"
    :disabled="!carousel.canPrev"
    data-carousel-prev="true"
    aria-label="Previous slide"
  >
    <slot>
      <HugeIcon :icon="ArrowLeft01Icon" class="size-4" />
    </slot>
  </button>
</template>
