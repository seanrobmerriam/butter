<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts">
  import HugeIcon from "../icon/HugeIcon.svelte";
  import { ArrowLeft01Icon } from "../icon/icons";
  import { CarouselStateKey } from "./Carousel.svelte";
  import { emptyCarouselState } from "./scroll";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, HTMLButtonAttributes } from "svelte/elements";

  type Props = Omit<HTMLButtonAttributes, "children" | "class" | "style" | "ref"> & {
    children?: Snippet;
    class?: ClassValue;
    style?: string;
    ref?: HTMLElementTagNameMap["button"] | null;
  };

  let { children, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const none = $derived(emptyCarouselState());
  const carousel = hasContext(CarouselStateKey)
    ? getContext<(typeof CarouselStateKey)["__value"]>(CarouselStateKey)
    : refObject(() => none);

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<button
  type="button"
  class={["absolute left-2 top-1/2 -translate-y-1/2 z-10 inline-flex size-8 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm border shadow-sm hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 transition-colors", className]}
  disabled={!carousel.value.canPrev}
  data-carousel-prev="true"
  aria-label="Previous slide"
  {style}
  bind:this={ref}
  {...attributes}
>
  {#if children}{@render children()}{:else}<HugeIcon icon={ArrowLeft01Icon} class="size-4" />{/if}
</button>
