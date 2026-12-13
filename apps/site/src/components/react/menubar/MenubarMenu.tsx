import { cx } from "../_unframework/cx";
import { type ComponentPropsWithRef, type ReactNode, createContext, useId, useState } from "react";

export interface MenubarMenuSlots {
  children?: ReactNode;
}

export type MenubarMenuAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export const MenubarMenuIdKey = createContext<string | undefined>(undefined);

export default function MenubarMenu({
  children,
  className,
  style,
  ...attributes
}: MenubarMenuSlots & MenubarMenuAttributes) {
  const id = `uf-id-${useId()}`;
  const [menubarMenuIdValue] = useState(id);

  return (
    <MenubarMenuIdKey value={menubarMenuIdValue}>
      <div
        className={cx("relative", className)}
        data-menubar-menu="true"
        data-menu-id={id}
        style={style}
        {...attributes}
      >
        {children}
      </div>
    </MenubarMenuIdKey>
  );
}
//# sourceMappingURL=MenubarMenu.tsx.map
