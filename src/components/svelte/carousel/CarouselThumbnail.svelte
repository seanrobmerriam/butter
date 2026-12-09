<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { emptyCarouselState } from "./scroll";

  export interface CarouselThumbnailProps {
    /** The slide it shows, from 0. */
    index: number;
  }
</script>

<script lang="ts">
  import { CarouselStateKey } from "./Carousel.svelte";
  import { type Snippet, getContext, hasContext } from "svelte";
  import type { ClassValue, HTMLButtonAttributes } from "svelte/elements";

  type Props = Omit<HTMLButtonAttributes, "index" | "children" | "class" | "style" | "ref"> &
    CarouselThumbnailProps & {
      children?: Snippet;
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["button"] | null;
    };

  let {
    index,
    children,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  const none = $derived(emptyCarouselState());
  const carousel = hasContext(CarouselStateKey)
    ? getContext<(typeof CarouselStateKey)["__value"]>(CarouselStateKey)
    : refObject(() => none);
  const active = $derived(carousel.value.index === index);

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
  class={["overflow-hidden rounded-md border-2 border-transparent transition-colors hover:border-muted-foreground/50 data-[active]:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className]}
  data-carousel-thumbnail="true"
  data-index={index}
  data-active={active ? "true" : undefined}
  aria-label={`Go to slide ${index + 1}`}
  aria-current={active ? "true" : undefined}
  {style}
  bind:this={ref}
  {...attributes}
>{@render children?.()}</button>
