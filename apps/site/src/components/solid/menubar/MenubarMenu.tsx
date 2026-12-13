import { type ComponentProps, type JSX, createContext, createUniqueId, splitProps } from "solid-js";

export interface MenubarMenuSlots {
  children?: JSX.Element;
}

export const MenubarMenuIdKey = createContext<string>();

export default function MenubarMenu(
  props: MenubarMenuSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const id = `uf-id-${createUniqueId()}`;

  return (
    <MenubarMenuIdKey.Provider value={id}>
      <div
        class={props.class ? `relative ${props.class}` : "relative"}
        data-menubar-menu="true"
        data-menu-id={id}
        {...others}
      >
        {props.children}
      </div>
    </MenubarMenuIdKey.Provider>
  );
}
//# sourceMappingURL=MenubarMenu.tsx.map
