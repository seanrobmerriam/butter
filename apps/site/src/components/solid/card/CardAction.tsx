import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface CardActionSlots {
  children?: JSX.Element;
}

export default function CardAction(
  props: CardActionSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `col-start-2 row-span-2 row-start-1 self-start justify-self-end ${props.class}`
          : "col-start-2 row-span-2 row-start-1 self-start justify-self-end"
      }
      data-slot="card-action"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=CardAction.tsx.map
