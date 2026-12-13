import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface KbdGroupSlots {
  children?: JSX.Element;
}

export default function KbdGroup(
  props: KbdGroupSlots &
    Omit<ComponentProps<"span">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <span
      class={
        props.class
          ? `inline-flex items-center gap-1 ${props.class}`
          : "inline-flex items-center gap-1"
      }
      {...others}
    >
      {props.children}
    </span>
  );
}
//# sourceMappingURL=KbdGroup.tsx.map
