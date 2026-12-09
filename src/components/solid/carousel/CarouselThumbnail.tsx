import { CarouselStateKey } from "./Carousel";
import { emptyCarouselState } from "./scroll";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface CarouselThumbnailProps {
  /** The slide it shows, from 0. */
  index: number;
}

export interface CarouselThumbnailSlots {
  children?: JSX.Element;
}

export default function CarouselThumbnail(
  props: CarouselThumbnailProps &
    CarouselThumbnailSlots &
    Omit<ComponentProps<"button">, "index" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["index", "children", "class"]);

  const none = createMemo(() => emptyCarouselState());
  const carousel = useContext(CarouselStateKey) ?? {
    get value() {
      return none();
    },
  };
  const active = createMemo(() => carousel.value.index === props.index);

  return (
    <button
      type="button"
      class={
        props.class
          ? `overflow-hidden rounded-md border-2 border-transparent transition-colors hover:border-muted-foreground/50 data-[active]:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${props.class}`
          : "overflow-hidden rounded-md border-2 border-transparent transition-colors hover:border-muted-foreground/50 data-[active]:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      }
      data-carousel-thumbnail="true"
      data-index={props.index}
      data-active={active() ? "true" : undefined}
      aria-label={`Go to slide ${props.index + 1}`}
      aria-current={active() ? "true" : undefined}
      {...others}
    >
      {props.children}
    </button>
  );
}
//# sourceMappingURL=CarouselThumbnail.tsx.map
