import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface SheetCloseSlots {
  children?: JSX.Element;
}

export default function SheetClose(
  props: SheetCloseSlots &
    Omit<ComponentProps<"span">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <span
      data-sheet-close="true"
      class={props.class ? `contents ${props.class}` : "contents"}
      {...others}
    >
      {props.children}
    </span>
  );
}
//# sourceMappingURL=SheetClose.tsx.map
