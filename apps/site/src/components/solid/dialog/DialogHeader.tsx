import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface DialogHeaderSlots {
  children?: JSX.Element;
}

export default function DialogHeader(
  props: DialogHeaderSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `flex flex-col space-y-1.5 text-center sm:text-left ${props.class}`
          : "flex flex-col space-y-1.5 text-center sm:text-left"
      }
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=DialogHeader.tsx.map
