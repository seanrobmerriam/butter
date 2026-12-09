import HugeIcon from "../icon/HugeIcon";
import { ArrowLeft01Icon } from "../icon/icons";
import { CarouselStateKey } from "./Carousel";
import { emptyCarouselState } from "./scroll";
import {
  type ComponentProps,
  type JSX,
  children,
  createMemo,
  splitProps,
  useContext,
} from "solid-js";

export interface CarouselPreviousSlots {
  children?: JSX.Element;
}

export default function CarouselPrevious(
  props: CarouselPreviousSlots &
    Omit<ComponentProps<"button">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const content = children(() => props.children);
  const none = createMemo(() => emptyCarouselState());
  const carousel = useContext(CarouselStateKey) ?? {
    get value() {
      return none();
    },
  };

  return (
    <button
      type="button"
      class={
        props.class
          ? `absolute left-2 top-1/2 -translate-y-1/2 z-10 inline-flex size-8 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm border shadow-sm hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 transition-colors ${props.class}`
          : "absolute left-2 top-1/2 -translate-y-1/2 z-10 inline-flex size-8 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm border shadow-sm hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 transition-colors"
      }
      disabled={!carousel.value.canPrev}
      data-carousel-prev="true"
      aria-label="Previous slide"
      {...others}
    >
      {content() ?? <HugeIcon icon={ArrowLeft01Icon} class="size-4" />}
    </button>
  );
}
//# sourceMappingURL=CarouselPrevious.tsx.map
