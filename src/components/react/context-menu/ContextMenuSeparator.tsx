import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef } from "react";

export type ContextMenuSeparatorAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function ContextMenuSeparator({
  className,
  style,
  ...attributes
}: ContextMenuSeparatorAttributes) {
  return (
    <div
      className={cx("-mx-1 my-1 h-px bg-border", className)}
      role="separator"
      style={style}
      {...attributes}
    />
  );
}
//# sourceMappingURL=ContextMenuSeparator.tsx.map
