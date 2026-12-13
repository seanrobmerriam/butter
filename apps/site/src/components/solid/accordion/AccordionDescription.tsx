import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface AccordionDescriptionSlots {
  children?: JSX.Element;
}

export default function AccordionDescription(
  props: AccordionDescriptionSlots &
    Omit<ComponentProps<"span">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <span
      class={
        props.class
          ? `block text-sm font-normal text-muted-foreground ${props.class}`
          : "block text-sm font-normal text-muted-foreground"
      }
      data-accordion-description="true"
      {...others}
    >
      {props.children}
    </span>
  );
}
//# sourceMappingURL=AccordionDescription.tsx.map
