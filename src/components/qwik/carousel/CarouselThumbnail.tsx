import { CarouselStateKey } from "./Carousel";
import { emptyCarouselState } from "./scroll";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export interface CarouselThumbnailProps {
  /** The slide it shows, from 0. */
  index: number;
}

export default component$<
  CarouselThumbnailProps &
    Omit<PropsOf<"button">, "index" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ index, class: className, style, ...attributes }) => {
  const none = useComputed$(() => emptyCarouselState());
  const carousel = useContext(CarouselStateKey, (provided?) =>
    provided === undefined ? none : provided,
  );
  const active = useComputed$(() => carousel.value.index === index);

  return (
    <button
      type="button"
      class={[
        "overflow-hidden rounded-md border-2 border-transparent transition-colors hover:border-muted-foreground/50 data-[active]:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      ]}
      data-carousel-thumbnail="true"
      data-index={index}
      data-active={active.value ? "true" : undefined}
      aria-label={`Go to slide ${index + 1}`}
      aria-current={active.value ? "true" : undefined}
      style={style}
      {...attributes}
    >
      <Slot />
    </button>
  );
});
//# sourceMappingURL=CarouselThumbnail.tsx.map
