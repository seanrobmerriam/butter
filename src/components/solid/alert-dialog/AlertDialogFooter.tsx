import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface AlertDialogFooterSlots {
  children?: JSX.Element;
}

export default function AlertDialogFooter(
  props: AlertDialogFooterSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `flex flex-wrap gap-2 justify-center lg:justify-end border-t px-6 py-4 ${props.class}`
          : "flex flex-wrap gap-2 justify-center lg:justify-end border-t px-6 py-4"
      }
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=AlertDialogFooter.tsx.map
