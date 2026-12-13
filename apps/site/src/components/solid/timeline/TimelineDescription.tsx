import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface TimelineDescriptionSlots {
  children?: JSX.Element;
}

export default function TimelineDescription(
  props: TimelineDescriptionSlots &
    Omit<ComponentProps<"p">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <p
      class={
        props.class
          ? `text-sm text-muted-foreground ${props.class}`
          : "text-sm text-muted-foreground"
      }
      data-timeline-description="true"
      {...others}
    >
      {props.children}
    </p>
  );
}
//# sourceMappingURL=TimelineDescription.tsx.map
