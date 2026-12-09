import { cx } from "../_unframework/cx";
import { CarouselStateKey } from "./Carousel";
import { emptyCarouselState } from "./scroll";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface CarouselContentSlots {
  children?: JSX.Element;
}

export default function CarouselContent(
  props: CarouselContentSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class", "style"]);

  const initial = createMemo(() => emptyCarouselState());
  const carousel = useContext(CarouselStateKey) ?? {
    get value() {
      return initial();
    },
  };
  const perView = createMemo(() => carousel.value.layout.slidesPerView);

  return (
    <div
      class={cx(
        "flex snap-mandatory overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        carousel.value.vertical
          ? "flex-col overflow-y-auto snap-y h-full"
          : "overflow-x-auto snap-x",
        props.class,
      )}
      style={{
        ...{
          gap: `${carousel.value.layout.spacing}px`,
          "--carousel-slide":
            perView() === "auto"
              ? "auto"
              : `calc((100% - ${(perView() - 1) * carousel.value.layout.spacing}px) / ${perView()})`,
        },
        ...props.style,
      }}
      data-carousel-content="true"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=CarouselContent.tsx.map
