import { cx } from "../_unframework/cx";
import HugeIcon from "../icon/HugeIcon";
import { ArrowLeft01Icon } from "../icon/icons";
import { CarouselStateKey } from "./Carousel";
import { emptyCarouselState } from "./scroll";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface CarouselPreviousSlots {
  children?: ReactNode;
}

export type CarouselPreviousAttributes = Omit<ComponentPropsWithRef<"button">, "children">;

export default function CarouselPrevious({
  children,
  className,
  style,
  ...attributes
}: CarouselPreviousSlots & CarouselPreviousAttributes) {
  const none = useMemo(() => emptyCarouselState(), []);
  const carousel = use(CarouselStateKey) ?? refObject(none);

  return (
    <button
      type="button"
      className={cx(
        "absolute left-2 top-1/2 -translate-y-1/2 z-10 inline-flex size-8 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm border shadow-sm hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 transition-colors",
        className,
      )}
      disabled={!carousel.value.canPrev}
      data-carousel-prev="true"
      aria-label="Previous slide"
      style={style}
      {...attributes}
    >
      {children ?? <HugeIcon icon={ArrowLeft01Icon} className="size-4" />}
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
//# sourceMappingURL=CarouselPrevious.tsx.map
