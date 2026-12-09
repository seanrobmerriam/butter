<script lang="ts">
import type { CarouselBreakpointEntry, CarouselLayout } from "./scroll";
import type { ComputedRef, InjectionKey } from "vue";

export interface CarouselState {
  index: number;
  count: number;
  canPrev: boolean;
  canNext: boolean;
  vertical: boolean;
  layout: CarouselLayout;
}

export interface CarouselProps {
  loop?: boolean;
  autoplay?: boolean;
  autoplayDelay?: number;
  pauseOnHover?: boolean;
  slidesPerView?: number | "auto";
  /** Gap between slides in px. */
  spacing?: number;
  orientation?: "horizontal" | "vertical";
  /** Responsive overrides by media query, applied in order: `[{ query: "(min-width: 768px)", options: { slidesPerView: 2 } }]`. */
  breakpoints?: CarouselBreakpointEntry[];
}

export const CarouselStateKey: InjectionKey<ComputedRef<CarouselState>> = Symbol(
  "astroaccess.carousel.state",
);
</script>

<script setup lang="ts">
import { ownPart, ownTarget } from "../lib/dom";
import { currentLayout, lastIndex, scrollToSlide, slides, visibleIndex } from "./scroll";
import { computed, onMounted, onUnmounted, provide, ref, shallowRef, useTemplateRef } from "vue";

const scope = "[data-carousel]";

const {
  loop = false,
  autoplay = false,
  autoplayDelay = 4000,
  pauseOnHover = true,
  slidesPerView = 1,
  spacing = 16,
  orientation = "horizontal",
  breakpoints = [],
} = defineProps<CarouselProps>();
defineSlots<{ default?(): unknown }>();
const index = defineModel<number>("index", { default: 0 });

const root = useTemplateRef<HTMLDivElement>("root");
const count = ref(0);
const layout = shallowRef<CarouselLayout>({ slidesPerView, spacing });
const paused = ref(false);
const timer = shallowRef<ReturnType<typeof setInterval> | null>(null);
const vertical = computed(() => orientation === "vertical");
const last = computed(() => lastIndex(count.value, layout.value.slidesPerView));

const state = computed((): CarouselState => ({
  index: index.value,
  count: count.value,
  canPrev: loop || index.value > 0,
  canNext: loop || index.value < last.value,
  vertical: vertical.value,
  layout: layout.value,
}));

provide(CarouselStateKey, state);

function content(): HTMLElement | null {
  return ownPart(root.value, "[data-carousel-content]", scope);
}

function goTo(next: number) {
  const target =
    next > last.value ? (loop ? 0 : last.value) : next < 0 ? (loop ? last.value : 0) : next;
  index.value = target;
  scrollToSlide(content(), target, vertical.value);
}

function onScroll() {
  index.value = Math.min(visibleIndex(content(), vertical.value), last.value);
}

function onResize() {
  layout.value = currentLayout({ slidesPerView, spacing }, breakpoints);
  count.value = slides(content()).length;
}

onMounted(() => {
  onResize();
  content()?.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  if (index.value > 0) scrollToSlide(content(), index.value, vertical.value);
  if (autoplay) {
    timer.value = setInterval(() => {
      if (!paused.value) goTo(index.value + 1);
    }, autoplayDelay);
  }
});

onUnmounted(() => {
  window.removeEventListener("resize", onResize);
  if (timer.value !== null) clearInterval(timer.value);
});

function onClick(event: MouseEvent) {
  const target = event.target;
  const self = event.currentTarget;
  if (ownTarget(target, self, "[data-carousel-prev]", scope)) goTo(index.value - 1);
  else if (ownTarget(target, self, "[data-carousel-next]", scope)) goTo(index.value + 1);
  else {
    const jump = ownTarget(target, self, "[data-carousel-dot], [data-carousel-thumbnail]", scope)
      ?.dataset.index;
    if (jump !== undefined) goTo(Number(jump));
  }
}
</script>

<template>
  <div
    ref="root"
    role="presentation"
    class="relative"
    data-carousel="true"
    :data-orientation="orientation"
    @click="(event) => onClick(event)"
    @mouseenter="paused = pauseOnHover"
    @mouseleave="paused = false"
  >
    <div role="region" aria-roledescription="carousel" aria-label="Carousel" class="contents">
      <slot />
    </div>
  </div>
</template>
