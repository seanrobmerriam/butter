import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface InputGroupTextSlots {
  children?: JSX.Element;
}

export default function InputGroupText(
  props: InputGroupTextSlots &
    Omit<ComponentProps<"span">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <span
      class={
        props.class
          ? `inline-flex items-center text-sm text-muted-foreground select-none ${props.class}`
          : "inline-flex items-center text-sm text-muted-foreground select-none"
      }
      {...others}
    >
      {props.children}
    </span>
  );
}
//# sourceMappingURL=InputGroupText.tsx.map
