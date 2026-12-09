import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface CardContentSlots {
  children?: JSX.Element;
}

export default function CardContent(
  props: CardContentSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `p-6 pt-0 [[data-size=sm]_&]:p-4 [[data-size=sm]_&]:pt-0 ${props.class}`
          : "p-6 pt-0 [[data-size=sm]_&]:p-4 [[data-size=sm]_&]:pt-0"
      }
      data-slot="card-content"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=CardContent.tsx.map
