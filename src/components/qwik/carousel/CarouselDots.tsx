import { CarouselStateKey } from "./Carousel";
import { emptyCarouselState } from "./scroll";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export interface CarouselDotsProps {
  /** How many dots; defaults to the number of slides. */
  count?: number;
}

export default component$<
  CarouselDotsProps &
    Omit<PropsOf<"div">, "count" | "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ count, class: className, style, ...attributes }) => {
  const none = useComputed$(() => emptyCarouselState());
  const carousel = useContext(CarouselStateKey, (provided?) =>
    provided === undefined ? none : provided,
  );
  const dots = useComputed$(() =>
    Array.from({ length: count ?? carousel.value.count }, (_, index) => index),
  );

  return (
    <div
      class={["flex items-center justify-center gap-1.5 mt-4", className]}
      data-carousel-dots="true"
      style={style}
      {...attributes}
    >
      {dots.value.map((index) => (
        <button
          key={index}
          type="button"
          class="size-2 rounded-full bg-muted transition-colors data-[active]:bg-primary"
          data-carousel-dot="true"
          data-index={index}
          data-active={carousel.value.index === index ? "true" : undefined}
          aria-label={`Go to slide ${index + 1}`}
          aria-current={carousel.value.index === index ? "true" : undefined}
        />
      ))}
    </div>
  );
});
//# sourceMappingURL=CarouselDots.tsx.map
