import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface EmptyHeaderSlots {
  children?: JSX.Element;
}

export default function EmptyHeader(
  props: EmptyHeaderSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `flex flex-col items-center gap-1.5 ${props.class}`
          : "flex flex-col items-center gap-1.5"
      }
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=EmptyHeader.tsx.map
