import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface SidebarGroupSlots {
  children?: JSX.Element;
}

export default function SidebarGroup(
  props: SidebarGroupSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={props.class ? `flex flex-col gap-1 ${props.class}` : "flex flex-col gap-1"}
      data-sidebar-group="true"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=SidebarGroup.tsx.map
