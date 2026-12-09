import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface DialogFooterSlots {
  children?: JSX.Element;
}

export default function DialogFooter(
  props: DialogFooterSlots &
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
//# sourceMappingURL=DialogFooter.tsx.map
