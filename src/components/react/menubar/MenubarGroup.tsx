import type { ComponentPropsWithRef, ReactNode } from "react";

export interface MenubarGroupSlots {
  children?: ReactNode;
}

export type MenubarGroupAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function MenubarGroup({
  children,
  className,
  style,
  ...attributes
}: MenubarGroupSlots & MenubarGroupAttributes) {
  return (
    <div role="group" className={className} style={style} {...attributes}>
      {children}
    </div>
  );
}
//# sourceMappingURL=MenubarGroup.tsx.map
