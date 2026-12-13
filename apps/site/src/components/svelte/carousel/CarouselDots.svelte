<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { emptyCarouselState } from "./scroll";

  export interface CarouselDotsProps {
    /** How many dots; defaults to the number of slides. */
    count?: number;
  }
</script>

<script lang="ts">
  import { CarouselStateKey } from "./Carousel.svelte";
  import { getContext, hasContext } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<SvelteHTMLElements["div"], "count" | "children" | "class" | "style" | "ref"> &
    CarouselDotsProps & {
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let { count, class: className, style, ref = $bindable(null), ...attributes }: Props = $props();

  const none = $derived(emptyCarouselState());
  const carousel = hasContext(CarouselStateKey)
    ? getContext<(typeof CarouselStateKey)["__value"]>(CarouselStateKey)
    : refObject(() => none);
  const dots = $derived(Array.from({ length: count ?? carousel.value.count }, (_, index) => index));

  function refObject<T>(get: () => T): { readonly value: T } {
    return {
      get value() {
        return get();
      },
    };
  }
</script>

<div
  class={["flex items-center justify-center gap-1.5 mt-4", className]}
  data-carousel-dots="true"
  {style}
  bind:this={ref}
  {...attributes}
>
  {#each dots as index (index)}
    <button
      type="button"
      class="size-2 rounded-full bg-muted transition-colors data-[active]:bg-primary"
      data-carousel-dot="true"
      data-index={index}
      data-active={carousel.value.index === index ? "true" : undefined}
      aria-label={`Go to slide ${index + 1}`}
      aria-current={carousel.value.index === index ? "true" : undefined}
    ></button>
  {/each}
</div>
