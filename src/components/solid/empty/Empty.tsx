import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface EmptySlots {
  children?: JSX.Element;
}

export default function Empty(
  props: EmptySlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `flex w-full flex-col items-center justify-center gap-3 py-8 px-4 text-center ${props.class}`
          : "flex w-full flex-col items-center justify-center gap-3 py-8 px-4 text-center"
      }
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=Empty.tsx.map
