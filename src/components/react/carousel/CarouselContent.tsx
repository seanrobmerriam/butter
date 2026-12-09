import { cx } from "../_unframework/cx";
import { CarouselStateKey } from "./Carousel";
import { emptyCarouselState } from "./scroll";
import {
  type CSSProperties,
  type ComponentPropsWithRef,
  type ReactNode,
  use,
  useMemo,
} from "react";

export interface CarouselContentSlots {
  children?: ReactNode;
}

export type CarouselContentAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function CarouselContent({
  children,
  className,
  style,
  ...attributes
}: CarouselContentSlots & CarouselContentAttributes) {
  const initial = useMemo(() => emptyCarouselState(), []);
  const carousel = use(CarouselStateKey) ?? refObject(initial);
  const perView = useMemo(() => carousel.value.layout.slidesPerView, [carousel]);

  return (
    <div
      className={cx(
        "flex snap-mandatory overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        carousel.value.vertical
          ? "flex-col overflow-y-auto snap-y h-full"
          : "overflow-x-auto snap-x",
        className,
      )}
      style={
        {
          gap: `${carousel.value.layout.spacing}px`,
          "--carousel-slide":
            perView === "auto"
              ? "auto"
              : `calc((100% - ${(perView - 1) * carousel.value.layout.spacing}px) / ${perView})`,
          ...style,
        } as CSSProperties
      }
      data-carousel-content="true"
      {...attributes}
    >
      {children}
    </div>
  );
}

/** A provided ref as its consumers read it: a `value` getter over the state. */
function refObject<T>(value: T): { readonly value: T } {
  return {
    get value() {
      return value;
    },
  };
}
//# sourceMappingURL=CarouselContent.tsx.map
