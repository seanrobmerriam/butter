import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface CardTitleSlots {
  children?: JSX.Element;
}

export default function CardTitle(
  props: CardTitleSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class ? `leading-none font-semibold ${props.class}` : "leading-none font-semibold"
      }
      data-slot="card-title"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=CardTitle.tsx.map
