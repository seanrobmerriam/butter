import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface CardDescriptionSlots {
  children?: JSX.Element;
}

export default function CardDescription(
  props: CardDescriptionSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `text-muted-foreground text-sm ${props.class}`
          : "text-muted-foreground text-sm"
      }
      data-slot="card-description"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=CardDescription.tsx.map
