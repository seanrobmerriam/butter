import { cx } from "../_unframework/cx";
import { CarouselStateKey } from "./Carousel";
import { emptyCarouselState } from "./scroll";
import { type ComponentPropsWithRef, use, useMemo } from "react";

export interface CarouselDotsProps {
  /** How many dots; defaults to the number of slides. */
  count?: number;
}

export type CarouselDotsAttributes = Omit<ComponentPropsWithRef<"div">, "count" | "children">;

export default function CarouselDots({
  count,
  className,
  style,
  ...attributes
}: CarouselDotsProps & CarouselDotsAttributes) {
  const none = useMemo(() => emptyCarouselState(), []);
  const carousel = use(CarouselStateKey) ?? refObject(none);
  const dots = useMemo(
    () => Array.from({ length: count ?? carousel.value.count }, (_, index) => index),
    [count, carousel],
  );

  return (
    <div
      className={cx("flex items-center justify-center gap-1.5 mt-4", className)}
      data-carousel-dots="true"
      style={style}
      {...attributes}
    >
      {dots.map((index) => (
        <button
          key={index}
          type="button"
          className="size-2 rounded-full bg-muted transition-colors data-[active]:bg-primary"
          data-carousel-dot="true"
          data-index={index}
          data-active={carousel.value.index === index ? "true" : undefined}
          aria-label={`Go to slide ${index + 1}`}
          aria-current={carousel.value.index === index ? "true" : undefined}
        />
      ))}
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
//# sourceMappingURL=CarouselDots.tsx.map
