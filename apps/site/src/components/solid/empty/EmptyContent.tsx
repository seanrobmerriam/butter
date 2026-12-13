import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface EmptyContentSlots {
  children?: JSX.Element;
}

export default function EmptyContent(
  props: EmptyContentSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `flex flex-col items-center gap-2 sm:flex-row ${props.class}`
          : "flex flex-col items-center gap-2 sm:flex-row"
      }
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=EmptyContent.tsx.map
