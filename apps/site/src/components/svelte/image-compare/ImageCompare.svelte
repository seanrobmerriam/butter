<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { capturePointer } from "../slider/track";
  import { comparePosition, compareStep } from "./compare";

  export interface ImageCompareProps {
    /** Image shown on the left of the handle */
    before: string;
    /** Image shown on the right of the handle */
    after: string;
    beforeAlt?: string;
    afterAlt?: string;
    /** Initial handle position, 0–100 */
    defaultPosition?: number;
  }
</script>

<script lang="ts">
  import { mergeStyle } from "../_unframework/mergeStyle";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    | "before"
    | "after"
    | "beforeAlt"
    | "afterAlt"
    | "defaultPosition"
    | "children"
    | "class"
    | "style"
    | "ref"
  > &
    ImageCompareProps & {
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    before,
    after,
    beforeAlt = "Before",
    afterAlt = "After",
    defaultPosition = 50,
    class: className,
    style,
    ref = $bindable(null),
    onpointerdown,
    onpointermove,
    onpointerup,
    onpointercancel,
    ...attributes
  }: Props = $props();

  let moved = $state<number | null>(null);
  let dragging = $state(false);
  const position = $derived(Math.min(100, Math.max(0, moved ?? defaultPosition)));

  function onDown(target: EventTarget | null, pointerId: number, clientX: number) {
    dragging = true;
    capturePointer(target, pointerId);
    moved = comparePosition(target, clientX);
  }

  function onMove(target: EventTarget | null, clientX: number) {
    if (dragging) moved = comparePosition(target, clientX);
  }

  function onKey(key: string, shift: boolean) {
    const next = compareStep(key, position, shift);
    if (next !== null) moved = next;
  }
</script>

<div
  role="presentation"
  class={["group relative w-full select-none overflow-hidden rounded-lg border touch-none", className]}
  data-image-compare="true"
  onpointerdown={(event) => {
    onDown(event.currentTarget, event.pointerId, event.clientX);
    onpointerdown?.(event);
  }}
  onpointermove={(event) => {
    onMove(event.currentTarget, event.clientX);
    onpointermove?.(event);
  }}
  onpointerup={(event) => {
    dragging = false;
    onpointerup?.(event);
  }}
  onpointercancel={(event) => {
    dragging = false;
    onpointercancel?.(event);
  }}
  style={mergeStyle({ "--position": `${position}%` }, style)}
  bind:this={ref}
  {...attributes}
>
  <img src={after} alt={afterAlt} class="block w-full" draggable="false"
  /><img
    src={before}
    alt={beforeAlt}
    draggable="false"
    class="absolute inset-0 size-full object-cover [clip-path:inset(0_calc(100%-var(--position))_0_0)]"
    data-image-compare-before="true"
  /><div
    class="absolute inset-y-0 left-[var(--position)] w-px -translate-x-1/2 bg-white/80 shadow-[0_0_8px_rgba(0,0,0,0.3)]"
    aria-hidden="true"
  ></div
  ><button
    type="button"
    role="slider"
    aria-label="Compare images"
    aria-valuemin="0"
    aria-valuemax="100"
    aria-valuenow={Math.round(position)}
    data-image-compare-handle="true"
    class="absolute top-1/2 left-[var(--position)] flex size-8 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border bg-background text-muted-foreground shadow-md transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
    onkeydown={(event) => {
    	if (["ArrowLeft", "ArrowDown", "ArrowRight", "ArrowUp", "Home", "End"].includes(event.key)) event.preventDefault();
    	onKey(event.key, event.shiftKey);
    }}
  >
    <svg
      class="size-4"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="m9 8-4 4 4 4M15 8l4 4-4 4" />
    </svg>
  </button>
</div>
