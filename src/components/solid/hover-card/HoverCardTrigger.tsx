import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface HoverCardTriggerSlots {
  children?: JSX.Element;
}

export default function HoverCardTrigger(
  props: HoverCardTriggerSlots &
    Omit<ComponentProps<"span">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <span
      class={props.class ? `cursor-pointer ${props.class}` : "cursor-pointer"}
      data-hover-card-trigger="true"
      {...others}
    >
      {props.children}
    </span>
  );
}
//# sourceMappingURL=HoverCardTrigger.tsx.map
