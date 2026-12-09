import { cx } from "../_unframework/cx";
import HugeIcon from "../icon/HugeIcon";
import { ArrowRight01Icon } from "../icon/icons";
import { CarouselStateKey } from "./Carousel";
import { emptyCarouselState } from "./scroll";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface CarouselNextSlots {
  children?: ReactNode;
}

export type CarouselNextAttributes = Omit<ComponentPropsWithRef<"button">, "children">;

export default function CarouselNext({
  children,
  className,
  style,
  ...attributes
}: CarouselNextSlots & CarouselNextAttributes) {
  const none = useMemo(() => emptyCarouselState(), []);
  const carousel = use(CarouselStateKey) ?? refObject(none);

  return (
    <button
      type="button"
      className={cx(
        "absolute right-2 top-1/2 -translate-y-1/2 z-10 inline-flex size-8 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm border shadow-sm hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 transition-colors",
        className,
      )}
      disabled={!carousel.value.canNext}
      data-carousel-next="true"
      aria-label="Next slide"
      style={style}
      {...attributes}
    >
      {children ?? <HugeIcon icon={ArrowRight01Icon} className="size-4" />}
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
//# sourceMappingURL=CarouselNext.tsx.map
