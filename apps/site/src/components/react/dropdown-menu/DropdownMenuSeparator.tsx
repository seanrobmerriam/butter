import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef } from "react";

export type DropdownMenuSeparatorAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function DropdownMenuSeparator({
  className,
  style,
  ...attributes
}: DropdownMenuSeparatorAttributes) {
  return (
    <div
      className={cx("-mx-1 my-1 h-px bg-border", className)}
      role="separator"
      style={style}
      {...attributes}
    />
  );
}
//# sourceMappingURL=DropdownMenuSeparator.tsx.map
