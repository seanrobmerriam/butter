import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface EmptyTitleSlots {
  children?: JSX.Element;
}

export default function EmptyTitle(
  props: EmptyTitleSlots &
    Omit<ComponentProps<"h3">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <h3
      class={props.class ? `text-sm font-medium ${props.class}` : "text-sm font-medium"}
      {...others}
    >
      {props.children}
    </h3>
  );
}
//# sourceMappingURL=EmptyTitle.tsx.map
