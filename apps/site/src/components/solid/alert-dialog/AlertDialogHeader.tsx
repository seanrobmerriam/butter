import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface AlertDialogHeaderSlots {
  children?: JSX.Element;
}

export default function AlertDialogHeader(
  props: AlertDialogHeaderSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `flex flex-col gap-2 text-center sm:text-left p-6 ${props.class}`
          : "flex flex-col gap-2 text-center sm:text-left p-6"
      }
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=AlertDialogHeader.tsx.map
