import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface SheetHeaderSlots {
  children?: JSX.Element;
}

export default function SheetHeader(
  props: SheetHeaderSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `flex flex-col space-y-2 text-center sm:text-left ${props.class}`
          : "flex flex-col space-y-2 text-center sm:text-left"
      }
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=SheetHeader.tsx.map
