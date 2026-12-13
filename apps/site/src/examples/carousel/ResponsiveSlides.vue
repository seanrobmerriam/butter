<script setup lang="ts">
import { Card, CardContent, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/vue";

const breakpoints = [
  { query: "(min-width: 640px)", options: { slidesPerView: 2 } },
  { query: "(min-width: 1024px)", options: { slidesPerView: 3, spacing: 24 } },
];
</script>

<template>
  <Carousel :breakpoints="breakpoints" class="w-full min-w-0 px-12">
    <CarouselContent>
      <CarouselItem><Card><CardContent>One</CardContent></Card></CarouselItem>
      <CarouselItem><Card><CardContent>Two</CardContent></Card></CarouselItem>
      <CarouselItem><Card><CardContent>Three</CardContent></Card></CarouselItem>
      <CarouselItem><Card><CardContent>Four</CardContent></Card></CarouselItem>
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
  </Carousel>
</template>
