import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface SidebarMenuSlots {
  children?: JSX.Element;
}

export default function SidebarMenu(
  props: SidebarMenuSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={props.class ? `flex flex-col gap-0.5 ${props.class}` : "flex flex-col gap-0.5"}
      data-sidebar-menu="true"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=SidebarMenu.tsx.map
