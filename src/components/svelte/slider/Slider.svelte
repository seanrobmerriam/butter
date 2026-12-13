<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import {
    capturePointer,
    closestIndex,
    keyValue,
    percentOf,
    pointerPercent,
    valueAt,
  } from "./track";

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
</script>

<script lang="ts">
  import { styleText } from "../_unframework/styleText";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    | "defaultValue"
    | "min"
    | "max"
    | "step"
    | "disabled"
    | "orientation"
    | "name"
    | "value"
    | "children"
    | "class"
    | "style"
    | "ref"
  > &
    SliderProps & {
      value?: number[];
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    defaultValue = [0],
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    orientation = "horizontal",
    name,
    value = $bindable(),
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  let track: HTMLDivElement | null = null;
  let dragging = $state<number | null>(null);
  const values = $derived(value ?? defaultValue);
  const vertical = $derived(orientation === "vertical");

  const range = $derived.by(() => {
    const list = values;
    if (list.length === 1) return { start: 0, size: percentOf(list[0] ?? min, min, max) };
    const sorted = [...list].sort((a, b) => a - b);
    const start = percentOf(sorted[0] ?? min, min, max);
    return { start, size: percentOf(sorted[sorted.length - 1] ?? min, min, max) - start };
  });

  function setValue(index: number, next: number) {
    value = values.map((current, i) => (i === index ? next : current));
  }

  function onTrackDown(clientX: number, clientY: number) {
    const next = valueAt(pointerPercent(track, clientX, clientY, vertical), min, max, step);
    setValue(closestIndex(values, next), next);
  }

  function onThumbDown(index: number, target: EventTarget | null, pointerId: number) {
    dragging = index;
    capturePointer(target, pointerId);
  }

  function onThumbMove(clientX: number, clientY: number) {
    const index = dragging;
    if (index === null) return;
    setValue(index, valueAt(pointerPercent(track, clientX, clientY, vertical), min, max, step));
  }

  function onThumbKey(target: EventTarget | null, key: string) {
    const index = target instanceof HTMLElement ? Number(target.dataset["index"] ?? "-1") : -1;
    if (index < 0) return;
    const next = keyValue(key, values[index] ?? min, min, max, step);
    if (next !== null) setValue(index, next);
  }
</script>

<div
  data-slider="true"
  data-orientation={orientation}
  data-disabled={disabled ? "true" : undefined}
  class={["relative flex touch-none select-none justify-center", vertical ? "h-full min-h-32 w-5" : "w-full h-5 items-center", disabled ? "opacity-50 pointer-events-none" : null, className]}
  role="group"
  aria-disabled={disabled ? "true" : "false"}
  {style}
  bind:this={ref}
  {...attributes}
>
  <div
    bind:this={track}
    role="presentation"
    class={["relative overflow-hidden rounded-full bg-secondary cursor-pointer", vertical ? "w-1 h-full" : "h-1 w-full"]}
    data-slider-track="true"
    onpointerdown={(event) => onTrackDown(event.clientX, event.clientY)}
  >
    <div
      data-slider-range="true"
      class={["absolute bg-primary", vertical ? "w-full" : "h-full"]}
      style={styleText(vertical
        ? { bottom: `${range.start}%`, height: `${range.size}%` }
        : { left: `${range.start}%`, width: `${range.size}%` })}
    ></div>
  </div
  ><div
    role="presentation"
    class="contents"
    onkeydown={(event) => {
    	if (["ArrowRight", "ArrowUp", "ArrowLeft", "ArrowDown", "Home", "End"].includes(event.key)) event.preventDefault();
    	onThumbKey(event.target, event.key);
    }}
  >
    {#each values as thumb, index (index)}
      <div
        data-slider-thumb="true"
        data-index={index}
        class={["absolute z-[1] block size-3.5 rounded-full border-2 border-primary bg-background", "ring-offset-background transition-colors", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", "cursor-grab active:cursor-grabbing", vertical ? "left-1/2 -translate-x-1/2 translate-y-1/2" : "top-1/2 -translate-x-1/2 -translate-y-1/2"]}
        style={styleText(vertical ? { bottom: `${percentOf(thumb, min, max)}%` } : { left: `${percentOf(thumb, min, max)}%` })}
        role="slider"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={thumb}
        aria-orientation={orientation}
        aria-label={values.length > 1 ? `Value ${index + 1}` : "Value"}
        tabindex={disabled ? -1 : 0}
        onpointerdown={(event) => onThumbDown(index, event.currentTarget, event.pointerId)}
        onpointermove={(event) => onThumbMove(event.clientX, event.clientY)}
        onpointerup={() => (dragging = null)}
        onpointercancel={() => (dragging = null)}
      ></div>
    {/each}
  </div
  >{#if name}
    {#each values as thumb, index (index)}
      <input type="hidden" {name} {...{ value: String(thumb) }} />
    {/each}
  {/if}
</div>
