<script setup lang="ts">
import {
  capturePointer,
  closestIndex,
  keyValue,
  percentOf,
  pointerPercent,
  valueAt,
} from "./track";
import { computed, ref, useTemplateRef } from "vue";

export interface SliderProps {
  /** The values at first, when `v-model:value` isn't bound: one for a slider, two for a range. */
  defaultValue?: number[];
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  orientation?: "horizontal" | "vertical";
  /** Submits each value under this name with a form. */
  name?: string;
}

const {
  defaultValue = [0],
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  orientation = "horizontal",
  name = undefined,
} = defineProps<SliderProps>();
const value = defineModel<number[] | undefined>("value", { default: undefined });

const track = useTemplateRef<HTMLDivElement>("track");
const dragging = ref<number | null>(null);
const values = computed(() => value.value ?? defaultValue);
const vertical = computed(() => orientation === "vertical");

const range = computed(() => {
  const list = values.value;
  if (list.length === 1) return { start: 0, size: percentOf(list[0] ?? min, min, max) };
  const sorted = [...list].sort((a, b) => a - b);
  const start = percentOf(sorted[0] ?? min, min, max);
  return { start, size: percentOf(sorted[sorted.length - 1] ?? min, min, max) - start };
});

function setValue(index: number, next: number) {
  value.value = values.value.map((current, i) => (i === index ? next : current));
}

function onTrackDown(clientX: number, clientY: number) {
  const next = valueAt(
    pointerPercent(track.value, clientX, clientY, vertical.value),
    min,
    max,
    step,
  );
  setValue(closestIndex(values.value, next), next);
}

function onThumbDown(index: number, target: EventTarget | null, pointerId: number) {
  dragging.value = index;
  capturePointer(target, pointerId);
}

function onThumbMove(clientX: number, clientY: number) {
  const index = dragging.value;
  if (index === null) return;
  setValue(
    index,
    valueAt(pointerPercent(track.value, clientX, clientY, vertical.value), min, max, step),
  );
}

function onThumbKey(target: EventTarget | null, key: string) {
  const index = target instanceof HTMLElement ? Number(target.dataset["index"] ?? "-1") : -1;
  if (index < 0) return;
  const next = keyValue(key, values.value[index] ?? min, min, max, step);
  if (next !== null) setValue(index, next);
}

function onKeydown(event: KeyboardEvent) {
  if (["ArrowRight", "ArrowUp", "ArrowLeft", "ArrowDown", "Home", "End"].includes(event.key))
    event.preventDefault();
  onThumbKey(event.target, event.key);
}
</script>

<template>
  <div
    data-slider="true"
    :data-orientation="orientation"
    :data-disabled="disabled ? 'true' : undefined"
    class="relative flex touch-none select-none justify-center"
    :class="[vertical ? 'h-full min-h-32 w-5' : 'w-full h-5 items-center', disabled ? 'opacity-50 pointer-events-none' : null]"
    role="group"
    :aria-disabled="disabled ? 'true' : 'false'"
  >
    <div
      ref="track"
      role="presentation"
      class="relative overflow-hidden rounded-full bg-secondary cursor-pointer"
      :class="vertical ? 'w-1 h-full' : 'h-1 w-full'"
      data-slider-track="true"
      @pointerdown="(event) => onTrackDown(event.clientX, event.clientY)"
    >
      <div
        data-slider-range="true"
        class="absolute bg-primary"
        :class="vertical ? 'w-full' : 'h-full'"
        :style="vertical
          ? { bottom: `${range.start}%`, height: `${range.size}%` }
          : { left: `${range.start}%`, width: `${range.size}%` }"
      ></div>
    </div>
    <div role="presentation" class="contents" @keydown="onKeydown">
      <div
        v-for="(thumb, index) in values"
        :key="index"
        data-slider-thumb="true"
        :data-index="index"
        class="absolute z-[1] block size-3.5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-grab active:cursor-grabbing"
        :class="vertical ? 'left-1/2 -translate-x-1/2 translate-y-1/2' : 'top-1/2 -translate-x-1/2 -translate-y-1/2'"
        :style="vertical ? { bottom: `${percentOf(thumb, min, max)}%` } : { left: `${percentOf(thumb, min, max)}%` }"
        role="slider"
        :aria-valuemin="min"
        :aria-valuemax="max"
        :aria-valuenow="thumb"
        :aria-orientation="orientation"
        :aria-label="values.length > 1 ? `Value ${index + 1}` : 'Value'"
        :tabindex="disabled ? -1 : 0"
        @pointerdown="(event) => onThumbDown(index, event.currentTarget, event.pointerId)"
        @pointermove="(event) => onThumbMove(event.clientX, event.clientY)"
        @pointerup="dragging = null"
        @pointercancel="dragging = null"
      ></div>
    </div>
    <template v-if="name">
      <input
        v-for="(thumb, index) in values"
        :key="index"
        type="hidden"
        :name="name"
        :value="String(thumb)"
      />
    </template>
  </div>
</template>
