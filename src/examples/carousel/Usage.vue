<script setup lang="ts">
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/vue";
</script>

<template>
  <Carousel loop>
    <CarouselContent>
      <CarouselItem><img src="/examples/slide-1.svg" alt="Slide 1" /></CarouselItem>
      <CarouselItem><img src="/examples/slide-2.svg" alt="Slide 2" /></CarouselItem>
      <CarouselItem><img src="/examples/slide-3.svg" alt="Slide 3" /></CarouselItem>
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
    <CarouselDots />
  </Carousel>
</template>
