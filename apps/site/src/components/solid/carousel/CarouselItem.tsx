import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface CarouselItemSlots {
  children?: JSX.Element;
}

export default function CarouselItem(
  props: CarouselItemSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      role="group"
      aria-roledescription="slide"
      class={
        props.class
          ? `min-w-0 shrink-0 grow-0 basis-[var(--carousel-slide)] snap-start ${props.class}`
          : "min-w-0 shrink-0 grow-0 basis-[var(--carousel-slide)] snap-start"
      }
      data-carousel-item="true"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=CarouselItem.tsx.map
