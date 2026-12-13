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

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  const initial = useComputed$(() => emptyCarouselState());
  const carousel = useContext(CarouselStateKey, (provided?) =>
    provided === undefined ? initial : provided,
  );
  const perView = useComputed$(() => carousel.value.layout.slidesPerView);

  return (
    <div
      class={[
        "flex snap-mandatory overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        carousel.value.vertical
          ? "flex-col overflow-y-auto snap-y h-full"
          : "overflow-x-auto snap-x",
        className,
      ]}
      style={{
        gap: `${carousel.value.layout.spacing}px`,
        "--carousel-slide":
          perView.value === "auto"
            ? "auto"
            : `calc((100% - ${(perView.value - 1) * carousel.value.layout.spacing}px) / ${perView.value})`,
        ...style,
      }}
      data-carousel-content="true"
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=CarouselContent.tsx.map
