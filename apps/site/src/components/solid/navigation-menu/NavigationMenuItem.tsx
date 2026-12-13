import { type ComponentProps, type JSX, createContext, createUniqueId, splitProps } from "solid-js";

export interface NavigationMenuItemSlots {
  children?: JSX.Element;
}

export const NavigationMenuItemIdKey = createContext<string>();

export default function NavigationMenuItem(
  props: NavigationMenuItemSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const id = `uf-id-${createUniqueId()}`;

  return (
    <NavigationMenuItemIdKey.Provider value={id}>
      <div
        class={props.class ? `relative ${props.class}` : "relative"}
        data-navigation-menu-item="true"
        data-item-id={id}
        {...others}
      >
        {props.children}
      </div>
    </NavigationMenuItemIdKey.Provider>
  );
}
//# sourceMappingURL=NavigationMenuItem.tsx.map
