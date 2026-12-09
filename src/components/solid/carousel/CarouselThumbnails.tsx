import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface CarouselThumbnailsSlots {
  children?: JSX.Element;
}

export default function CarouselThumbnails(
  props: CarouselThumbnailsSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `flex items-center justify-center gap-2 mt-4 ${props.class}`
          : "flex items-center justify-center gap-2 mt-4"
      }
      data-carousel-thumbnails="true"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=CarouselThumbnails.tsx.map
