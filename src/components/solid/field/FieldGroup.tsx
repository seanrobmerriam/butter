import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface FieldGroupSlots {
  children?: JSX.Element;
}

export default function FieldGroup(
  props: FieldGroupSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={props.class ? `grid gap-6 ${props.class}` : "grid gap-6"}
      data-field-group="true"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=FieldGroup.tsx.map
