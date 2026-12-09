import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface SidebarFooterSlots {
  children?: JSX.Element;
}

export default function SidebarFooter(
  props: SidebarFooterSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={props.class ? `flex flex-col gap-2 p-4 ${props.class}` : "flex flex-col gap-2 p-4"}
      data-sidebar-footer="true"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=SidebarFooter.tsx.map
