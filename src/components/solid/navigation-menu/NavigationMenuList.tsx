import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface NavigationMenuListSlots {
  children?: JSX.Element;
}

export default function NavigationMenuList(
  props: NavigationMenuListSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `flex flex-1 items-center justify-center gap-1 ${props.class}`
          : "flex flex-1 items-center justify-center gap-1"
      }
      data-navigation-menu-list="true"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=NavigationMenuList.tsx.map
