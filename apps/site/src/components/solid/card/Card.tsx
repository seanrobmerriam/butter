import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";

export type CardSize = "default" | "sm";

export interface CardProps {
  size?: CardSize;
}

export interface CardSlots {
  children?: JSX.Element;
}

export default function Card(
  rawProps: CardProps &
    CardSlots &
    Omit<ComponentProps<"div">, "size" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const props = mergeProps({ size: "default" } satisfies Partial<CardProps>, rawProps);
  const [, others] = splitProps(props, ["size", "children", "class"]);

  return (
    <div
      class={
        props.class
          ? `rounded-lg border bg-card text-card-foreground ${props.class}`
          : "rounded-lg border bg-card text-card-foreground"
      }
      data-slot="card"
      data-size={props.size}
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=Card.tsx.map
