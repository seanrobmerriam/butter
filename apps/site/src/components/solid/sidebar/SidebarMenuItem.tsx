import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface SidebarMenuItemSlots {
  children?: JSX.Element;
}

export default function SidebarMenuItem(
  props: SidebarMenuItemSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children"]);

  return (
    <div data-sidebar-menu-item="true" {...others}>
      {props.children}
    </div>
  );
}
//# sourceMappingURL=SidebarMenuItem.tsx.map
