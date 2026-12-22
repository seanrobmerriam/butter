<script setup lang="ts">
import { Carousel, CarouselContent, CarouselItem, CarouselThumbnail, CarouselThumbnails } from "@butterui/vue";
</script>

<template>
  <Carousel autoplay loop :autoplayDelay="5000" class="w-full max-w-sm">
    <CarouselContent>
      <CarouselItem><img src="/examples/slide-1.svg" alt="Slide 1" /></CarouselItem>
      <CarouselItem><img src="/examples/slide-2.svg" alt="Slide 2" /></CarouselItem>
      <CarouselItem><img src="/examples/slide-3.svg" alt="Slide 3" /></CarouselItem>
    </CarouselContent>
    <CarouselThumbnails>
      <CarouselThumbnail :index="0">
        <img src="/examples/slide-1.svg" alt="" class="h-10 w-16 object-cover" />
      </CarouselThumbnail>
      <CarouselThumbnail :index="1">
        <img src="/examples/slide-2.svg" alt="" class="h-10 w-16 object-cover" />
      </CarouselThumbnail>
      <CarouselThumbnail :index="2">
        <img src="/examples/slide-3.svg" alt="" class="h-10 w-16 object-cover" />
      </CarouselThumbnail>
    </CarouselThumbnails>
  </Carousel>
</template>
