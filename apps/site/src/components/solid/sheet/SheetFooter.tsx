import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface SheetFooterSlots {
  children?: JSX.Element;
}

export default function SheetFooter(
  props: SheetFooterSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `flex flex-col-reverse gap-2 sm:flex-row sm:justify-end ${props.class}`
          : "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end"
      }
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=SheetFooter.tsx.map
