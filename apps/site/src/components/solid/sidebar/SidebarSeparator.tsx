import { type ComponentProps, type JSX, splitProps } from "solid-js";

export default function SidebarSeparator(
  props: Omit<ComponentProps<"div">, "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["class"]);

  return (
    <div
      class={
        props.class ? `mx-2 h-px bg-sidebar-border ${props.class}` : "mx-2 h-px bg-sidebar-border"
      }
      role="separator"
      {...others}
    />
  );
}
//# sourceMappingURL=SidebarSeparator.tsx.map
