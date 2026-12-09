import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface StepperDescriptionSlots {
  children?: JSX.Element;
}

export default function StepperDescription(
  props: StepperDescriptionSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `text-xs text-muted-foreground ${props.class}`
          : "text-xs text-muted-foreground"
      }
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=StepperDescription.tsx.map
