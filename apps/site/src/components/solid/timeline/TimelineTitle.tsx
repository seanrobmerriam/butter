import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface TimelineTitleSlots {
  children?: JSX.Element;
}

export default function TimelineTitle(
  props: TimelineTitleSlots &
    Omit<ComponentProps<"h3">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <h3
      class={
        props.class
          ? `text-sm font-medium leading-snug ${props.class}`
          : "text-sm font-medium leading-snug"
      }
      data-timeline-title="true"
      {...others}
    >
      {props.children}
    </h3>
  );
}
//# sourceMappingURL=TimelineTitle.tsx.map
