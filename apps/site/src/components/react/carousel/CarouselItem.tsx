import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface CarouselItemSlots {
  children?: ReactNode;
}

export type CarouselItemAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function CarouselItem({
  children,
  className,
  style,
  ...attributes
}: CarouselItemSlots & CarouselItemAttributes) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      className={cx("min-w-0 shrink-0 grow-0 basis-[var(--carousel-slide)] snap-start", className)}
      data-carousel-item="true"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=CarouselItem.tsx.map
