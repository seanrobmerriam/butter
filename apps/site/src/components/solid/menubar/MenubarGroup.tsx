import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface MenubarGroupSlots {
  children?: JSX.Element;
}

export default function MenubarGroup(
  props: MenubarGroupSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children"]);

  return (
    <div role="group" {...others}>
      {props.children}
    </div>
  );
}
//# sourceMappingURL=MenubarGroup.tsx.map
