import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface AlertTitleSlots {
  children?: JSX.Element;
}

export default function AlertTitle(
  props: AlertTitleSlots &
    Omit<ComponentProps<"h5">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <h5
      class={
        props.class
          ? `font-medium text-foreground leading-none tracking-tight ${props.class}`
          : "font-medium text-foreground leading-none tracking-tight"
      }
      {...others}
    >
      {props.children}
    </h5>
  );
}
//# sourceMappingURL=AlertTitle.tsx.map
