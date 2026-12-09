import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface SidebarGroupLabelSlots {
  children?: JSX.Element;
}

export default function SidebarGroupLabel(
  props: SidebarGroupLabelSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `px-2 py-1 text-xs font-medium text-sidebar-foreground/70 ${props.class}`
          : "px-2 py-1 text-xs font-medium text-sidebar-foreground/70"
      }
      data-sidebar-group-label="true"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=SidebarGroupLabel.tsx.map
