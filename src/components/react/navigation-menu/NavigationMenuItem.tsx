import { cx } from "../_unframework/cx";
import { type ComponentPropsWithRef, type ReactNode, createContext, useId, useState } from "react";

export interface NavigationMenuItemSlots {
  children?: ReactNode;
}

export type NavigationMenuItemAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export const NavigationMenuItemIdKey = createContext<string | undefined>(undefined);

export default function NavigationMenuItem({
  children,
  className,
  style,
  ...attributes
}: NavigationMenuItemSlots & NavigationMenuItemAttributes) {
  const id = `uf-id-${useId()}`;
  const [navigationMenuItemIdValue] = useState(id);

  return (
    <NavigationMenuItemIdKey value={navigationMenuItemIdValue}>
      <div
        className={cx("relative", className)}
        data-navigation-menu-item="true"
        data-item-id={id}
        style={style}
        {...attributes}
      >
        {children}
      </div>
    </NavigationMenuItemIdKey>
  );
}
//# sourceMappingURL=NavigationMenuItem.tsx.map
