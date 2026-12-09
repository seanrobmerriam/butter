import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface AccordionLabelSlots {
  children?: JSX.Element;
}

export default function AccordionLabel(
  props: AccordionLabelSlots &
    Omit<ComponentProps<"span">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <span
      class={props.class ? `block ${props.class}` : "block"}
      data-accordion-label="true"
      {...others}
    >
      {props.children}
    </span>
  );
}
//# sourceMappingURL=AccordionLabel.tsx.map
