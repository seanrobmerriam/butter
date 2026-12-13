import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface CardFooterSlots {
  children?: JSX.Element;
}

export default function CardFooter(
  props: CardFooterSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `flex items-center p-6 pt-0 [[data-size=sm]_&]:p-4 [[data-size=sm]_&]:pt-0 ${props.class}`
          : "flex items-center p-6 pt-0 [[data-size=sm]_&]:p-4 [[data-size=sm]_&]:pt-0"
      }
      data-slot="card-footer"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=CardFooter.tsx.map
