import type { ComponentPropsWithRef, ReactNode } from "react";

export interface SidebarMenuItemSlots {
  children?: ReactNode;
}

export type SidebarMenuItemAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function SidebarMenuItem({
  children,
  className,
  style,
  ...attributes
}: SidebarMenuItemSlots & SidebarMenuItemAttributes) {
  return (
    <div data-sidebar-menu-item="true" className={className} style={style} {...attributes}>
      {children}
    </div>
  );
}
//# sourceMappingURL=SidebarMenuItem.tsx.map
