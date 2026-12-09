import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef } from "react";

export type CommandSeparatorAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function CommandSeparator({
  className,
  style,
  ...attributes
}: CommandSeparatorAttributes) {
  return (
    <div
      className={cx("-mx-1 h-px bg-border", className)}
      role="separator"
      data-command-separator="true"
      style={style}
      {...attributes}
    />
  );
}
//# sourceMappingURL=CommandSeparator.tsx.map
