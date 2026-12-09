import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface ContextMenuLabelProps {
  /** Indents the label to line up with checkbox and radio items. */
  inset?: boolean;
}

export interface ContextMenuLabelSlots {
  children?: ReactNode;
}

export type ContextMenuLabelAttributes = Omit<ComponentPropsWithRef<"div">, "inset" | "children">;

export default function ContextMenuLabel({
  inset = false,
  children,
  className,
  style,
  ...attributes
}: ContextMenuLabelProps & ContextMenuLabelSlots & ContextMenuLabelAttributes) {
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
//# sourceMappingURL=ContextMenuLabel.tsx.map
