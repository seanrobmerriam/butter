import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef } from "react";

export type MenubarSeparatorAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function MenubarSeparator({
  className,
  style,
  ...attributes
}: MenubarSeparatorAttributes) {
  return (
    <div
      className={cx("-mx-1 my-1 h-px bg-border", className)}
      role="separator"
      style={style}
      {...attributes}
    />
  );
}
//# sourceMappingURL=MenubarSeparator.tsx.map
