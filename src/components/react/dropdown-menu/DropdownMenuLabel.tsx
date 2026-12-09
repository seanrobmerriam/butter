import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface DropdownMenuLabelProps {
  /** Indents the label to line up with checkbox and radio items. */
  inset?: boolean;
}

export interface DropdownMenuLabelSlots {
  children?: ReactNode;
}

export type DropdownMenuLabelAttributes = Omit<ComponentPropsWithRef<"div">, "inset" | "children">;

export default function DropdownMenuLabel({
  inset = false,
  children,
  className,
  style,
  ...attributes
}: DropdownMenuLabelProps & DropdownMenuLabelSlots & DropdownMenuLabelAttributes) {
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
//# sourceMappingURL=DropdownMenuLabel.tsx.map
