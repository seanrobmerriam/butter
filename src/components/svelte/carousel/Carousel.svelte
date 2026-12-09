<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { ownPart, ownTarget } from "../lib/dom";
  import {
    type CarouselBreakpointEntry,
    type CarouselLayout,
    currentLayout,
    lastIndex,
    scrollToSlide,
    slides,
    visibleIndex,
  } from "./scroll";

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

  const scope = "[data-carousel]";

  export const CarouselStateKey = Symbol("astroaccess.carousel.state") as symbol & {
    readonly __value: { readonly value: CarouselState };
  };
</script>

<script lang="ts">
  import { type Snippet, onMount, setContext, untrack } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    | "loop"
    | "autoplay"
    | "autoplayDelay"
    | "pauseOnHover"
    | "slidesPerView"
    | "spacing"
    | "orientation"
    | "breakpoints"
    | "index"
    | "children"
    | "class"
    | "style"
    | "ref"
  > &
    CarouselProps & {
      index?: number;
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    loop = false,
    autoplay = false,
    autoplayDelay = 4000,
    pauseOnHover = true,
    slidesPerView = 1,
    spacing = 16,
    orientation = "horizontal",
    breakpoints = [],
    index = $bindable(0),
    children,
    class: className,
    style,
    ref = $bindable(null),
    onclick,
    onmouseenter,
    onmouseleave,
    ...attributes
  }: Props = $props();

  let root: HTMLDivElement | null = null;
  let count = $state(0);
  let layout = $state.raw<CarouselLayout>(untrack(() => ({ slidesPerView, spacing })));
  let paused = $state(false);
  let timer = $state.raw<ReturnType<typeof setInterval> | null>(null);
  const vertical = $derived(orientation === "vertical");
  const last = $derived(lastIndex(count, layout.slidesPerView));

  const state = $derived.by((): CarouselState => ({
    index: index,
    count: count,
    canPrev: loop || index > 0,
    canNext: loop || index < last,
    vertical: vertical,
    layout: layout,
  }));

  setContext(
    CarouselStateKey,
    refObject(() => state),
  );

  function content(): HTMLElement | null {
    return ownPart(root, "[data-carousel-content]", scope);
  }

  function goTo(next: number) {
    const target = next > last ? (loop ? 0 : last) : next < 0 ? (loop ? last : 0) : next;
    index = target;
    scrollToSlide(content(), target, vertical);
  }

  function onScroll() {
    index = Math.min(visibleIndex(content(), vertical), last);
  }

  function onResize() {
    layout = currentLayout({ slidesPerView, spacing }, breakpoints);
    count = slides(content()).length;
  }

  onMount(() => {
    onResize();
    content()?.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    if (index > 0) scrollToSlide(content(), index, vertical);
    if (autoplay) {
      timer = setInterval(() => {
        if (!paused) goTo(index + 1);
      }, autoplayDelay);
    }
  });

  onMount(() => () => {
    window.removeEventListener("resize", onResize);
    if (timer !== null) clearInterval(timer);
  });

  function onClick(event: MouseEvent) {
    const target = event.target;
    const self = event.currentTarget;
    if (ownTarget(target, self, "[data-carousel-prev]", scope)) goTo(index - 1);
    else if (ownTarget(target, self, "[data-carousel-next]", scope)) goTo(index + 1);
    else {
      const jump = ownTarget(target, self, "[data-carousel-dot], [data-carousel-thumbnail]", scope)
        ?.dataset.index;
      if (jump !== undefined) goTo(Number(jump));
    }
  }

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  bind:this={() => root, (element) => {
    root = element;
    ref = element;
  }}
  role="presentation"
  class={["relative", className]}
  data-carousel="true"
  data-orientation={orientation}
  onclick={(event) => {
    onClick(event);
    onclick?.(event);
  }}
  onmouseenter={(event) => {
    paused = pauseOnHover;
    onmouseenter?.(event);
  }}
  onmouseleave={(event) => {
    paused = false;
    onmouseleave?.(event);
  }}
  {style}
  {...attributes}
>
  <div
    role="region"
    aria-roledescription="carousel"
    aria-label="Carousel"
    class="contents"
  >{@render children?.()}</div>
</div>
