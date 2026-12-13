<script setup lang="ts">
export interface MarqueeProps {
  /** Seconds for one full loop. Lower is faster. */
  duration?: number;
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  /** Fade the edges out with a mask. */
  fade?: boolean;
  /** Gap between items in px. */
  gap?: number;
}

const {
  duration = 30,
  direction = "left",
  pauseOnHover = true,
  fade = true,
  gap = 32,
} = defineProps<MarqueeProps>();
defineSlots<{ default?(): unknown }>();
</script>

<template>
  <div
    class="marquee relative flex overflow-hidden"
    :data-direction="direction"
    :data-pause-on-hover="pauseOnHover ? 'true' : undefined"
    :data-fade="fade ? 'true' : undefined"
    :style="{ '--marquee-duration': `${duration}s`, '--marquee-gap': `${gap}px` }"
    data-uf-59a45173=""
  >
    <div class="track flex shrink-0 items-center" data-uf-59a45173="">
      <div class="group flex shrink-0 items-center" data-uf-59a45173="">
        <slot />
      </div>
      <div class="group flex shrink-0 items-center" aria-hidden="true" data-uf-59a45173="">
        <slot />
      </div>
    </div>
  </div>
</template>

<style src="./Marquee.uf.tsx.css"></style>
