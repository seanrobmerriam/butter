import { KeyedFor } from "../_unframework/KeyedFor";
import { CarouselStateKey } from "./Carousel";
import { emptyCarouselState } from "./scroll";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface CarouselDotsProps {
  /** How many dots; defaults to the number of slides. */
  count?: number;
}

export default function CarouselDots(
  props: CarouselDotsProps &
    Omit<ComponentProps<"div">, "count" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["count", "class"]);

  const none = createMemo(() => emptyCarouselState());
  const carousel = useContext(CarouselStateKey) ?? {
    get value() {
      return none();
    },
  };
  const dots = createMemo(() =>
    Array.from({ length: props.count ?? carousel.value.count }, (_, index) => index),
  );

  return (
    <div
      class={
        props.class
          ? `flex items-center justify-center gap-1.5 mt-4 ${props.class}`
          : "flex items-center justify-center gap-1.5 mt-4"
      }
      data-carousel-dots="true"
      {...others}
    >
      <KeyedFor each={dots()} by={(index) => index}>
        {(index) => (
          <button
            type="button"
            class="size-2 rounded-full bg-muted transition-colors data-[active]:bg-primary"
            data-carousel-dot="true"
            data-index={index.value}
            data-active={carousel.value.index === index.value ? "true" : undefined}
            aria-label={`Go to slide ${index.value + 1}`}
            aria-current={carousel.value.index === index.value ? "true" : undefined}
          />
        )}
      </KeyedFor>
    </div>
  );
}
//# sourceMappingURL=CarouselDots.tsx.map
