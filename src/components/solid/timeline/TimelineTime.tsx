import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface TimelineTimeProps {
  datetime?: string;
}

export interface TimelineTimeSlots {
  children?: JSX.Element;
}

export default function TimelineTime(
  props: TimelineTimeProps &
    TimelineTimeSlots &
    Omit<ComponentProps<"time">, "datetime" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["datetime", "children", "class"]);

  return (
    <time
      class={
        props.class
          ? `text-xs text-muted-foreground ${props.class}`
          : "text-xs text-muted-foreground"
      }
      datetime={props.datetime}
      data-timeline-time="true"
      {...others}
    >
      {props.children}
    </time>
  );
}
//# sourceMappingURL=TimelineTime.tsx.map
