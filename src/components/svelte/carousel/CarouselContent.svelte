<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import { mergeStyle } from "../_unframework/mergeStyle";
  import { CarouselStateKey } from "./Carousel.svelte";
  import { emptyCarouselState } from "./scroll";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["div"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const initial = $derived(emptyCarouselState());
  const carousel = hasContext(CarouselStateKey)
    ? getContext<(typeof CarouselStateKey)["__value"]>(CarouselStateKey)
    : refObject(() => initial);
  const perView = $derived(carousel.value.layout.slidesPerView);

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  class={["flex snap-mandatory overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", carousel.value.vertical ? "flex-col overflow-y-auto snap-y h-full" : "overflow-x-auto snap-x", className]}
  data-carousel-content="true"
  style={mergeStyle({ gap: `${carousel.value.layout.spacing}px`, "--carousel-slide": perView === "auto"
    ? "auto"
    : `calc((100% - ${(perView - 1) * carousel.value.layout.spacing}px) / ${perView})` }, style)}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</div>
