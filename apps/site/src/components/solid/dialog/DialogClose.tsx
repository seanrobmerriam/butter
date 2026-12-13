import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface DialogCloseSlots {
  children?: JSX.Element;
}

export default function DialogClose(
  props: DialogCloseSlots &
    Omit<ComponentProps<"span">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <span
      data-dialog-close="true"
      class={props.class ? `contents ${props.class}` : "contents"}
      {...others}
    >
      {props.children}
    </span>
  );
}
//# sourceMappingURL=DialogClose.tsx.map
