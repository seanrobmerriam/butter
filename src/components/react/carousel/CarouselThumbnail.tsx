import { cx } from "../_unframework/cx";
import { CarouselStateKey } from "./Carousel";
import { emptyCarouselState } from "./scroll";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface CarouselThumbnailProps {
  /** The slide it shows, from 0. */
  index: number;
}

export interface CarouselThumbnailSlots {
  children?: ReactNode;
}

export type CarouselThumbnailAttributes = Omit<
  ComponentPropsWithRef<"button">,
  "index" | "children"
>;

export default function CarouselThumbnail({
  index,
  children,
  className,
  style,
  ...attributes
}: CarouselThumbnailProps & CarouselThumbnailSlots & CarouselThumbnailAttributes) {
  const none = useMemo(() => emptyCarouselState(), []);
  const carousel = use(CarouselStateKey) ?? refObject(none);
  const active = useMemo(() => carousel.value.index === index, [carousel, index]);

  return (
    <button
      type="button"
      className={cx(
        "overflow-hidden rounded-md border-2 border-transparent transition-colors hover:border-muted-foreground/50 data-[active]:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      data-carousel-thumbnail="true"
      data-index={index}
      data-active={active ? "true" : undefined}
      aria-label={`Go to slide ${index + 1}`}
      aria-current={active ? "true" : undefined}
      style={style}
      {...attributes}
    >
      {children}
    </button>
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
//# sourceMappingURL=CarouselThumbnail.tsx.map
