import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface SidebarContentSlots {
  children?: JSX.Element;
}

export default function SidebarContent(
  props: SidebarContentSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `flex flex-1 flex-col gap-4 overflow-y-auto p-4 ${props.class}`
          : "flex flex-1 flex-col gap-4 overflow-y-auto p-4"
      }
      data-sidebar-content="true"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=SidebarContent.tsx.map
