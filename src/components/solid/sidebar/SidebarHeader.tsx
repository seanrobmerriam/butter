import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface SidebarHeaderSlots {
  children?: JSX.Element;
}

export default function SidebarHeader(
  props: SidebarHeaderSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={props.class ? `flex flex-col gap-2 p-4 ${props.class}` : "flex flex-col gap-2 p-4"}
      data-sidebar-header="true"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=SidebarHeader.tsx.map
