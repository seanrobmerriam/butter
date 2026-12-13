import { type ComponentProps, type JSX, splitProps } from "solid-js";

export default function CommandSeparator(
  props: Omit<ComponentProps<"div">, "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["class"]);

  return (
    <div
      class={props.class ? `-mx-1 h-px bg-border ${props.class}` : "-mx-1 h-px bg-border"}
      role="separator"
      data-command-separator="true"
      {...others}
    />
  );
}
//# sourceMappingURL=CommandSeparator.tsx.map
