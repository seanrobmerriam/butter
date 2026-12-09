import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface CarouselThumbnailsSlots {
  children?: ReactNode;
}

export type CarouselThumbnailsAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function CarouselThumbnails({
  children,
  className,
  style,
  ...attributes
}: CarouselThumbnailsSlots & CarouselThumbnailsAttributes) {
  return (
    <div
      className={cx("flex items-center justify-center gap-2 mt-4", className)}
      data-carousel-thumbnails="true"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=CarouselThumbnails.tsx.map
