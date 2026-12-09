import { type ComponentProps, type JSX, splitProps } from "solid-js";

export default function DropdownMenuSeparator(
  props: Omit<ComponentProps<"div">, "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["class"]);

  return (
    <div
      class={props.class ? `-mx-1 my-1 h-px bg-border ${props.class}` : "-mx-1 my-1 h-px bg-border"}
      role="separator"
      {...others}
    />
  );
}
//# sourceMappingURL=DropdownMenuSeparator.tsx.map
