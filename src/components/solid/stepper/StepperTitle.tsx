import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface StepperTitleSlots {
  children?: JSX.Element;
}

export default function StepperTitle(
  props: StepperTitleSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `text-sm font-medium [[data-state=completed]_&]:text-primary [[data-state=active]_&]:text-foreground [[data-state=upcoming]_&]:text-muted-foreground ${props.class}`
          : "text-sm font-medium [[data-state=completed]_&]:text-primary [[data-state=active]_&]:text-foreground [[data-state=upcoming]_&]:text-muted-foreground"
      }
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=StepperTitle.tsx.map
