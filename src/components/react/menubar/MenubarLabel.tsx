import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface MenubarLabelProps {
  /** Indents the label to line up with checkbox and radio items. */
  inset?: boolean;
}

export interface MenubarLabelSlots {
  children?: ReactNode;
}

export type MenubarLabelAttributes = Omit<ComponentPropsWithRef<"div">, "inset" | "children">;

export default function MenubarLabel({
  inset = false,
  children,
  className,
  style,
  ...attributes
}: MenubarLabelProps & MenubarLabelSlots & MenubarLabelAttributes) {
  return (
    <div
      className={cx("px-2 py-1.5 text-sm font-semibold", inset ? "pl-8" : null, className)}
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=MenubarLabel.tsx.map
